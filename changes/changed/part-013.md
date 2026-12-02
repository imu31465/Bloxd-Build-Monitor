# Changed — Bundle Modifications Report (Part 013 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `13 / 79` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L8-L24` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/233.js#L12-L15) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/233.js#L8-L24)

```diff
-     const pr = new Set(["chunkBorders"])
-   },
-   35808: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       ALL_DEV_TOOLS: () => Cr,
-       coreDevTools: () => Sr,
-       devTools: () => kr
-     });
-     var pr = tr(693),
-       sr = tr(1437),
-       Kr = tr(35811);
-     const Cr = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function br() {
-       const {
-         noaDevTools: rr
-       } = await tr.e(284).then((() => tr(43656)));
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(2150);
+ 
+     function RU(UU) {
+       (0, qU.reportClientError)("wasm_load", UU.message, UU.code)
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L26-L68` → after: `L17-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L17-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/233.js#L17-L35) · [Before (L26-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/233.js#L26-L68)

```diff
-     const kr = new class {
-         constructor() {
-           this.loadHost = br, this.tools = Cr
-         }
-         setHost(rr) {
-           this.tools = null === rr ? Cr : rr.tools, this.loadHost = null === rr ? br : async () => rr
-         }
-         supports(rr) {
-           return this.tools.has(rr)
-         }
-         async downloadScene(rr, Lr) {
-           const tr = await this.loadHost();
-           await tr.downloadScene(rr, Lr)
-         }
-         async setAmbientLightIntensity(rr) {
-           const Lr = await this.loadHost();
- ... (27 more removed lines; see GitHub link above)
+     const DU = qU.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function VU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, qU.MAX_ERRORS_PER_VISIT, {
+         context: RU
+       })
+     }
+ 
+     function kU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, 1 / 0, {
+         context: RU
+       })
+     }
+ 
+     function MU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, DU, {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L2)

```diff
- export const ids = [234];
+ export const ids = [233, 234];
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   38542: (rr, Lr, tr) => {
+   36248: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L6-L7)

```diff
-       isMoreOptionsInFooter: () => Mr,
-       showOnboardingPopup: () => hr
+       CAPPED_COUNTS_VISIT_CAP: () => DU,
+       reportCappedWasmFailure: () => MU,
+       reportUncappedWasmFailure: () => kU,
+       reportWasmCrash: () => RU,
+       reportWasmFailure: () => VU
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L9-L29` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L12) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L9-L29)

```diff
-     var pr = tr(72),
-       sr = tr(1317),
-       Kr = tr(1583),
-       Cr = tr(2496),
-       br = tr(1678),
-       kr = tr(848),
-       Sr = tr(5357),
-       Rr = tr(1781),
-       Nr = tr(388),
-       yr = tr(1773),
-       qr = tr(3299),
-       Br = tr(1218),
-       ar = tr.n(Br),
-       er = tr(1244),
-       Zr = tr(36040),
-       vr = tr(3534),
- ... (5 more removed lines; see GitHub link above)
+     var qU = yU(2150);
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L32-L49` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L15-L21) · [Before (L32-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L32-L49)

```diff
-       let {
-         open: Lr,
-         onToggle: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, sr.z)();
-       return (0, gr.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": Lr,
-         "aria-controls": Lr ? cr : void 0,
-         onClick: () => {
-           Lr || (0, Sr.l)("more"), tr()
-         },
-         children: [pr("homePage:onboardingMoreOptions"), (0, gr.jsx)(jr.d, {
- ... (2 more removed lines; see GitHub link above)
+       (0, qU.reportClientError)("wasm_load", UU.message, UU.code)
+     }
+     const DU = qU.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function VU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, qU.MAX_ERRORS_PER_VISIT, {
+         context: RU
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L52-L55` → after: `L24-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L24-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L24-L152) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L52-L55)

```diff
-     const fr = Object.entries(Rr.b).filter((rr => {
-       let [, Lr] = rr;
-       return "default" === Lr.cosmeticPack
-     }));
+ 
+     function kU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, 1 / 0, {
+         context: RU
+       })
+     }
+ 
+     function MU(UU, oU, yU, RU) {
+       (0, qU.reportClientError)(UU, oU, yU, !1, DU, {
+         context: RU
+       })
+     }
+   },
+   38584: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => rU,
+ ... (113 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L58-L66` → after: `L155-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L155-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L155-L351) · [Before (L58-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L58-L66)

```diff
-       return yr.b.default.colourGroups[rr].colours.map(((rr, Lr) => {
-         let {
-           rbg: tr,
-           order: pr
-         } = rr;
-         return {
-           rbg: tr,
-           order: pr,
-           index: Lr
+       var oU;
+       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !MU.test(UU.message)) return {};
+       if (!("detached" in yU)) return {
+         arrayBufferDetached: "absent"
+       };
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
+ ... (181 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L68` → after: `L353-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L353-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L353-L907) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L68)

```diff
-       })).sort(((rr, Lr) => rr.order - Lr.order))
+       }
+     }
+     Symbol.dispose && (DU.prototype[Symbol.dispose] = DU.prototype.free);
+     class VU {
+       __destroy_into_raw() {
+         const UU = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, zU.unregister(this), UU
+       }
+       free() {
+         const UU = this.__destroy_into_raw();
+         Fo.nXF7(UU, 0)
+       }
+       Gh(UU, oU) {
+         jU(oU, qU);
+         const yU = Fo.cJIl(this.__wbg_ptr, UU, oU.__wbg_ptr);
+         if (yU[2]) throw ho(yU[1]);
+ ... (539 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L74-L77` → after: `L911-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L911-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L911-L921) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L74-L77)

```diff
-       var tr;
-       if (void 0 === Lr || "default" !== (null === (tr = (0, qr.j)(rr, Lr)) || void 0 === tr ? void 0 : tr.cosmeticPack)) return null;
-       const pr = (0, qr.g)(Lr);
-       return pr && [pr[0], Number(pr[1])]
+       let yU, qU;
+       try {
+         const RU = ko(UU, Fo.Lojz),
+           DU = eo,
+           VU = To(oU, Fo.Lojz, Fo.E31j),
+           kU = eo,
+           MU = Fo.LBdJ(RU, DU, VU, kU);
+         return yU = MU[0], qU = MU[1], cU(MU[0], MU[1])
+       } finally {
+         Fo.izQY(yU, qU, 1)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L80-L81` → after: `L924-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L924-L927) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L80-L81)

```diff
-     function Fr(rr, Lr, tr) {
-       return `${rr}_${Lr}_${tr}`
+     function pU() {
+       const UU = Fo.tFPW();
+       var oU = dU(UU[0], UU[1]).slice();
+       return Fo.izQY(UU[0], 4 * UU[1], 4), oU
```

#### 11. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L85-L127` → after: `L931-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L931-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L931-L946) · [Before (L85-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L85-L127)

```diff
-       let {
-         label: Lr,
-         colours: tr,
-         picked: pr,
-         onPick: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, sr.z)();
-       return (0, gr.jsxs)("div", {
-         className: "OnboardingColours",
-         children: [(0, gr.jsx)("div", {
-           className: "OnboardingColoursLabel",
-           children: Lr
-         }), (0, gr.jsx)("div", {
-           className: "OnboardingSwatches",
- ... (27 more removed lines; see GitHub link above)
+       return 0 !== Fo.oxEG(UU)
+     }
+ 
+     function CU(UU, oU) {
+       const yU = To(UU, Fo.Lojz, Fo.E31j),
+         qU = eo,
+         RU = Fo.uqQj(yU, qU, oU);
+       if (RU[1]) throw ho(RU[0])
+     }
+ 
+     function wU() {
+       Fo.KVOM()
+     }
+ 
+     function KU() {
+       return Fo.sbjW() >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L131-L270` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L950) · [Before (L131-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L131-L270)

```diff
-       let {
-         moreOptions: Lr,
-         onToggleMoreOptions: tr,
-         moreOptionsBelowPresets: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, sr.z)(), {
-         userContext: br,
-         isUserContextUpdating: kr
-       } = (0, xr.b)(), [, Rr] = (0, pr.useReducer)((rr => rr + 1), 0), yr = (0, pr.useRef)({}), qr = (0, pr.useRef)(null), Br = (0, pr.useRef)({}), jr = (0, wr.d)(), ur = {
-         ...br.getPlayerCosmetics(),
-         ...qr.current
-       }, nr = (0, pr.useRef)(null);
-       (0, pr.useEffect)((() => {
-         var rr;
- ... (124 more removed lines; see GitHub link above)
+       return 0 !== Fo.rfeg(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L277-L294` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L954) · [Before (L277-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L277-L294)

```diff
-       let {
-         disabled: Lr,
-         loading: tr,
-         onPress: pr,
-         withIcon: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, sr.z)();
-       return (0, gr.jsxs)(br.d, {
-         className: "OnboardingSignInButton",
-         disabled: Lr,
-         loading: tr,
-         onClick: pr,
-         children: [Kr && (0, gr.jsx)(jr.d, {
-           name: "user"
- ... (2 more removed lines; see GitHub link above)
+       return 0 !== Fo.q94k(UU)
```

#### 14. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L298-L318` → after: `L958-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L958-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L958-L1006) · [Before (L298-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L298-L318)

```diff
-       const {
-         t: Lr
-       } = (0, sr.z)();
-       return (0, gr.jsxs)("div", {
-         className: "OnboardingSignIn",
-         children: [(0, gr.jsx)(jr.d, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, gr.jsxs)("div", {
-           className: "OnboardingSignInText",
-           children: [(0, gr.jsx)("span", {
-             children: Lr("appPrompts:signInTitle")
-           }), (0, gr.jsx)("span", {
-             className: "OnboardingSignInOptional",
-             children: Lr("appPrompts:optional")
-           })]
- ... (5 more removed lines; see GitHub link above)
+       Fo.OiuR(UU)
+     }
+ 
+     function sU() {
+       return Fo.z5Ae() >>> 0
+     }
+ 
+     function rU() {
+       return Fo.rgx6() >>> 0
+     }
+ 
+     function aU() {
+       return 0 !== Fo.P5O7()
+     }
+ 
+     function OU() {
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L327-L405` → after: `L1010-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1010-L1013) · [Before (L327-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L327-L405)

```diff
-       const {
-         t: Lr
-       } = (0, sr.z)(), {
-         userContext: tr,
-         isUserContextUpdating: Kr
-       } = (0, xr.b)(), Cr = Kr ? null : tr.getPlayerName(), kr = (0, pr.useRef)(null), [Rr, Nr] = (0, pr.useState)((() => null === Cr ? (0, or.d)() : null)), [yr, qr] = (0, pr.useState)(null), [Br, ar] = (0, pr.useState)(!1), er = (0, pr.useRef)("eN"), Zr = (0, wr.d)(), vr = (0,  … [truncated]
-         kr.current && (kr.current.value = rr), Nr(rr)
-       }, Er = (0, pr.useRef)(!1);
-       (0, pr.useEffect)((() => {
-         var rr, Lr;
-         !Br && Er.current && (Er.current = !1, null === (rr = kr.current) || void 0 === rr || rr.focus(), null === (Lr = kr.current) || void 0 === Lr || Lr.select())
-       }), [Br]);
-       const Yr = (0, pr.useRef)(null);
-       (0, pr.useEffect)((() => {
-         var rr;
-         null !== yr && (null === (rr = Yr.current) || void 0 === rr || rr.scrollIntoView({
- ... (63 more removed lines; see GitHub link above)
+       Fo.Dvw9(BU(UU))
+     }
+ 
+     function bU() {
```

#### 16. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L407-L473` → after: `L1015-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1015-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1015-L1033) · [Before (L407-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L407-L473)

```diff
-         field: (0, gr.jsxs)("div", {
-           className: "OnboardingNameField",
-           ref: Yr,
-           children: [(0, gr.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: Lr("general:name")
-           }), null === fr && (0, gr.jsx)(dr.e, {}), null !== fr && (0, gr.jsxs)("div", {
-             className: "OnboardingNameRow",
-             children: [(0, gr.jsx)(Ir.b, {
-               className: "OnboardingNameInput",
-               ariaLabel: Lr("general:name"),
-               maxLength: or.f,
-               defaultValue: fr,
-               domRef: kr,
-               forcedText: Br ? fr : null,
-               onEnter: () => {
- ... (51 more removed lines; see GitHub link above)
+         __proto__: null,
+         LwIW: {
+           __proto__: null,
+           CNnw: function(UU, oU) {
+             return BU(Error(cU(UU, oU)))
+           },
+           oekl: function(UU, oU) {
+             throw new Error(cU(UU, oU))
+           },
+           KfBm: function(UU) {
+             qo(UU).call()
+           },
+           aDjf: function(UU, oU) {
+             console.error(cU(UU, oU))
+           },
+           lU0I: function() {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L476-L478` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1036) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L476-L478)

```diff
-         },
-         busy: Br,
-         ready: null !== fr
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L483` → after: `L1074-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1074-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1074-L1088) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L483)

```diff
-       return rr < 500
+       Do === Ro.length && Ro.push(Ro.length + 1);
+       const oU = Do;
+       return Do = Ro[oU], Ro[oU] = UU, oU
+     }
+ 
+     function jU(UU, oU) {
+       if (!(UU instanceof oU)) throw new Error(`expected instance of ${oU.name}`)
+     }
+ 
+     function SU(UU, oU) {
+       return UU >>>= 0, EU().subarray(UU / 8, UU / 8 + oU)
+     }
+ 
+     function dU(UU, oU) {
+       return UU >>>= 0, Uo().subarray(UU / 4, UU / 4 + oU)
```

#### 19. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L487-L511` → after: `L1097-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1097-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1097-L1119) · [Before (L487-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L487-L511)

```diff
-       const rr = {
-           finished: !1,
-           signIn: !1
-         },
-         Lr = {
-           press: null
-         };
-       return Kr.NotificationProvider.showCustomPopup({
-         body: tr => (0, gr.jsx)(mr, {
-           onFinish: Lr => {
-             rr.finished || ((0, Sr.h)(), Lr && (0, Sr.y)(), rr.finished = !0, rr.signIn = Lr, tr())
-           },
-           doneRef: Lr
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
-         disableExitButton: !0,
- ... (9 more removed lines; see GitHub link above)
+       return null !== XU && 0 !== XU.byteLength || (XU = new Float64Array(Fo.memory.buffer)), XU
+     }
+     let WU = null;
+ 
+     function cU(UU, oU) {
+       return function(UU, oU) {
+         mo += oU, mo >= po && (Po = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), Po.decode(), mo = oU);
+         return Po.decode(yo().subarray(UU, UU + oU))
+       }(UU >>> 0, oU)
+     }
+     let iU = null;
+     let fU = null;
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L515-L604` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1123) · [Before (L515-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L515-L604)

```diff
-       let {
-         onFinish: Lr,
-         doneRef: tr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, sr.z)(), [Cr, Rr] = (0, pr.useState)(!1), Nr = (0, pr.useRef)(!1), yr = Xr((() => {
-         Lr(Nr.current)
-       })), qr = rr => {
-         Nr.current = rr, Rr(rr), yr.submit()
-       };
-       (0, pr.useEffect)((() => {
-         !yr.busy && Cr && Rr(!1)
-       }), [yr.busy, Cr]);
-       const Br = yr.busy ? Cr ? "signIn" : "done" : null,
-         ar = rr => ({
- ... (74 more removed lines; see GitHub link above)
+       return Ro[UU]
```

#### 21. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L606-L609` → after: `L1125-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1125-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1125-L1184) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L606-L609)

```diff
-   },
-   36040: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
+     let Ro = new Array(1024).fill(void 0);
+     Ro.push(void 0, null, !0, !1);
+     let Do = Ro.length;
+ 
+     function Vo(UU) {
+       return void 0 === UU || null === UU
+     }
+ 
+     function ko(UU, oU) {
+       const yU = oU(2 * UU.length, 2) >>> 0;
+       return (null !== iU && 0 !== iU.byteLength || (iU = new Uint16Array(Fo.memory.buffer)), iU).set(UU, yU / 2), eo = UU.length, yU
+     }
+ 
+     function Mo(UU, oU) {
+       const yU = oU(4 * UU.length, 4) >>> 0;
+       return Uo().set(UU, yU / 4), eo = UU.length, yU
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L611-L641` → after: `L1186-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1186-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1186-L1194) · [Before (L611-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L611-L641)

```diff
-     var pr = tr(2237),
-       sr = tr(1716);
-     const Kr = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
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
- ... (15 more removed lines; see GitHub link above)
+     Po.decode();
+     const po = 2146435072;
+     let mo = 0;
+     const Co = new TextEncoder;
+     "encodeInto" in Co || (Co.encodeInto = function(UU, oU) {
+       const yU = Co.encode(UU);
+       return oU.set(yU), {
+         read: UU.length,
+         written: yU.length
```

#### 23. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L643` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1196-L1197) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L643)

```diff
-     };
+     });
+     let wo, Ko, Fo, eo = 0;
```

#### 24. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L646-L652` → after: `L1200-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1200-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1200-L1249) · [Before (L646-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L646-L652)

```diff
-       for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
-       if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
-       else
-         for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
-           XK: tr,
-           MK: sr
-         })
+       return Ko = UU, Fo = UU.exports, wo = oU, XU = null, WU = null, iU = null, fU = null, oo = null, Fo.YYjO(), Fo
+     }
+ 
+     function ro(UU) {
+       if (void 0 !== Fo) return Fo;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module: UU
+       } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const oU = bU();
+       UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
+       return so(new WebAssembly.Instance(UU, oU), UU)
+     }
+     async function ao(UU) {
+       if (void 0 !== Fo) return Fo;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module_or_path: UU
+ ... (34 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L655` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1252) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L655)

```diff
-   35814: (rr, Lr, tr) => {
+   38624: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L658-L660` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1255-L1256) · [Before (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L658-L660)

```diff
-       g: () => Sr,
-       j: () => ar,
-       k: () => Br
+       f: () => kU,
+       h: () => MU
```

#### 27. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L662-L666` → after: `L1258-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1258-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1258-L1260) · [Before (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L662-L666)

```diff
-     var pr = tr(160),
-       sr = tr(1407),
-       Kr = tr(1330),
-       Cr = tr(1244),
-       br = tr(1987);
+     var qU = yU(38633),
+       RU = yU(2814),
+       DU = yU(38636);
```

#### 28. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L668-L671` → after: `L1262-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1262-L1265) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L668-L671)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       name: RU.d,
+       url: () => new yU.U(yU(38645)),
+       init: qU.default,
+       bindings: qU
```

#### 29. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L674-L675` → after: `L1268-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1268-L1272) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L674-L675)

```diff
-     function Sr(rr) {
-       return kr[rr]
+     function kU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU,
+         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU,
+         yU = arguments.length > 2 ? arguments[2] : void 0;
+       return (0, DU.k)(UU, oU, yU)
```

#### 30. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L679` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1276) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L679)

```diff
-       return (0, br.b)(rr) ? "outdated" : rr instanceof pr.d ? 429 === rr.httpCode ? "busy" : "server" : "offline"
+       return (0, RU.G)((() => UU), qU, VU)
```

#### 31. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L681-L688` → after: `L1278-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1278-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1278-L1283) · [Before (L681-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L681-L688)

```diff
- 
-     function Nr(rr, Lr, tr) {
-       return (0, Cr.postJsonWithMetricsCookiesAndJsonResponse)(`${Kr.clientSideServerUrls.indexUrl}${Lr}`, tr, {
-         retries: 3
-       }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Lr, rr), {
-         outcome: "failed",
-         failure: Rr(rr)
-       })))
+   },
+   38609: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return new Error(`${UU}: ${oU instanceof Error?`${oU.name}: ${oU.message}`:String(oU)}`, {
+         cause: oU
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L691-L692` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1298-L1299) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L691-L692)

```diff
-     function yr(rr) {
-       return "outcome" in rr && "failed" === rr.outcome
+     function VU() {
+       return new URL(new yU.U(yU(38617)).href, globalThis.location?.href).href
```

#### 33. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L695-L706` → after: `L1303-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1303-L1306) · [Before (L695-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L695-L706)

```diff
-     function qr(rr) {
-       return console.error("Error when trying to get with new name from DB", rr), {
-         outcome: "refused",
-         message: rr
-       }
-     }
-     async function Br(rr) {
-       const Lr = await Nr(rr, "/index/name/random", {});
-       return yr(Lr) ? Lr : "err" in Lr ? qr(Lr.err) : (rr.setPlayerName(Lr.name), {
-         outcome: "changed",
-         name: Lr.name
-       })
+     function MU() {
+       return kU ??= (async () => (0, qU.M)(new URL(VU()), (0, RU.d)("bloxd_wasm_textures")))().catch((UU => {
+         throw (0, DU.d)((0, qU.Q)(UU), UU)
+       })), kU
```

#### 34. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L708-L717` → after: `L1308-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1308-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1308-L1320) · [Before (L708-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L708-L717)

```diff
-     async function ar(rr, Lr) {
-       const tr = await Nr(rr, "/index/name/update", {
-         name: Lr
-       });
-       return yr(tr) ? tr : "err" in tr ? qr(tr.err) : tr.nameExists ? {
-         outcome: "taken"
-       } : (rr.setPlayerName(Lr), {
-         outcome: "changed",
-         name: Lr
-       })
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
+ 
+     function RU(UU, oU) {
+       return DU(UU, oU) ? `trap=alloc_failed ${oU} bytes` : `trap=${UU}`
```

#### 35. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L721-L734` → after: `L1324-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1324-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1324-L1337) · [Before (L721-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L721-L734)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const pr = 1 === Lr ? 1 : 10 ** (Lr - 1),
-         Kr = String(pr + Math.floor(tr() * (10 ** Lr - pr)));
-       return `${rr.slice(0,sr.f-Lr)}${Kr}`
-     }
-     const Zr = [1, 2, 3, 4];
-     async function vr(rr, Lr) {
-       const tr = await ar(rr, Lr);
-       if ("taken" !== tr.outcome) return tr;
-       for (const pr of Zr) {
-         const tr = er(Lr, pr),
-           sr = await ar(rr, tr);
-         if ("taken" !== sr.outcome) return sr
-       }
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
+       const RU = oU(),
+         DU = yU();
```

#### 36. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L736` → after: `L1339-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/234.js#L1339-L1341) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/234.js#L736)

```diff
-         outcome: "taken"
+         kind: qU,
+         panic: DU > 0 ? null : RU,
+         refusedBytes: DU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4-L16` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L4-L8) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L4-L16)

```diff
-   35855: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => zr,
-       g: () => wL,
-       j: () => iL,
-       n: () => FL,
-       p: () => DL,
-       r: () => aL,
-       s: () => ZL,
-       v: () => vL,
-       w: () => jL,
-       z: () => nL,
-       A: () => xL
+   36302: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ALL_DEV_TOOLS: () => VU,
+       coreDevTools: () => ZU,
+       devTools: () => MU
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L18-L54` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L10-L14) · [Before (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L18-L54)

```diff
-     var pr = tr(278),
-       sr = tr(26),
-       Kr = tr(107),
-       Cr = tr(1864),
-       br = tr(5550),
-       kr = tr(4295),
-       Sr = tr(4297),
-       Rr = tr(50);
-     const {
-       windows: Nr,
-       target: yr,
-       stepDown: qr,
-       stepUp: Br,
-       noGain: ar,
-       probe: er
-     } = Sr.d, Zr = 1e3 / 60 * 1.08, vr = 1e3 / 55, wr = 1e3 / 45, xr = 1e3 / 30 * .92, jr = 1e3 / 30 * 1.08;
- ... (21 more removed lines; see GitHub link above)
+     var qU = yU(770),
+       RU = yU(1569),
+       DU = yU(36307);
+     const VU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function kU() {
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L56-L354` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L16-L17) · [Before (L56-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L56-L354)

```diff
-         fast: pr,
-         masked: sr,
-         longFrame: Kr,
-         paced: Cr
-       } = rr;
-       return !Kr && (pr && !Cr || Lr) ? sr && !tr ? "hold" : "rise" : sr ? rr.dropping ? "break" : "hold" : (Kr ? pr || Lr : pr && !tr) ? "hold" : "break"
-     }
-     const lr = Nr.windowMs,
-       fr = Nr.settleMs,
-       ur = Nr.graceMs,
-       Hr = Nr.minIntervals,
-       Er = 1e3 * Hr / lr,
-       Yr = Math.floor(1e4 / lr),
-       Fr = ar.backoffMs,
-       ir = ar.maxMs;
-     class nr {
- ... (283 more removed lines; see GitHub link above)
+         noaDevTools: UU
+       } = await yU.e(295).then((() => yU(44415)));
```

#### 4. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L357-L420` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L20-L22) · [Before (L357-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L357-L420)

```diff
- 
-     function hr() {
-       return Mr() > 0 ? or : Pr
-     }
- 
-     function mr() {
-       const rr = Rr.h.getItem(hr());
-       return "object" !== typeof rr || null === rr || "string" !== typeof rr.gpu ? null : rr
-     }
- 
-     function Gr(rr) {
-       return {
-         untilEpochMs: Date.now() + (rr.untilMs - performance.now()),
-         backoffMs: rr.backoffMs,
-         fps: rr.fps
-       }
- ... (48 more removed lines; see GitHub link above)
+     const MU = new class {
+         constructor() {
+           this.loadHost = kU, this.tools = VU
```

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L422-L499` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L24-L25) · [Before (L422-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L422-L499)

```diff
-       }
-       return pL
-     }
- 
-     function CL(rr, Lr) {
-       return (0, kr.E)(rr, (0, kr.F)(Lr))
-     }
- 
-     function bL(rr, Lr, tr) {
-       const pr = rr.length - 1;
-       return !(0, Kr.isMobile)() || Mr() > 0 && (0, Tr.g)() ? pr : Math.min(pr, Math.max(tr, CL(rr, Lr) + Sr.d.pixels.mobileRungsBelowStart))
-     }
- 
-     function kL(rr, Lr) {
-       var tr;
-       const pr = Lr.indexOf(null !== (tr = rr.failedUpN) && void 0 !== tr ? tr : -1);
- ... (62 more removed lines; see GitHub link above)
+         setHost(UU) {
+           this.tools = null === UU ? VU : UU.tools, this.loadHost = null === UU ? kU : async () => UU
```

#### 6. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L501-L508` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L27-L48) · [Before (L501-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L501-L508)

```diff
-       }))
-     }
-     let gL = 0;
- 
-     function cL() {
-       var rr;
-       const Lr = null !== (rr = mr()) && void 0 !== rr ? rr : {
-           gpu: NL
+         supports(UU) {
+           return this.tools.has(UU)
+         }
+         async downloadScene(UU, oU) {
+           const yU = await this.loadHost();
+           await yU.downloadScene(UU, oU)
+         }
+         async setAmbientLightIntensity(UU) {
+           const oU = await this.loadHost();
+           await oU.setAmbientLightIntensity(UU)
+         }
+         async capturePhoto(UU, oU, yU) {
+           return (await this.loadHost()).capturePhoto(UU, oU, yU)
+         }
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L510-L610` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L50-L57) · [Before (L510-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L510-L610)

```diff
-         tr = Ir();
-       gL = dr();
-       const pr = KL();
-       SL = new nr({
-           changed: qL,
-           eN: () => {
-             fL({
-               heldN: void 0
-             })
-           },
-           QS: rr => {
-             var Lr;
-             const tr = Ir()[rr],
-               pr = {
-                 heldN: tr,
-                 heldAt: Date.now(),
- ... (85 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 8. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L612-L650` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/235.js#L59-L62) · [Before (L612-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/235.js#L612-L650)

```diff
-       }
-     }
- 
-     function DL() {
-       var rr;
-       null === (rr = SL) || void 0 === rr || rr.resized(performance.now())
-     }
-   },
-   35864: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr
-     });
-     var pr = tr(107),
-       sr = tr(142);
- 
-     function Kr(rr, Lr, tr) {
- ... (23 more removed lines; see GitHub link above)
+       };
+     qU.L && MU.setHost(ZU), (0, RU.R)((() => {
+       MU.setHost(ZU)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L2)

```diff
- export const ids = [236];
+ export const ids = [235, 236];
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L4)

```diff
-   35955: (rr, Lr, tr) => {
+   36307: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     const qU = new Set(["chunkBorders"])
+   },
+   36302: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L6-L29` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L12-L14) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => pr,
-       armourReductionOf: () => Ar,
-       clipSizeOf: () => Or,
-       creativeAltNames: () => CL,
-       creativeCategoryOf: () => zr,
-       creativeItemCategories: () => br,
-       creativeItemCategoryIcons: () => kr,
-       creativeItemIds: () => Vr,
-       descriptionOf: () => Wr,
-       displayNameOf: () => Jr,
-       dropsNothing: () => Xr,
-       enchantmentPerksOf: () => Gr,
-       gunTypeOf: () => Ir,
-       harvestsNullLevelOf: () => Mr,
-       isDevOnlyItem: () => tL,
-       itemIsDisabled: () => sL,
- ... (8 more removed lines; see GitHub link above)
+       ALL_DEV_TOOLS: () => VU,
+       coreDevTools: () => ZU,
+       devTools: () => MU
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L31-L71` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L16-L23) · [Before (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L31-L71)

```diff
-     const pr = 8578,
-       sr = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Kr = "S-$SW$$R&$[H2$)$'$)$4$)$X*$I6$-$%$%$JE1$`E1$%%%$]5$b7$ZI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$]W3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       Cr = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       br = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       kr = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (25 more removed lines; see GitHub link above)
+     var qU = yU(770),
+       RU = yU(1569),
+       DU = yU(36307);
+     const VU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function kU() {
+       const {
+         noaDevTools: UU
+       } = await yU.e(295).then((() => yU(44415)));
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L74-L221` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L26-L28) · [Before (L74-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L74-L221)

```diff
- 
-     function ar(rr) {
-       return rr === Rr.g ? null : (0, Rr.C)(rr)
-     }
-     const er = qr("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       Zr = qr("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,@#%$+##$#4+#+##$+ … [truncated]
-       vr = new Map,
-       wr = new Map;
-     let xr = -1;
- 
-     function jr(rr, Lr, tr) {
-       xr !== (0, Sr.e)() && (xr = (0, Sr.e)(), vr.clear(), wr.clear());
-       let pr = rr.get(Lr);
-       return void 0 === pr && (pr = tr(), void 0 !== pr && rr.set(Lr, pr)), pr
-     }
-     const gr = qr("_$EO+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const MU = new class {
+         constructor() {
+           this.loadHost = kU, this.tools = VU
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L223-L226` → after: `L30-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L30-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/236.js#L30-L68) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/236.js#L223-L226)

```diff
-         KL = Lr
-       }
-       return KL
-     }
+         setHost(UU) {
+           this.tools = null === UU ? VU : UU.tools, this.loadHost = null === UU ? kU : async () => UU
+         }
+         supports(UU) {
+           return this.tools.has(UU)
+         }
+         async downloadScene(UU, oU) {
+           const yU = await this.loadHost();
+           await yU.downloadScene(UU, oU)
+         }
+         async setAmbientLightIntensity(UU) {
+           const oU = await this.loadHost();
+           await oU.setAmbientLightIntensity(UU)
+         }
+         async capturePhoto(UU, oU, yU) {
+           return (await this.loadHost()).capturePhoto(UU, oU, yU)
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L4-L6)

```diff
-   36005: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Jr
+   39211: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       isMoreOptionsInFooter: () => dU,
+       showOnboardingPopup: () => uU
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8-L48` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L9-L29) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L8-L48)

```diff
-     var pr = tr(72),
-       sr = tr(646),
-       Kr = tr(3215),
-       Cr = tr(4467),
-       br = tr(107),
-       kr = tr(1317),
-       Sr = tr(4527),
-       Rr = tr(4530),
-       Nr = tr(1678),
-       yr = tr(3966),
-       qr = tr(144),
-       Br = tr(1583),
-       ar = tr(1548),
-       er = tr(1423);
- 
-     function Zr() {
- ... (25 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1440),
+       DU = yU(1687),
+       VU = yU(2630),
+       kU = yU(1799),
+       MU = yU(926),
+       ZU = yU(5608),
+       nU = yU(1913),
+       TU = yU(411),
+       hU = yU(1909),
+       PU = yU(3444),
+       pU = yU(1350),
+       mU = yU.n(pU),
+       CU = yU(1377),
+       wU = yU(36534),
+       KU = yU(3673),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L52-L53` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L33-L34) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L52-L53)

```diff
-         price: Lr,
-         perks: tr
+         open: oU,
+         onToggle: yU
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L57-L84` → after: `L38-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L38-L48) · [Before (L57-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L57-L84)

```diff
-       } = (0, kr.z)();
-       return (0, er.jsxs)("div", {
-         className: "StoreSubscriptionTerms",
-         children: [tr, (0, er.jsx)("div", {
-           className: "SmallTextLight",
-           children: pr("payments:subscriptionRenewsMonthly", {
-             price: Lr
-           })
-         }), (0, er.jsxs)("div", {
-           className: "StoreSubscriptionTermsLinks SmallTextLight",
-           children: ["mobileIos" === qr.siteUsed && (0, er.jsx)("a", {
-             href: xr,
-             target: "_blank",
-             rel: "noreferrer",
-             children: pr("payments:appleTermsOfUse")
-           }), "mobileIos" !== qr.siteUsed && (0, er.jsx)("a", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, RU.J)();
+       return (0, sU.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": oU,
+         "aria-controls": oU ? rU : void 0,
+         onClick: () => {
+           oU || (0, ZU.h)("more"), yU()
+         },
+         children: [qU("homePage:onboardingMoreOptions"), (0, sU.jsx)(lU.c, {
+           name: oU ? "caret-up" : "caret-down"
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L88-L140` → after: `L52-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L52-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L52-L66) · [Before (L88-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L88-L140)

```diff
-     var cr = tr(7820),
-       lr = tr(3323);
- 
-     function fr(rr) {
-       return null === rr.displayPrice ? rr.price : null
-     }
-     var ur = tr(4600),
-       Hr = tr(3489),
-       Er = tr(4604),
-       Yr = tr(4496),
-       Fr = tr(4472),
-       ir = tr(1244),
-       nr = tr(5079),
-       Dr = tr(1239);
- 
-     function Tr(rr) {
- ... (37 more removed lines; see GitHub link above)
+     const OU = Object.entries(nU.c).filter((UU => {
+       let [, oU] = UU;
+       return "default" === oU.cosmeticPack
+     }));
+ 
+     function JU(UU) {
+       return hU.b.default.colourGroups[UU].colours.map(((UU, oU) => {
+         let {
+           rbg: yU,
+           order: qU
+         } = UU;
+         return {
+           rbg: yU,
+           order: qU,
+           index: oU
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L142-L157` → after: `L68-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L68-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L68-L81) · [Before (L142-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L142-L157)

```diff
-       }), [rr, Lr, Br, ar, Nr, kr]), {
-         offer: er,
-         purchaseUnderWay: tr,
-         notice: sr,
-         pendingIntentId: Zr,
-         mountedRef: qr,
-         checkOut: async function(rr) {
-           const tr = await br(rr);
-           qr.current && ("unknownPackage" === tr.kind && Rr({
-             loadedFor: Lr,
-             offer: {
-               kind: "unavailable"
-             }
-           }), yr((rr => rr + 1)))
-         }
-       }
+       })).sort(((UU, oU) => UU.order - oU.order))
+     }
+     const GU = JU("eyes"),
+       YU = JU("skin");
+ 
+     function QU(UU, oU) {
+       var yU;
+       if (void 0 === oU || "default" !== (null === (yU = (0, PU.o)(UU, oU)) || void 0 === yU ? void 0 : yU.cosmeticPack)) return null;
+       const qU = (0, PU.k)(oU);
+       return qU && [qU[0], Number(qU[1])]
+     }
+ 
+     function AU(UU, oU, yU) {
+       return `${UU}_${oU}_${yU}`
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L162-L177` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L86-L89) · [Before (L162-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L162-L177)

```diff
-         onOfferedChange: Lr,
-         labelKey: tr,
-         gold: pr
-       } = rr;
-       return (0, Kr.usePurchasesAllowed)() && (0, Kr.subscriptionsSold)() ? (0, er.jsx)(Wr, {
-         onOfferedChange: Lr,
-         labelKey: tr,
-         gold: pr
-       }) : null
-     }
- 
-     function Wr(rr) {
-       let {
-         onOfferedChange: Lr,
-         labelKey: tr = "payments:subscribeContinue",
-         gold: Kr = !1
+         label: oU,
+         colours: yU,
+         picked: qU,
+         onPick: DU
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L181-L224` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L93) · [Before (L181-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L181-L224)

```diff
-       } = (0, kr.z)(), qr = Kr ? Nr.j : Nr.r, {
-         offer: Br,
-         purchaseUnderWay: ar,
-         notice: Zr,
-         pendingIntentId: vr,
-         mountedRef: wr,
-         checkOut: xr
-       } = Tr((0, Hr.l)(sr.f.id).placementId), [jr, Er] = (0, pr.useState)(!1), {
-         bundles: Yr
-       } = (0, Cr.useBillingOfferings)("gemShop"), Fr = null === Br || "loaded" === Br.kind && "refused" !== Br.preview.kind;
-       if ((0, pr.useEffect)((() => {
-           Lr(Fr)
-         }), [Fr]), null === Br || "unavailable" === Br.kind) return null;
-       if ("loadFailed" === Br.kind) return (0, er.jsx)(Rr.e, {
-         notice: {
-           kind: "error",
- ... (28 more removed lines; see GitHub link above)
+       } = (0, RU.J)();
```

#### 9. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L226-L269` → after: `L95-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L95-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L95-L125) · [Before (L226-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L226-L269)

```diff
-         className: "StoreSubscribe",
-         onClick: rr => {
-           rr.stopPropagation()
-         },
-         children: [(0, er.jsx)(Rr.e, {
-           notice: Zr,
-           className: "SmallTextBold"
-         }), (0, er.jsxs)("div", {
-           className: "StoreCta StoreSubscribeCta",
-           children: [(0, er.jsx)(qr, {
-             className: "StoreSubscribeButton",
-             isShiny: Kr,
-             onClick: () => {
-               !async function(rr, Lr) {
-                 if ("refund" === Lr.kind) {
-                   Er(!0);
- ... (28 more removed lines; see GitHub link above)
+         className: "OnboardingColours",
+         children: [(0, sU.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: oU
+         }), (0, sU.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": oU,
+           children: yU.map(((UU, oU) => {
+             let {
+               rbg: yU,
+               index: RU
+             } = UU;
+             return (0, sU.jsx)("button", {
+               type: "button",
+               className: mU()("OnboardingSwatch", {
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L273-L311` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L129-L130) · [Before (L273-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L273-L311)

```diff
-   },
-   54790: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       openRankBenefitPopup: () => Jr
-     });
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(72),
-       Cr = tr(3493),
-       br = tr(4523),
-       kr = tr(646),
-       Sr = tr(1789),
-       Rr = tr(1703),
-       Nr = tr(1711),
-       yr = tr(3215),
-       qr = tr(4513),
- ... (23 more removed lines; see GitHub link above)
+ 
+     function bU(UU) {
```

#### 11. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L313-L314` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L132-L134) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L313-L314)

```diff
-         popup: pr,
-         closePopup: Fr
+         moreOptions: oU,
+         onToggleMoreOptions: yU,
+         moreOptionsBelowPresets: DU
```

#### 12. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L318-L331` → after: `L138-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L138-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L138-L152) · [Before (L318-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L318-L331)

```diff
-       } = (0, er.z)(), {
-         userContext: Jr
-       } = (0, cr.b)(), Wr = (0, fr.h)(), Pr = Jr.getPlayerRanks().includes(kr.f.rank), or = (0, Kr.useRef)(Pr), [Or, Ar] = (0, Kr.useState)(yr.subscriptionsSold), dr = Wr && (0, yr.subscriptionsSold)() && Or, Ir = null !== (Lr = pr.noteKey) && void 0 !== Lr ? Lr : Wr ? function(r … [truncated]
-         return "homes" !== rr.benefit ? null : "rankBenefit:homeLockedTitle" === rr.titleKey ? "rankBenefit:homeLockedHint" : rr.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(pr) : null, Xr = Wr && (0, Sr.i)(kr.f.id, Date.now()), Mr = Wr ? dr || !Xr ? "cancel" : "content" : "confirm";
-       return (0, Kr.useEffect)((() => {
-         Pr && !or.current && Fr(), or.current = Pr
-       }), [Pr, Fr]), (0, Yr.jsxs)(wr.e, {
-         className: "RankBenefitPopup",
-         title: pr.titleKey,
-         subtitle: Wr ? pr.textKey : null !== (tr = pr.textKeyNoPurchase) && void 0 !== tr ? tr : pr.textKey,
-         textOpts: {
-           title: pr.params,
-           subtitle: pr.params
+       } = (0, RU.J)(), {
+         userContext: kU,
+         isUserContextUpdating: MU
+       } = (0, eU.c)(), [, nU] = (0, qU.useReducer)((UU => UU + 1), 0), hU = (0, qU.useRef)({}), PU = (0, qU.useRef)(null), pU = (0, qU.useRef)({}), lU = (0, FU.e)(), JU = {
+         ...kU.getPlayerCosmetics(),
+         ...PU.current
+       }, bU = (0, qU.useRef)(null);
+       (0, qU.useEffect)((() => {
+         var UU;
+         oU && (null === (UU = bU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [oU]);
+       const xU = (UU, oU) => {
+           (0, wU.e)(UU, Object.entries(oU)), lU.current ? nU() : UU.publishUpdateIfCurrent()
```

#### 13. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L333-L335` → after: `L154-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L154-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L154-L175) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L333-L335)

```diff
-         confirm: Wr ? void 0 : {
-           text: "general:ok",
-           onClick: Fr
+         NU = function(UU) {
+           let {
+             isDefault: oU = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const yU = {
+             ...!MU && kU.isLoggedIn() ? pU.current : PU.current,
+             ...UU
+           };
+           if (!MU) return PU.current = null, pU.current = {}, void xU(kU, yU);
+           PU.current = yU, oU || (pU.current = {
+             ...pU.current,
+             ...UU
+           }), nU(), CU.userContextManager.getCurrentUserContext().then((UU => {
+             if (PU.current !== yU) return;
+             PU.current = null;
+             const oU = pU.current;
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L337-L361` → after: `L177-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L177-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L177-L236) · [Before (L337-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L337-L361)

```diff
-         padStartsOn: Mr,
-         cancel: Wr ? {
-           text: "rankBenefit:notNow",
-           onClick: Fr
-         } : void 0,
-         footer: Wr && (0, Yr.jsx)("button", {
-           type: "button",
-           className: "RankBenefitPopupAllBenefits",
-           onClick: () => {
-             Fr(), (0, Hr.w)(pr.benefit, "rankBenefitPopup")
-           },
-           children: Tr("rankBenefit:seeAllBenefits")
-         }),
-         children: [(0, Yr.jsx)(ur.c, {
-           className: "RankBenefitPopupLogo"
-         }), pr.details && (0, Yr.jsx)("ul", {
- ... (9 more removed lines; see GitHub link above)
+         zU = (0, qU.useRef)(!1);
+       (0, qU.useEffect)((() => {
+         zU.current || (zU.current = !0, !MU && kU.isLoggedIn() || NU((0, TU.Mc)(OU)[1].cosmetics, {
+           isDefault: !0
+         }))
+       }), []), (0, qU.useEffect)((() => () => {
+         kU.publishUpdateIfCurrent()
+       }), [kU]);
+       const vU = QU("eyes", JU.eyes),
+         tU = QU("skin", JU.skin);
+       return (0, sU.jsxs)(sU.Fragment, {
+         children: [(0, sU.jsx)("div", {
+           className: "OnboardingPresets",
+           children: OU.map(((UU, oU) => {
+             let [yU, {
+               cosmetics: qU
+ ... (44 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L363-L403` → after: `L238-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L238-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L238-L255) · [Before (L363-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L363-L403)

```diff
-           className: "RankBenefitPopupSubscribe",
-           children: [(0, Yr.jsx)(lr.d, {
-             onOfferedChange: Ar,
-             labelKey: pr.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
-             gold: !0
-           }), Xr && (0, Yr.jsx)("div", {
-             className: "StoreCta RankBenefitPopupBuy",
-             children: (0, Yr.jsxs)(gr.e, {
-               padDefaultFocus: "content" === Mr,
-               touchPressOn: "pointerup",
-               analyticsClick: {
-                 id: "store.buy",
-                 value: "superRank"
-               },
-               onClick: function() {
-                 if (!Jr.isLoggedIn() && !(0, yr.guestsMayBuy)()) return Fr(), (0, Hr.w)(pr.benefit, "rankBenefitPopup"), void(0, qr.c)("superRank", null);
- ... (25 more removed lines; see GitHub link above)
+           ref: bU,
+           id: rU,
+           className: "OnboardingMore",
+           children: [(0, sU.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, sU.jsx)(KU.b, {
+               cosmetics: JU
+             })
+           }), (0, sU.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, sU.jsx)(HU, {
+               label: VU("homePage:onboardingEyeColour"),
+               colours: GU,
+               picked: null === vU || void 0 === vU ? void 0 : vU[1],
+               onPick: UU => {
+                 var oU;
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L405-L411` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L257-L267) · [Before (L405-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L405-L411)

```diff
-               }), (0, Yr.jsxs)("span", {
-                 className: "StoreCtaPrice",
-                 children: ["\xb7", (0, Yr.jsx)(jr.b, {
-                   amount: Cr.o.price
-                 })]
-               })]
-             })
+               }
+             }), (0, sU.jsx)(HU, {
+               label: VU("homePage:onboardingSkinColour"),
+               colours: YU,
+               picked: null === tU || void 0 === tU ? void 0 : tU[1],
+               onPick: UU => {
+                 (0, ZU.h)("skin"), hU.current.skin = UU, NU({
+                   skin: AU("skin", "0", UU)
+                 })
+               }
+             })]
```

#### 17. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L416-L420` → after: `L272-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L272-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L272-L494) · [Before (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L416-L420)

```diff
- 
-     function Jr(rr) {
-       if (Fr || rr.onlyWhereSold && !(0, fr.d)()) return;
-       Fr = !0;
-       Zr.NotificationProvider.showCustomPopup({
+     var xU = yU(305),
+       NU = yU(99),
+       zU = yU(2616);
+ 
+     function vU(UU) {
+       let {
+         disabled: oU,
+         loading: yU,
+         onPress: qU,
+         withIcon: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, RU.J)();
+       return (0, sU.jsxs)(kU.e, {
+         className: "OnboardingSignInButton",
+ ... (207 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L422-L423` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L496-L499) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L422-L423)

```diff
-           popup: rr,
-           closePopup: Lr
+           onFinish: oU => {
+             UU.finished || ((0, ZU.g)(), oU && (0, ZU.t)(), UU.finished = !0, UU.signIn = oU, yU())
+           },
+           doneRef: oU
```

#### 19. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L425-L428` → after: `L501-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L501-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L501-L604) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L425-L428)

```diff
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         Fr = !1
-       }))
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         dismiss: () => {
+           var UU;
+           null === (UU = oU.press) || void 0 === UU || UU.call(oU)
+         },
+         onClose: () => {
+           UU.finished || (0, ZU.f)(), UU.signIn && (0, VU.c)()
+         }
+       })
+     }
+ 
+     function XU(UU) {
+       let {
+         onFinish: oU,
+ ... (88 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L431` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L607) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L431)

```diff
-   35958: (rr, Lr, tr) => {
+   36534: (UU, oU, yU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L433-L434` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L609) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L433-L434)

```diff
-       d: () => Kr,
-       h: () => Cr
+       e: () => VU
```

#### 22. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L436-L444` → after: `L611-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L611-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/237.js#L611-L737) · [Before (L436-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/237.js#L436-L444)

```diff
-     var pr = tr(3215),
-       sr = tr(3230);
- 
-     function Kr() {
-       return (0, pr.purchasesAllowed)() && (0, sr.c)(Date.now())
-     }
- 
-     function Cr() {
-       return (0, pr.usePurchasesAllowed)(), Kr()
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
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   35979: (rr, Lr, tr) => {
+   36358: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6-L31` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L6-L16) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L6-L31)

```diff
-       d: () => Cr
-     });
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1423);
- 
-     function Cr(rr) {
-       let {
-         owned: Lr,
-         total: tr
-       } = rr;
-       return tr <= 1 ? null : (0, Kr.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: tr
-         }, ((rr, tr) => (0, Kr.jsx)("span", {
- ... (10 more removed lines; see GitHub link above)
+       d: () => iU,
+       g: () => Fo,
+       h: () => bo,
+       i: () => Ho,
+       k: () => No,
+       m: () => mo,
+       q: () => wo,
+       u: () => Ko,
+       w: () => so,
+       A: () => xo,
+       B: () => eo
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L33-L316` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L18-L34) · [Before (L33-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L33-L316)

```diff
-     var pr = tr(72);
-     var sr = tr(26),
-       Kr = tr(2219),
-       Cr = tr(33),
-       br = tr(3672),
-       kr = tr(1218),
-       Sr = tr.n(kr),
-       Rr = tr(1669),
-       Nr = tr(1317),
-       yr = tr(5671),
-       qr = tr(1580),
-       Br = tr(1678),
-       ar = tr(2227),
-       er = tr(1595),
-       Zr = tr(2207),
-       vr = tr(2282),
- ... (268 more removed lines; see GitHub link above)
+     var qU = yU(295),
+       RU = yU(21),
+       DU = yU(99),
+       VU = yU(1980),
+       kU = yU(5793),
+       MU = yU(4594),
+       ZU = yU(4601),
+       nU = yU(38);
+     const {
+       windows: TU,
+       target: hU,
+       stepDown: PU,
+       stepUp: pU,
+       noGain: mU,
+       probe: CU
+     } = ZU.b, wU = 1e3 / 60 * 1.08, KU = 1e3 / 55, FU = 1e3 / 45, eU = 1e3 / 30 * .92, lU = 1e3 / 30 * 1.08;
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L318-L320` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L36) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L318-L320)

```diff
-         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = rr => {
-           this.selectedId = rr, this.emit()
-         }
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L322-L323` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L38-L47) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L322-L323)

```diff
-       WN(rr) {
-         this.entries = rr.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
+       frame(UU, oU) {
+         const yU = UU - this.lastMs;
+         this.lastMs = UU;
+         const qU = function(UU) {
+           if (UU <= 0 || UU > 100) return -1;
+           if (UU <= wU) return 0;
+           if (UU >= KU && UU <= FU) return 1;
+           return UU >= eU && UU <= lU ? 2 : -1
+         }(yU);
+         0 === qU && 2 === this.runBand && oU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), qU !== this.runBand && (this.runBand = qU, this.runLength = 0), qU < 0 || ++this.runLength < 3 || (0 === … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L325-L330` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L49-L50) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L325-L330)

```diff
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
-         }
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L350-L445` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L54) · [Before (L350-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L350-L445)

```diff
-     function Xr(rr) {
-       let {
-         entry: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Nr.z)();
-       return (0, lr.jsx)("span", {
-         className: Sr()("BoardBadge", Ar[Lr.codexEntryState]),
-         children: tr(dr[Lr.codexEntryState])
-       })
-     }
- 
-     function Mr(rr) {
-       const {
-         t: Lr
- ... (80 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU) {
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L447-L458` → after: `L56-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L56-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L56-L207) · [Before (L447-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L447-L458)

```diff
-         t: pr
-       } = (0, Nr.z)();
-       return (0, lr.jsxs)("div", {
-         className: "CodexProgress",
-         children: [pr(`${fr}:codexProgress`, {
-           contained: String(Lr),
-           total: String(tr)
-         }), (0, lr.jsx)("span", {
-           className: "CodexProgressMeter",
-           children: (0, lr.jsx)("span", {
-             style: {
-               width: Lr / tr * 100 + "%"
+         fast: qU,
+         masked: RU,
+         longFrame: DU,
+         paced: VU
+       } = UU;
+       return !DU && (qU && !VU || oU) ? RU && !yU ? "hold" : "rise" : RU ? UU.dropping ? "break" : "hold" : (DU ? qU || oU : qU && !yU) ? "hold" : "break"
+     }
+     const aU = TU.windowMs,
+       OU = TU.settleMs,
+       JU = TU.graceMs,
+       GU = TU.minIntervals,
+       YU = 1e3 * GU / aU,
+       QU = Math.floor(1e4 / aU),
+       AU = mU.backoffMs,
+       HU = mU.maxMs;
+     class bU {
+ ... (136 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L460-L637` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L209) · [Before (L460-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L460-L637)

```diff
-           })
-         })]
-       })
-     }
- 
-     function Vr(rr) {
-       let {
-         entry: Lr,
-         fileNumber: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), sr = "codexContained" === Lr.codexEntryState;
-       return (0, lr.jsx)("section", {
-         className: "BoardDetail",
-         children: (0, lr.jsxs)("article", {
- ... (162 more removed lines; see GitHub link above)
+             return
```

#### 10. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L688-L698` → after: `L213-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L213-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L213-L324) · [Before (L688-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L688-L698)

```diff
-     }
- 
-     function SL(rr, Lr, tr, pr) {
-       const sr = {
-         ...Lr,
-         loadoutSlotEquippedId: tr,
-         loadoutSlotOptions: Lr.loadoutSlotOptions.map((rr => null !== pr && rr.loadoutOptionId === pr.loadoutOptionId ? pr : rr))
-       };
-       return {
-         ...rr,
-         loadoutSlots: rr.loadoutSlots.map((rr => rr === Lr ? sr : rr))
+       watch(UU, oU, yU, qU, RU, DU) {
+         const VU = this.climbed;
+         null !== VU && !qU && !RU && ++VU.heldWindows >= pU.heldWindows && (this.climbed = null, this.record(DU, UU, "AZ"), this.hooks.AZ(this.step)), qU ? (this.dropRun += oU, this.dropRunFpsSum += UU * oU, this.dropRunMasked ||= RU, RU || (this.dropRunClean += oU, this.dropRunC … [truncated]
+         const kU = null !== this.climbed ? pU : PU;
+         if (this.dropRun >= (this.dropRunMasked ? kU.maskedWindows : kU.dropWindows)) {
+           const oU = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             yU = this.dropRunClean >= PU.dropWindows && oU < this.noGainFps[this.step] * mU.heavierShare;
+           this.resetDropRun();
+           const qU = this.climbed;
+           return void(null !== qU ? (this.failUp(this.step, qU.from, UU, DU), this.climbed = qU.below) : this.step < this.lowest && (yU || this.waitOver(DU)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+             fromFps: oU,
+             early: !this.waitOver(DU),
+             judged: 0,
+             fpsSum: 0,
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L702-L706` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L336-L337) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L702-L706)

```diff
-     function RL(rr, Lr) {
-       return {
-         ...rr,
-         loadoutPerks: rr.loadoutPerks.map((rr => rr.loadoutPerkId === Lr.loadoutPerkId ? Lr : rr))
-       }
+     function BU() {
+       return (0, MU.E)(RU.e.get("clientEscMenuOptions").pixelScale) * (0, MU.A)()
```

#### 12. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L709-L720` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L340-L341) · [Before (L709-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L709-L720)

```diff
-     function NL(rr, Lr) {
-       return {
-         ...rr,
-         loadoutCoins: rr.loadoutCoins - Lr.loadoutCostCoins,
-         loadoutHeldParts: rr.loadoutHeldParts.map((rr => {
-           const tr = Lr.loadoutCostParts.find((Lr => Lr.loadoutPartCurrency === rr.loadoutHeldPartCurrency));
-           return tr ? {
-             ...rr,
-             loadoutHeldPartAmount: rr.loadoutHeldPartAmount - tr.loadoutPartAmount
-           } : rr
-         }))
-       }
+     function jU() {
+       return (0, MU.o)(BU())
```

#### 13. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L723-L755` → after: `L345-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L345-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L345-L353) · [Before (L723-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L723-L755)

```diff
-     function yL(rr, Lr) {
-       return {
-         loadoutNoticeKey: rr,
-         loadoutNoticeRefused: !1,
-         loadoutNoticeName: Lr,
-         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
-       }
-     }
-     const qL = "containmentLoadoutView";
-     class BL extends LL {
-       constructor(rr, Lr, tr, pr) {
-         super(rr, Lr, tr, pr, "loadout", CL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = rr => {
-           this.slot = rr, this.selectedId = aL(this.board, rr), this.emit()
-         }
-       }
-       messageOpens(rr) {
- ... (17 more removed lines; see GitHub link above)
+     function dU() {
+       if (null === SU) {
+         const UU = new URLSearchParams(window.location.search).get("stepProbe"),
+           oU = Number(null !== UU && void 0 !== UU ? UU : ""),
+           {
+             keepShare: yU,
+             weakKeepShare: qU
+           } = ZU.b.probe;
+         SU = 1 === oU ? (0, NU.f)() ? qU : yU : oU > .5 && oU < 1 ? oU : 0, null !== UU && 0 !== oU && 0 === SU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
```

#### 14. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L759-L765` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L358-L359) · [Before (L759-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L759-L765)

```diff
-     function aL(rr, Lr) {
-       if ("loadoutPerks" === Lr) {
-         var tr;
-         const Lr = rr.loadoutPerks;
-         return (null !== (tr = Lr.find((rr => rr.loadoutPerkEquipped))) && void 0 !== tr ? tr : Lr[0]).loadoutPerkId
-       }
-       return sL(rr, Lr).loadoutSlotEquippedId
+     function uU() {
+       return dU() > 0 ? gU : tU
```

#### 15. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L789-L793` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L363-L364) · [Before (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L789-L793)

```diff
-       const {
-         step: rr,
-         targetRef: Lr
-       } = (0, pr.useContext)(jL);
-       return (tr, pr) => (null === rr || void 0 === rr ? void 0 : rr.kind) === tr && rr.id === pr ? Lr : void 0
+       const UU = nU.k.getItem(uU());
+       return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
```

#### 16. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L796-L807` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L367) · [Before (L796-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L796-L807)

```diff
-     function cL(rr, Lr) {
-       const tr = Lr.loadoutTargetId;
-       if ("loadoutPerks" === Lr.loadoutTargetSection) {
-         const Lr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === tr));
-         return {
-           name: Lr.loadoutPerkName,
-           owned: Lr.loadoutPerkOwned,
-           equipped: Lr.loadoutPerkEquipped
-         }
-       }
-       const pr = sL(rr, Lr.loadoutTargetSection),
-         sr = pr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === tr));
+     function EU(UU) {
```

#### 17. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L809-L811` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L369-L371) · [Before (L809-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L809-L811)

```diff
-         name: sr.loadoutOptionName,
-         owned: sr.loadoutOptionOwnedTier > 0,
-         equipped: pr.loadoutSlotEquippedId === tr
+         untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
```

#### 18. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L828-L860` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L376-L379) · [Before (L828-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L828-L860)

```diff
-       let {
-         view: Lr,
-         onDismiss: tr,
-         children: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Nr.z)(), Cr = Lr.loadout, br = Lr.open ? Cr.loadoutWalkthrough.map((rr => ({
-         target: rr,
-         info: cL(Cr, rr)
-       }))).find((rr => {
-         let {
-           info: Lr
-         } = rr;
-         return !Lr.equipped
-       })) : void 0;
- ... (17 more removed lines; see GitHub link above)
+       return void 0 === UU || "number" !== typeof UU.fps ? null : {
+         untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
```

#### 19. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L952-L956` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L382) · [Before (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L952-L956)

```diff
-     const YL = {
-       loadoutStatFireRate: `${fr}:loadoutUnitPerMinute`,
-       loadoutStatReload: `${fr}:loadoutUnitSeconds`,
-       loadoutStatResupply: `${fr}:loadoutUnitSeconds`
-     };
+     let cU = null;
```

#### 20. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L958-L959` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L384-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L384-L389) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L958-L959)

```diff
-     function FL(rr) {
-       return "loadoutStatPotency" === rr.loadoutStatKind ? (0, Ur.X)(rr.loadoutStatValue) : String(rr.loadoutStatValue)
+     function iU() {
+       if (null === cU) {
+         const UU = new URLSearchParams(window.location.search).get("msaa");
+         cU = RU.e.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && !(0, kU.f)("antiAliasing") && (0, NU.f)())
+       }
+       return cU
```

#### 21. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L963-L1023` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L393-L394) · [Before (L963-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L963-L1023)

```diff
-       var Lr;
-       let {
-         option: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), sr = tr.loadoutOptionTiers, Kr = null === (Lr = sr[0]) || void 0 === Lr ? void 0 : Lr.loadoutTierStats.map((rr => rr.loadoutStatKind));
-       if (!Kr || 0 === Kr.length) return null;
-       const Cr = tr.loadoutOptionOwnedTier,
-         br = (rr, Lr) => {
-           var tr;
-           return null === (tr = sr[rr]) || void 0 === tr ? void 0 : tr.loadoutTierStats.find((rr => rr.loadoutStatKind === Lr))
-         };
-       return (0, lr.jsxs)("table", {
-         className: "LoadoutTierTable",
-         children: [(0, lr.jsx)("thead", {
- ... (45 more removed lines; see GitHub link above)
+       const oU = "number" === typeof UU ? Date.now() - UU : -1;
+       return oU >= 0 && oU < LU
```

#### 22. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1026-L1078` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L398-L399) · [Before (L1026-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1026-L1078)

```diff
-     function nL(rr) {
-       let {
-         view: Lr,
-         controller: tr,
-         slot: pr,
-         option: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Nr.z)(), Cr = Lr.loadout, br = sr.loadoutOptionOwnedTier, kr = sr.loadoutOptionTiers.length, Sr = pr.loadoutSlotEquippedId === sr.loadoutOptionId, Rr = br < kr ? sr.loadoutOptionTiers[br].loadoutTierCost : null, yr = null !== Rr && tL(Cr, Rr), qr = sr.loadoutOptionI … [truncated]
-       return (0, lr.jsxs)(lr.Fragment, {
-         children: [(0, lr.jsx)(TL, {
-           icon: sr.loadoutOptionIcon,
-           name: sr.loadoutOptionName,
-           status: 0 === br ? Kr(`${fr}:loadoutLocked`) : kr > 1 ? Kr(`${fr}:loadoutTier`, {
-             tier: (0, Ur.X)(br)
- ... (37 more removed lines; see GitHub link above)
+     function oo() {
+       return Uo ??= (0, DU.getDeviceDefaultPixelScale)(), yo(Uo)
```

#### 23. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1082-L1132` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L403-L404) · [Before (L1082-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1082-L1132)

```diff
-       let {
-         view: Lr,
-         controller: tr,
-         perk: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Nr.z)(), Kr = Lr.loadout, Cr = KL(Kr), br = pr.loadoutPerkId, kr = gL();
-       return (0, lr.jsxs)(lr.Fragment, {
-         children: [(0, lr.jsx)(TL, {
-           icon: pr.loadoutPerkIcon,
-           name: pr.loadoutPerkName,
-           status: pr.loadoutPerkOwned ? null : sr(`${fr}:loadoutLocked`),
-           locked: !pr.loadoutPerkOwned,
-           equipped: pr.loadoutPerkEquipped
-         }), (0, lr.jsx)("p", {
- ... (35 more removed lines; see GitHub link above)
+       const oU = RU.e.get("clientEscMenuOptions");
+       return oU.pixelSmoothing && !(0, kU.f)("pixelScale") && oU.pixelScale === UU
```

#### 24. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1135-L1178` → after: `L409-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L409-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L409-L421) · [Before (L1135-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1135-L1178)

```diff
-     function TL(rr) {
-       let {
-         icon: Lr,
-         name: tr,
-         status: pr,
-         locked: sr,
-         equipped: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, Nr.z)();
-       return (0, lr.jsxs)(Tr, {
-         icon: (0, lr.jsx)(Er, {
-           itemName: Lr
-         }),
-         name: tr,
- ... (28 more removed lines; see GitHub link above)
+     function Do() {
+       if (null === qo || Ro !== BU()) {
+         var UU;
+         Ro = BU();
+         const oU = Number(null !== (UU = new URLSearchParams(window.location.search).get(IU)) && void 0 !== UU ? UU : ""),
+           yU = jU();
+         if (oU > 0 && oU <= 1) qo = (0, MU.u)(yU, yU[0] / oU);
+         else {
+           const UU = XU(),
+             oU = Vo(yU, BU()),
+             qU = !(0, NU.i)() && fU(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === BU() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
+           qo = "number" === typeof qU ? Math.min(oU, (0, MU.u)(yU, qU)) : oU
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1180-L1190` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L423) · [Before (L1180-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1180-L1190)

```diff
-       const sr = sL(pr, Lr.slot),
-         Kr = sr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === Lr.selectedId));
-       return (0, lr.jsx)("section", {
-         className: "BoardDetail",
-         children: Kr && (0, lr.jsx)(nL, {
-           view: Lr,
-           controller: tr,
-           slot: sr,
-           option: Kr
-         })
-       })
+       return qo
```

#### 26. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1193-L1241` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L426-L427) · [Before (L1193-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1193-L1241)

```diff
-     function WL(rr) {
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), sr = Lr.loadout, Kr = gL();
-       return (0, lr.jsxs)("nav", {
-         className: "LoadoutKit",
-         "aria-label": pr(`${fr}:loadoutKit`),
-         children: [sr.loadoutSlots.map((rr => {
-           const sr = rr.loadoutSlotOptions.find((Lr => Lr.loadoutOptionId === rr.loadoutSlotEquippedId));
-           return (0, lr.jsxs)("button", {
-             ref: Kr("section", rr.loadoutSlotKind),
-             type: "button",
- ... (33 more removed lines; see GitHub link above)
+     function Vo(UU, oU) {
+       return (0, MU.u)(UU, (0, MU.w)(oU))
```

#### 27. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1244-L1296` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L430-L432) · [Before (L1244-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1244-L1296)

```diff
-     function PL(rr) {
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), sr = Lr.loadout, Kr = sr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)), Cr = gL();
-       return (0, lr.jsxs)("button", {
-         ref: Cr("section", "loadoutPerks"),
-         type: "button",
-         className: Sr()("LoadoutKitSlot", "LoadoutPerks", {
-           Selected: "loadoutPerks" === Lr.slot
-         }),
-         onClick: () => {
-           tr.selectSlot("loadoutPerks")
- ... (37 more removed lines; see GitHub link above)
+     function ko(UU, oU, yU) {
+       const qU = UU.length - 1;
+       return !(0, DU.isMobile)() || dU() > 0 && (0, NU.f)() ? qU : Math.min(qU, Math.max(yU, Vo(UU, oU) + ZU.b.pixels.mobileRungsBelowStart))
```

#### 28. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1299-L1333` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L435-L441) · [Before (L1299-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1299-L1333)

```diff
-     function oL(rr) {
-       let {
-         icon: Lr,
-         name: tr,
-         selected: pr,
-         equipped: sr,
-         locked: Kr,
-         ownedTier: Cr,
-         tiers: br,
-         buttonRef: kr,
-         onSelect: Sr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, Nr.z)();
-       return (0, lr.jsxs)(Dr, {
- ... (19 more removed lines; see GitHub link above)
+     function Mo(UU, oU) {
+       var yU;
+       const qU = oU.indexOf(null !== (yU = UU.failedUpN) && void 0 !== yU ? yU : -1);
+       return qU >= 0 && fU(UU.failedUpAt) ? {
+         step: qU,
+         untilMs: performance.now() + ZU.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 29. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1336-L1375` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L448-L449) · [Before (L1336-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1336-L1375)

```diff
-     function OL(rr) {
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const pr = Lr.loadout,
-         sr = gL();
-       if ("loadoutPerks" === Lr.slot) return (0, lr.jsx)("div", {
-         className: "BoardTiles",
-         children: pr.loadoutPerks.map((rr => (0, lr.jsx)(oL, {
-           icon: rr.loadoutPerkIcon,
-           name: rr.loadoutPerkName,
-           selected: Lr.selectedId === rr.loadoutPerkId,
-           equipped: rr.loadoutPerkEquipped,
-           locked: !rr.loadoutPerkOwned,
-           ownedTier: 0,
- ... (24 more removed lines; see GitHub link above)
+     function Po() {
+       for (const UU of ho) UU()
```

#### 30. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1378-L1388` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L452-L453) · [Before (L1378-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1378-L1388)

```diff
-     function AL(rr) {
-       let {
-         loadout: Lr
-       } = rr;
-       return (0, lr.jsx)(Jr, {
-         coins: Lr.loadoutCoins,
-         children: Lr.loadoutHeldParts.filter((rr => rr.loadoutHeldPartAmount > 0)).map((rr => (0, lr.jsx)(Fr, {
-           itemName: rr.loadoutHeldPartItem,
-           amount: rr.loadoutHeldPartAmount
-         }, rr.loadoutHeldPartCurrency)))
-       })
+     function po() {
+       return no ? null : (Oo(), null === Zo ? (null !== Uo || null !== (0, DU.peekGpuVendor)() ? oo() : yo(1)) ? Do() : null : oo() ? Zo.currentStep() : null)
```

#### 31. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1391-L1434` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L456-L461) · [Before (L1391-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1391-L1434)

```diff
-     function dL(rr) {
-       let {
-         controller: Lr
-       } = rr;
-       const tr = (0, Rr.g)(qL, Lr.getSnapshot()),
-         {
-           t: pr
-         } = (0, Nr.z)();
-       if (null === tr.loadout) return null;
-       const sr = tr.notice;
-       return (0, lr.jsx)(fL, {
-         view: tr,
-         onDismiss: Lr.dismiss,
-         children: (0, lr.jsxs)(Hr, {
-           open: tr.open,
-           onDismiss: Lr.dismiss,
- ... (28 more removed lines; see GitHub link above)
+     function mo() {
+       const UU = po();
+       if (null === UU) return null;
+       const oU = jU(),
+         yU = oU[Math.min(UU, oU.length - 1)];
+       return yU === Co() ? null : yU
```

#### 32. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1437-L1463` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L464-L465) · [Before (L1437-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1437-L1463)

```diff
-     function IL(rr, Lr, tr) {
-       const pr = rr.locatorEntries.find((rr => rr.locatorEntryId === tr));
-       if (!pr) return null;
-       const sr = pr.locatorEntryName;
-       if ("locatorDisarm" === Lr) return pr.locatorEntryArmed ? {
-         board: XL(rr, null),
-         notice: ML("locatorNoticeDisarmed", sr)
-       } : null;
-       if ("locatorArm" === Lr) return pr.locatorEntryOwned && !pr.locatorEntryArmed ? {
-         board: XL(rr, tr),
-         notice: ML("locatorNoticeArmed", sr)
-       } : null;
-       if (pr.locatorEntryOwned || rr.locatorCoins < pr.locatorEntryPrice) return null;
-       const Kr = XL({
-         ...rr,
-         locatorCoins: rr.locatorCoins - pr.locatorEntryPrice
- ... (11 more removed lines; see GitHub link above)
+     function Co() {
+       return (0, MU.r)(RU.e.get("clientEscMenuOptions").pixelScale, (0, MU.A)())
```

#### 33. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1466-L1476` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L468-L469) · [Before (L1466-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1466-L1476)

```diff
-     function XL(rr, Lr) {
-       return {
-         ...rr,
-         locatorEntries: rr.locatorEntries.map((rr => {
-           const tr = rr.locatorEntryId === Lr;
-           return rr.locatorEntryArmed === tr ? rr : {
-             ...rr,
-             locatorEntryArmed: tr
-           }
-         }))
-       }
+     function wo() {
+       return null !== Zo && null !== mo()
```

#### 34. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1479-L1510` → after: `L472-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L472-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L472-L475) · [Before (L1479-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1479-L1510)

```diff
-     function ML(rr, Lr) {
-       return {
-         locatorNoticeKey: rr,
-         locatorNoticeRefused: !1,
-         locatorNoticeName: Lr
-       }
-     }
-     const hL = "containmentLocatorView";
-     class mL extends LL {
-       constructor(rr, Lr, tr, pr) {
-         super(rr, Lr, tr, pr, "locator", IL), this.snapshot = this.buildSnapshot()
-       }
-       messageOpens(rr) {
-         return rr.locatorMessageOpens
-       }
-       messageNotice(rr) {
- ... (16 more removed lines; see GitHub link above)
+     function Ko() {
+       if (null === Zo) return !1;
+       const UU = mo();
+       return null !== UU && UU > Co()
```

#### 35. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1524-L1535` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L479) · [Before (L1524-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1524-L1535)

```diff
-       return (0, lr.jsx)(lr.Fragment, {
-         children: Array.from({
-           length: 5
-         }, ((rr, Lr) => (0, lr.jsx)("span", {
-           className: "LocatorFly",
-           children: (0, lr.jsx)("img", {
-             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
-             alt: "",
-             draggable: !1
-           })
-         }, Lr)))
-       })
+       Po()
```

#### 36. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1539-L1551` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L483-L485) · [Before (L1539-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1539-L1551)

```diff
-       let {
-         entry: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Nr.z)();
-       return Lr.locatorEntryArmed ? (0, lr.jsx)("span", {
-         className: "BoardBadge Armed",
-         children: tr(`${fr}:locatorArmedBadge`)
-       }) : Lr.locatorEntryOwned ? (0, lr.jsx)("span", {
-         className: "BoardBadge",
-         children: tr(`${fr}:locatorOwnedBadge`)
-       }) : null
+       return ho.add(UU), () => {
+         ho.delete(UU)
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1554-L1565` → after: `L488-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L488-L501) · [Before (L1554-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1554-L1565)

```diff
-     function UL(rr) {
-       let {
-         entry: Lr,
-         coins: tr,
-         inTile: pr = !1
-       } = rr;
-       return (0, lr.jsx)(Fr, {
-         itemName: ur,
-         amount: Lr.locatorEntryPrice,
-         QS: tr,
-         inTile: pr
-       })
+     function so(UU, oU, yU) {
+       var RU;
+       if (null !== Zo || no || (0, NU.i)()) return;
+       const DU = (0, xU.d)(UU, oU, yU);
+       null !== DU && ((0, NU.l)(DU.vendor), "" !== DU.renderer && (0, qU.r)(DU.vendor, DU.renderer)), To = `${UU}:${(null===DU||void 0===DU?void 0:DU.renderer)||(null===DU||void 0===DU?void 0:DU.vendor)||""}`, (null === (RU = XU()) || void 0 === RU ? void 0 : RU.gpu) !== To && (n … [truncated]
+         gpu: To
+       }), qo = null), ao(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var UU;
+           null === (UU = Zo) || void 0 === UU || UU.hidden()
+         } catch (oU) {
+           xo(), console.error("The quality steps stopped", oU)
+         }
+       }))
```

#### 38. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1568-L1582` → after: `L505-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L505-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L505-L518) · [Before (L1568-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1568-L1582)

```diff
-     function rt(rr) {
-       let {
-         view: Lr,
-         controller: tr,
-         entry: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Nr.z)(), Kr = pr.locatorEntryId, Cr = Lr.locators.locatorEntries.find((rr => rr.locatorEntryArmed && rr !== pr));
-       return (0, lr.jsxs)("div", {
-         className: "BoardActions",
-         children: [pr.locatorEntryArmed && (0, lr.jsx)(Br.I, {
-           disabled: Lr.pending,
-           onClick: () => {
-             tr.act("locatorDisarm", Kr)
+     function ao() {
+       var UU;
+       const oU = null !== (UU = XU()) && void 0 !== UU ? UU : {
+           gpu: To
+         },
+         yU = jU();
+       ro = BU();
+       const qU = Do();
+       Zo = new bU({
+           changed: Po,
+           TT: () => {
+             Jo({
+               heldN: void 0
+             })
```

#### 39. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1584-L1588` → after: `L520-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L520-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L520-L528) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1584-L1588)

```diff
-           children: sr(`${fr}:locatorDisarm`)
-         }), pr.locatorEntryOwned && !pr.locatorEntryArmed && (0, lr.jsx)(Br.d, {
-           disabled: Lr.pending,
-           onClick: () => {
-             tr.act("locatorArm", Kr)
+           AZ: UU => {
+             var oU;
+             const yU = jU()[UU],
+               qU = {
+                 heldN: yU,
+                 heldAt: Date.now(),
+                 heldTarget: BU()
+               };
+             (null === (oU = XU()) || void 0 === oU ? void 0 : oU.failedUpN) === yU && (qU.failedUpN = void 0), Jo(qU)
```

#### 40. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1590-L1599` → after: `L530-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L530-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L530-L562) · [Before (L1590-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1590-L1599)

```diff
-           children: sr(`${fr}:locatorArm`)
-         }), !pr.locatorEntryOwned && (0, lr.jsxs)("div", {
-           className: "LocatorBuy",
-           children: [(0, lr.jsx)(UL, {
-             entry: pr,
-             coins: Lr.locators.locatorCoins
-           }), (0, lr.jsx)(Br.j, {
-             disabled: Lr.locators.locatorCoins < pr.locatorEntryPrice || Lr.pending,
-             onClick: () => {
-               tr.act("locatorBuy", Kr)
+           upFailed: UU => {
+             Jo({
+               failedUpN: jU()[UU],
+               failedUpAt: Date.now()
+             })
+           },
+           noGain: UU => {
+             Jo({
+               noGain: null === UU ? void 0 : EU(UU)
+             })
+           }
+         }, {
+           lowest: ko(yU, ro, qU),
+           startStep: qU,
+           noGain: WU(oU.noGain),
+           upWait: Mo(oU, yU),
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1601-L1606` → after: `L564-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L564-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L564-L572) · [Before (L1601-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1601-L1606)

```diff
-             children: sr(`${fr}:locatorBuy`)
-           })]
-         }), Cr && !pr.locatorEntryArmed && (0, lr.jsx)("span", {
-           className: "BoardHint",
-           children: sr(`${fr}:locatorReplacesHint`, {
-             name: Cr.locatorEntryName
+             get probeShare() {
+               return dU()
+             },
+             log: UU.log,
+             windows: UU.windows
+           };
+           Object.defineProperty(window, "__qualitySteps", {
+             value: oU,
+             configurable: !0
```

#### 42. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1608-L1609` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L574) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1608-L1609)

```diff
-         })]
-       })
+         }(Zo), Po()
```

#### 43. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1612-L1621` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L577-L578) · [Before (L1612-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1612-L1621)

```diff
-     function Lt(rr) {
-       let {
-         entry: Lr
-       } = rr;
-       return "locatorUnseen" === Lr.locatorEntryStanding ? (0, lr.jsx)(Er, {
-         itemName: "Compass"
-       }) : (0, lr.jsx)(Yr, {
-         anomalyId: Lr.locatorEntryId,
-         caught: "locatorContained" === Lr.locatorEntryStanding
-       })
+     function Oo() {
+       null !== Zo && BU() !== ro && (qo = null, ao())
```

#### 44. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1625-L1663` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L582-L585) · [Before (L1625-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1625-L1663)

```diff
-       let {
-         view: Lr,
-         controller: tr,
-         entry: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Nr.z)(), Kr = QL[pr.locatorEntryDifficulty];
-       return (0, lr.jsxs)("section", {
-         className: "BoardDetail",
-         children: [(0, lr.jsxs)("div", {
-           className: Sr()("LocatorLabel", {
-             Armed: pr.locatorEntryArmed
-           }),
-           children: [(0, lr.jsx)(Tr, {
-             icon: (0, lr.jsx)(Lt, {
- ... (23 more removed lines; see GitHub link above)
+       nU.k.setItem(uU(), {
+         ...XU(),
+         ...UU,
+         gpu: To
```

#### 45. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1667-L1725` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L593-L594) · [Before (L1667-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1667-L1725)

```diff
-     function pt(rr) {
-       let {
-         controller: Lr
-       } = rr;
-       const tr = (0, Rr.g)(hL, Lr.getSnapshot()),
-         {
-           t: pr
-         } = (0, Nr.z)(),
-         sr = tr.locators;
-       if (null === sr) return null;
-       const Kr = sr.locatorEntries.find((rr => rr.locatorEntryId === tr.selectedId)),
-         Cr = tr.notice;
-       return (0, lr.jsxs)(Hr, {
-         open: tr.open,
-         onDismiss: Lr.dismiss,
-         title: pr(`${fr}:locatorTitle`),
- ... (43 more removed lines; see GitHub link above)
+     function Ho() {
+       Go++
```

#### 46. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1728-L1779` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L597-L599) · [Before (L1728-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1728-L1779)

```diff
-     function st(rr) {
-       let {
-         loadout: Lr,
-         codex: tr,
-         locator: pr
-       } = rr;
-       return (0, lr.jsxs)(lr.Fragment, {
-         children: [(0, lr.jsx)(dL, {
-           controller: Lr
-         }), (0, lr.jsx)(zr, {
-           controller: tr
-         }), (0, lr.jsx)(pt, {
-           controller: pr
-         })]
-       })
-     }
- ... (36 more removed lines; see GitHub link above)
+     function bo(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       Oo(), null !== Zo && (UU - Qo >= 1e3 && (Ao = Go - Yo > ZU.b.sceneChange.meshesPerSecond, Yo = Go, Qo = UU), vU.d.isHeld() || zU.e.isHeld() ? Zo.paused(UU) : Zo.frame(UU, oU, yU && !document.hidden && oo(), Ao || qU > 0 || (0, VU.j)()))
```

#### 47. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1787-L1841` → after: `L602-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L602-L610) · [Before (L1787-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1787-L1841)

```diff
-     function St(rr) {
-       const Lr = kt.get(rr);
-       if (void 0 === Lr) return null;
-       const tr = document.createElement("img");
-       return tr.src = Lr, tr.alt = "", tr.draggable = !1, tr.style.imageRendering = "pixelated", tr
-     }
-     const Rt = function() {
-       let rr, Lr = !1,
-         tr = null,
-         kr = null;
-       const Sr = [],
-         Rr = rr => {
-           for (const Lr of Sr) Lr !== rr && Lr.close();
-           (0, br.C)()
-         },
-         Nr = rr => {
- ... (39 more removed lines; see GitHub link above)
+     function xo() {
+       if (!no) {
+         no = !0, null !== Zo && (Zo = null, Jo({
+           noGain: void 0
+         }));
+         try {
+           Po()
+         } catch (UU) {
+           console.error("The quality steps' resize to the player's n failed", UU)
```

#### 48. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1872-L1874` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L615-L617) · [Before (L1872-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1872-L1874)

```diff
-     function sr(rr) {
-       var Lr = Kr(rr);
-       return tr(Lr)
+     function No() {
+       var UU;
+       null === (UU = Zo) || void 0 === UU || UU.resized(performance.now())
```

#### 49. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L1877-L1882` → after: `L627-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L627-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/238.js#L627-L649) · [Before (L1877-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/238.js#L1877-L1882)

```diff
-     function Kr(rr) {
-       if (!tr.o(pr, rr)) {
-         var Lr = new Error("Cannot find module '" + rr + "'");
-         throw Lr.code = "MODULE_NOT_FOUND", Lr
-       }
-       return pr[rr]
+     function DU(UU, oU, yU) {
+       if ("webgpu" === UU) return yU ? ((0, qU.seedGpuVendor)(yU), {
+         vendor: yU,
+         renderer: ""
+       }) : null;
+       try {
+         const yU = function(UU, oU) {
+           if ("transferControlToOffscreen" in oU) return "webgl" === UU ? oU.getContext("webgl2") : oU.getContext("webgl");
+           return oU.getContext("webgl2")
+         }(UU, oU);
+         "webgl" === UU && yU && (0, RU.x)(yU);
+         const DU = null === yU || void 0 === yU ? void 0 : yU.getExtension("WEBGL_debug_renderer_info");
+         if (yU && DU) {
+           const UU = String(yU.getParameter(DU.UNMASKED_VENDOR_WEBGL)),
+             oU = String(yU.getParameter(DU.UNMASKED_RENDERER_WEBGL));
+           return (0, qU.seedGpuVendor)(UU), (0, RU.A)(UU, oU), {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4-L182` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L4-L182)

```diff
-   35981: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr,
-       g: () => Cr,
-       k: () => Kr
-     });
-     var pr = tr(72);
-     const sr = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(rr) {
-         var Lr;
-         return null !== (Lr = this.inFlight.get(rr)) && void 0 !== Lr ? Lr : 0
-       }
-       setInFlight(rr, Lr) {
- ... (163 more removed lines; see GitHub link above)
+   36456: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L184` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L6-L29) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L184)

```diff
-       default: () => eC
+       MAX_BLOCK_ID: () => qU,
+       armourReductionOf: () => IU,
+       clipSizeOf: () => LU,
+       creativeAltNames: () => Vo,
+       creativeCategoryOf: () => iU,
+       creativeItemCategories: () => kU,
+       creativeItemCategoryIcons: () => MU,
+       creativeItemIds: () => cU,
+       descriptionOf: () => vU,
+       displayNameOf: () => zU,
+       dropsNothing: () => SU,
+       enchantmentPerksOf: () => EU,
+       gunTypeOf: () => jU,
+       harvestsNullLevelOf: () => dU,
+       isDevOnlyItem: () => yo,
+       itemIsDisabled: () => Ro,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L186-L471` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L31-L51) · [Before (L186-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L186-L471)

```diff
-     const pr = "ore sell",
-       sr = "lumber ",
-       Kr = "farm ",
-       Cr = ["market", "demolition", "mining", "woodcutting", "farming"],
-       br = "tutorial ";
-     var kr = tr(72),
-       Sr = tr(33),
-       Rr = tr(40872),
-       Nr = tr(40998),
-       yr = tr(3677),
-       qr = tr(3672),
-       Br = tr(41949),
-       ar = tr(4648);
-     const er = "greenvilleBackpackView";
-     class Zr {
-       constructor(rr, Lr) {
- ... (270 more removed lines; see GitHub link above)
+     const qU = 8629,
+       RU = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       DU = "S-$SW$$R&$bK2$)$'$)$4$)$X*$I6$-$%$%$PH1$EI1$%%%$]5$b7$aL4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$^C1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$cZ3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       VU = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       kU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       MU = {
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

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L474-L522` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L54-L55) · [Before (L474-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L474-L522)

```diff
-       let {
-         unload: Lr,
-         from: tr
-       } = rr;
-       const pr = (0, gr.d)(),
-         [sr, Kr] = (0, kr.useState)([]),
-         [Cr, br] = (0, kr.useState)([]),
-         Sr = (0, kr.useRef)(null),
-         Rr = (0, kr.useRef)(null === Lr || void 0 === Lr ? void 0 : Lr.token);
-       (0, kr.useLayoutEffect)((() => {
-         if (null !== Lr && Lr.token !== Rr.current && (Rr.current = Lr.token, !pr && !(0, ar.e)())) {
-           const rr = function(rr, Lr) {
-             const tr = Math.max(1, Math.min(4, Math.floor(14 / rr.items.length))),
-               pr = [];
-             for (const [Kr, Cr] of rr.items) {
-               const rr = Math.min(Cr, tr);
- ... (33 more removed lines; see GitHub link above)
+       let oU = null;
+       return yU => {
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L524-L571` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L57-L58) · [Before (L524-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L524-L571)

```diff
-         null === (rr = Sr.current) || void 0 === rr || rr.cancel()
-       }), []);
-       const Nr = (0, kr.useCallback)(((rr, Lr) => {
-           var tr;
-           null !== Lr && void 0 !== Lr && Lr.slot && (null === (tr = Sr.current) || void 0 === tr || tr.cancel(), Sr.current = Lr.element.animate(or, {
-             duration: 200,
-             easing: "ease-out"
-           }));
-           if (null !== Lr && null !== rr.gain) {
-             const tr = Lr.element.getBoundingClientRect(),
-               pr = {
-                 id: rr.id,
-                 item: rr.item,
-                 count: rr.gain,
-                 at: {
-                   x: tr.left + tr.width / 2,
- ... (32 more removed lines; see GitHub link above)
+         return oU ??= (0, nU.v)(UU, 10201), null !== (qU = oU[yU]) && void 0 !== qU ? qU : 0
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L575-L847` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L62-L68) · [Before (L575-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L575-L847)

```diff
-       let {
-         x: pr,
-         y: sr
-       } = rr;
-       return `translate(${pr}px, ${sr}px) scale(${Lr}) rotate(${tr}deg)`
-     }
- 
-     function Xr(rr) {
-       let {
-         flight: Lr,
-         onLanded: tr
-       } = rr;
-       const pr = (0, kr.useRef)(null);
-       return (0, kr.useEffect)((() => {
-         const {
-           from: rr,
- ... (257 more removed lines; see GitHub link above)
+       const qU = hU(UU);
+       let RU = null,
+         DU = [];
+       return UU => {
+         const VU = qU(UU);
+         if (0 !== VU) return null === RU && (RU = oU.split(nU.p), DU = new Array(RU.length)), DU[VU - 1] ??= yU(RU[VU - 1])
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L851-L890` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L72) · [Before (L851-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L851-L890)

```diff
-       let {
-         drop: Lr,
-         onLanded: tr
-       } = rr;
-       const pr = (0, kr.useRef)(null);
-       return (0, kr.useLayoutEffect)((() => {
-         const {
-           driftEm: rr,
-           spinDeg: sr
-         } = Lr, Kr = pr.current.animate([{
-           transform: `translate(${rr}em, -3.2em) rotate(${sr}deg) scale(1.2)`,
-           opacity: 0
-         }, {
-           transform: `translate(${.7*rr}em, -2.4em) rotate(${.7*sr}deg) scale(1.1)`,
-           opacity: 1,
-           offset: .25
- ... (24 more removed lines; see GitHub link above)
+       return UU
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L921-L929` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L76) · [Before (L921-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L921-L929)

```diff
-       var Lr;
-       let {
-         sounds: tr
-       } = rr;
-       const pr = null === (Lr = (0, rL.g)("currencyAmounts")) || void 0 === Lr ? void 0 : Lr[tL];
-       return !pr || pr.hidden ? null : (0, fr.jsx)(SL, {
-         gold: pr.amount,
-         sounds: tr
-       })
+       return UU === nU.g ? null : (0, nU.y)(UU)
```

#### 9. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L932-L1020` → after: `L84-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L84-L108) · [Before (L932-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L932-L1020)

```diff
-     function SL(rr) {
-       let {
-         gold: Lr,
-         sounds: tr
-       } = rr;
-       const pr = (0, gr.d)(),
-         [sr, Kr] = (0, kr.useState)([]),
-         Cr = (0, kr.useRef)(null),
-         br = (0, kr.useRef)(null),
-         Sr = (0, kr.useRef)(null),
-         Rr = (0, kr.useRef)(null),
-         Nr = (0, kr.useRef)(Lr);
-       (0, kr.useLayoutEffect)((() => {
-         const rr = Lr - Nr.current;
-         if (Nr.current = Lr, !(rr <= 0) && (tr.onGain(), !pr && !(0, ar.e)())) {
-           const Lr = function(rr) {
- ... (73 more removed lines; see GitHub link above)
+     function lU(UU, oU, yU) {
+       eU !== (0, ZU.i)() && (eU = (0, ZU.i)(), KU.clear(), FU.clear());
+       let qU = UU.get(oU);
+       return void 0 === qU && (qU = yU(), void 0 !== qU && UU.set(oU, qU)), qU
+     }
+     const sU = PU("_$XP+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       rU = PU("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       aU = PU(".__+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       OU = PU("&WQ+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       JU = PU(">__+#%#)$)%9$", "none|sniper", pU),
+       GU = PU("*__+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", pU),
+       YU = hU("]%SX+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       QU = hU("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       AU = PU("$KQ+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (UU => "" === UU ? null : Number(UU))),
+       HU = PU("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       bU = PU(",XP+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1024-L1166` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L112-L113) · [Before (L1024-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1024-L1166)

```diff
-       let {
-         coin: Lr,
-         target: tr,
-         onLanded: pr
-       } = rr;
-       const sr = (0, kr.useRef)(null),
-         [Kr] = (0, kr.useState)((() => LL.c.getLanding(tL))),
-         [Cr, br] = (0, kr.useState)(null !== Kr);
-       return (0, kr.useEffect)((() => {
-         const rr = (null !== Kr && void 0 !== Kr ? Kr : tr.current).getBoundingClientRect(),
-           {
-             burst: Cr
-           } = Lr,
-           kr = window.innerWidth / 2,
-           Sr = window.innerHeight / 2,
-           Rr = rr.left + rr.width / 2,
- ... (127 more removed lines; see GitHub link above)
+       const oU = wU(UU);
+       return null !== oU ? oU : lU(FU, UU, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1168-L1254` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L115-L116) · [Before (L1168-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1168-L1254)

```diff
-         const tr = null !== (Lr = this.picks.getLastSent()) && void 0 !== Lr ? Lr : this.confirmed;
-         this.picks.dropWaiting() && rr === tr || this.picks.push(rr)
-       }
-       takeAnswer() {
-         this.picks.takeAnswer()
-       }
-       clear() {
-         this.picks.clear()
-       }
-     }
-     class qL {
-       constructor(rr, Lr, tr) {
-         this.closed = rr, this.qN = Lr, this.menu = tr, this.view = void 0, this.dismiss = () => {
-           this.closePanel() && this.menu.dismiss()
-         }, this.onMenuClosed = () => {
-           this.closePanel()
- ... (71 more removed lines; see GitHub link above)
+         return null !== (oU = (0, nU.B)(zU(UU))) && void 0 !== oU ? oU : void 0
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1264-L1272` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L120) · [Before (L1264-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1264-L1272)

```diff
-       var Lr;
-       let {
-         item: tr,
-         className: pr
-       } = rr;
-       return (0, fr.jsx)(jL.c, {
-         className: pr,
-         text: null !== (Lr = (0, wL.displayNameOf)((0, xL.c)(tr))) && void 0 !== Lr ? Lr : tr
-       })
+       return sU(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1276-L1282` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L124) · [Before (L1276-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1276-L1282)

```diff
-       let {
-         item: Lr
-       } = rr;
-       return (0, fr.jsx)(jr.b, {
-         itemName: Lr,
-         amount: 0
-       })
+       return rU(UU)
```

#### 14. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1286-L1328` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L128) · [Before (L1286-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1286-L1328)

```diff
-       let {
-         open: Lr,
-         onDismiss: tr,
-         title: pr,
-         className: sr,
-         headerExtra: Kr,
-         tabs: Cr,
-         status: br,
-         children: kr
-       } = rr;
-       const Sr = `${sr}Title`;
-       return (0, fr.jsx)(gL.d, {
-         show: Lr,
-         close: tr,
-         togglePointerLock: !1,
-         ignorePressesAsShown: !0,
- ... (27 more removed lines; see GitHub link above)
+       return aU(UU)
```

#### 15. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1332-L1356` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L132) · [Before (L1332-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1332-L1356)

```diff
-       let {
-         tabs: Lr,
-         selected: tr,
-         onSelect: pr
-       } = rr;
-       return (0, fr.jsx)("nav", {
-         className: "GreenvilleBoardTabs",
-         "data-pad-tabs": "1",
-         children: Lr.map((rr => {
-           const Lr = rr.id === tr;
-           return (0, fr.jsxs)("button", {
-             type: "button",
-             className: wr()("GreenvilleBoardTab", {
-               Selected: Lr
-             }),
-             "aria-pressed": Lr,
- ... (9 more removed lines; see GitHub link above)
+       return OU(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1360-L1375` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L136) · [Before (L1360-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1360-L1375)

```diff
-       let {
-         className: Lr,
-         roomy: tr = !1,
-         children: pr
-       } = rr;
-       return (0, fr.jsx)("div", {
-         className: wr()("GreenvilleBoardTiles", Lr, {
-           Roomy: tr
-         }),
-         style: tr ? {
-           "--tile-columns": (sr = kr.Children.count(pr), sr <= 3 ? sr : Math.min(4, Math.ceil(sr / 2)))
-         } : void 0,
-         "data-pad-select-on-focus": !0,
-         children: pr
-       });
-       var sr
+       return JU(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1379-L1404` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L140) · [Before (L1379-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1379-L1404)

```diff
-       let {
-         icon: Lr,
-         name: tr,
-         selected: pr,
-         locked: sr = !1,
-         className: Kr,
-         onSelect: Cr,
-         children: br
-       } = rr;
-       return (0, fr.jsxs)("button", {
-         type: "button",
-         className: wr()("GreenvilleBoardTile", Kr, {
-           Selected: pr,
-           Locked: sr
-         }),
-         "aria-pressed": pr,
- ... (10 more removed lines; see GitHub link above)
+       return GU(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1408-L1434` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L144) · [Before (L1408-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1408-L1434)

```diff
-       let {
-         icon: Lr,
-         name: tr,
-         badges: pr,
-         children: sr
-       } = rr;
-       return (0, fr.jsxs)("section", {
-         className: "GreenvilleBoardDetail",
-         children: [(0, fr.jsxs)("header", {
-           className: "GreenvilleBoardDetailHeader",
-           children: [(0, fr.jsx)("span", {
-             className: "GreenvilleBoardDetailHero",
-             children: (0, fr.jsx)("span", {
-               className: "GreenvilleBoardDetailIcon",
-               children: Lr
-             })
- ... (11 more removed lines; see GitHub link above)
+       return 0 !== QU(UU)
```

#### 19. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1438-L1461` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L148) · [Before (L1438-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1438-L1461)

```diff
-       let {
-         level: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, nr.z)();
-       return (0, fr.jsxs)("span", {
-         className: "GreenvilleBoardBadge Muted",
-         children: [(0, fr.jsx)(ZL.d, {
-           name: "lock"
-         }), tr("greenvilleGame:boardLevelBadge", {
-           level: Lr
-         })]
-       })
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       return AU(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1465-L1475` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L152) · [Before (L1465-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1465-L1475)

```diff
-       let {
-         line: Lr,
-         picked: tr,
-         level: pr
-       } = rr;
-       const sr = Lr[3];
-       return (0, fr.jsxs)(fr.Fragment, {
-         children: [tr && (0, fr.jsx)(iL, {}), sr > pr && (0, fr.jsx)(FL, {
-           level: sr
-         })]
-       })
+       return 0 !== YU(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1479-L1520` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L156-L159) · [Before (L1479-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1479-L1520)

```diff
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, nr.z)(), sr = Lr.selected, Kr = Lr.explosives[sr], [Cr, br, kr, Sr, Rr] = Kr, Nr = sr === Lr.picked, yr = Sr > Lr.level;
-       return (0, fr.jsxs)(YL, {
-         icon: (0, fr.jsx)(lL, {
-           item: Cr
-         }),
-         name: pr(`greenvilleGame:${br}`),
-         badges: yr && (0, fr.jsx)(FL, {
-           level: Sr
-         }),
-         children: [(0, fr.jsx)("p", {
- ... (26 more removed lines; see GitHub link above)
+       const oU = HU(UU);
+       if (void 0 === oU || oU.startsWith(nU.l)) return null === oU || void 0 === oU ? void 0 : oU.slice(nU.l.length);
+       const yU = (0, ZU.g)(UU);
+       return void 0 === yU ? void 0 : `${yU}${nU.p}${oU}`
```

#### 22. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1524-L1639` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L163-L164) · [Before (L1524-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1524-L1639)

```diff
-       let {
-         controller: Lr
-       } = rr;
-       const tr = (0, cr.g)(BL, Lr.getView()),
-         {
-           t: pr
-         } = (0, nr.z)();
-       return 0 === tr.explosives.length ? null : (0, fr.jsxs)(fL, {
-         open: tr.open,
-         onDismiss: Lr.dismiss,
-         title: pr("greenvilleGame:demolitionDepotTitle"),
-         className: "GreenvilleDepotBoard",
-         headerExtra: (0, fr.jsx)("span", {
-           className: "GreenvilleBoardLevel",
-           children: pr("greenvilleGame:demolitionDepotLevel", {
-             level: tr.level
- ... (100 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = bU(UU)) && void 0 !== oU ? oU : TU
```

#### 23. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1643-L1852` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L169-L174) · [Before (L1643-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1643-L1852)

```diff
-       const {
-         t: rr
-       } = (0, nr.z)();
-       return (0, fr.jsx)("span", {
-         className: "GreenvilleBoardBadge",
-         children: rr("greenvilleGame:dealershipGarageOut")
-       })
-     }
- 
-     function OL(rr) {
-       let {
-         car: Lr,
-         out: tr,
-         awaiting: pr,
-         controller: sr
-       } = rr;
- ... (194 more removed lines; see GitHub link above)
+       if (null === WU) {
+         const UU = [],
+           oU = new nU.q(RU);
+         let yU = 0;
+         for (; !oU.done;) yU += (0, nU.H)(oU.next()), UU.push(yU);
+         WU = Object.freeze(UU)
```

#### 24. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L1854-L2004` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L176) · [Before (L1854-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L1854-L2004)

```diff
-       WN(rr) {
-         if ("open" === rr[0]) {
-           const tr = rr[5],
-             pr = tr ? this.commands.takeAnswer() : null,
-             sr = !this.getView().open;
-           if (tr && sr) return;
-           if (sr) this.onReopened(rr);
-           else if (null !== pr) {
-             var Lr;
-             this.line = null !== (Lr = function(rr, Lr, tr) {
-               if ("deliver" === rr.action) {
-                 const [, pr] = Lr[1][rr.slot];
-                 return tr[1][rr.slot][5] ? null : {
-                   kind: "delivered",
-                   titleKey: pr
-                 }
- ... (135 more removed lines; see GitHub link above)
+       return WU
```

#### 25. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2008-L2036` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L180) · [Before (L2008-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2008-L2036)

```diff
-       let {
-         children: Lr
-       } = rr;
-       const tr = (0, kr.useRef)(null);
-       (0, LL.g)(tL, tr);
-       const pr = (0, LL.k)(tL, sL());
-       return (0, fr.jsxs)("div", {
-         className: "GreenvilleBoardWallet",
-         children: [Lr, (0, fr.jsx)(zL, {
-           amount: pr,
-           iconRef: tr
-         })]
-       })
-     }
- 
-     function Lt(rr, Lr, tr) {
- ... (13 more removed lines; see GitHub link above)
+       return xU(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2046-L2095` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L184-L185) · [Before (L2046-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2046-L2095)

```diff
-       return rr.xR ? rr.ready ? "Ready" : rr.slot === Lr ? "Tracking" : "Accepted" : "New"
-     }
- 
-     function st(rr) {
-       let {
-         state: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, nr.z)();
-       return (0, fr.jsx)("span", {
-         className: wr()("GreenvilleBoardBadge GreenvilleLumberState", Lr, {
-           Muted: "Accepted" === Lr
-         }),
-         children: tr(`greenvilleGame:${tt[Lr]}`)
-       })
- ... (34 more removed lines; see GitHub link above)
+       var yU;
+       return 0 !== ((null !== (yU = NU(UU)) && void 0 !== yU ? yU : 0) & oU)
```

#### 27. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2099-L2117` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L189) · [Before (L2099-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2099-L2117)

```diff
-       let {
-         order: Lr,
-         inTile: tr = !1
-       } = rr;
-       const {
-         t: pr
-       } = (0, nr.z)();
-       return (0, fr.jsxs)("span", {
-         className: "GreenvilleLumberReward",
-         children: [(0, fr.jsx)(zL, {
-           amount: Lr.gold,
-           inTile: tr
-         }), (0, fr.jsx)("span", {
-           className: "GreenvilleLumberExp",
-           children: pr("greenvilleGame:boardExpGain", {
-             exp: Lr.exp
- ... (3 more removed lines; see GitHub link above)
+       return fU(UU, nU.e.OnlyInSearch)
```

#### 28. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2121-L2160` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L193) · [Before (L2121-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2121-L2160)

```diff
-       let {
-         view: Lr,
-         order: tr,
-         controller: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, nr.z)(), {
-         slot: Kr,
-         items: Cr,
-         xR: br,
-         ready: kr
-       } = tr, Sr = Lt(Kr, br, pr.accept), Rr = Cr.reduce(((rr, Lr) => {
-         let [, tr, pr] = Lr;
-         return rr + Math.max(0, tr - pr)
-       }), 0);
- ... (24 more removed lines; see GitHub link above)
+       return fU(UU, nU.e.OnlyInCategory)
```

#### 29. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2164-L2201` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L197) · [Before (L2164-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2164-L2201)

```diff
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, nr.z)(), sr = Lr.orders[Lr.selectedSlot], Kr = pt(sr, Lr.tracked), Cr = sr.xR && sr.slot === Lr.tracked;
-       return (0, fr.jsxs)(YL, {
-         icon: (0, fr.jsx)(lL, {
-           item: sr.items[0][0]
-         }),
-         name: pr(`greenvilleGame:${sr.titleKey}`),
-         badges: (0, fr.jsxs)(fr.Fragment, {
-           children: [(0, fr.jsx)(st, {
-             state: Kr
-           }), Cr && "Ready" === Kr && (0, fr.jsx)(st, {
- ... (22 more removed lines; see GitHub link above)
+       return fU(UU, nU.e.DevOnly)
```

#### 30. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2205-L2242` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L201) · [Before (L2205-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2205-L2242)

```diff
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, nr.z)();
-       return (0, fr.jsxs)(fr.Fragment, {
-         children: [(0, fr.jsx)(HL, {
-           className: "GreenvilleLumberTickets",
-           roomy: !0,
-           children: Lr.orders.map((rr => {
-             const sr = pt(rr, Lr.tracked);
-             return (0, fr.jsxs)(EL, {
-               icon: (0, fr.jsx)(lL, {
-                 item: rr.items[0][0]
- ... (22 more removed lines; see GitHub link above)
+       return !fU(UU, nU.e.HiddenByDefault) && void 0
```

#### 31. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2245-L2254` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L204-L207) · [Before (L2245-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2245-L2254)

```diff
-     function Rt(rr) {
-       let {
-         item: Lr
-       } = rr;
-       return (0, fr.jsx)("span", {
-         className: "GreenvilleLumberLogEnd",
-         children: (0, fr.jsx)(lL, {
-           item: Lr
-         })
-       })
+     function Ro(UU, oU, yU, qU) {
+       var RU;
+       const DU = null !== (RU = NU(UU)) && void 0 !== RU ? RU : 0;
+       return 0 !== (DU & nU.e.DisabledInPublicLobbies) && oU || 0 !== (DU & nU.e.DisabledInProduction) && !0 || !yU || !qU && 0 !== (DU & nU.e.DevOnly)
```

#### 32. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2257-L2264` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L211-L215) · [Before (L2257-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2257-L2264)

```diff
-     function Nt(rr) {
-       let {
-         view: Lr,
-         controller: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, nr.z)(), [sr, Kr, Cr] = Lr.sellLines[Lr.selectedWood], br = function(rr, Lr) {
+     function Vo() {
+       if (null === Do) {
+         const UU = VU.split(nU.p),
+           oU = new Map,
+           yU = new nU.q(DU);
```

#### 33. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2267-L2800` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L218-L221) · [Before (L2267-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2267-L2800)

```diff
-         for (const sr of rr.orders)
-           if (sr.xR)
-             for (const [rr, Kr, Cr] of sr.items) rr === Lr && (tr += Kr, pr = Cr);
-         return Math.min(tr, pr)
-       }(Lr, sr), kr = Lr.sellLines.some((rr => {
-         let [, Lr] = rr;
-         return Lr > 0
-       }));
-       return (0, fr.jsxs)(YL, {
-         icon: (0, fr.jsx)(Rt, {
-           item: sr
-         }),
-         name: (0, fr.jsx)(cL, {
-           item: sr
-         }),
-         badges: Kr > 0 && (0, fr.jsx)("span", {
- ... (518 more removed lines; see GitHub link above)
+         for (; !yU.done;) {
+           qU += (0, nU.H)(yU.next());
+           const DU = yU.next();
+           oU.set(qU, Object.freeze(UU.slice(RU, RU + DU))), RU += DU
```

#### 34. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2802-L7127` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/239.js#L223) · [Before (L2802-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/239.js#L2802-L7127)

```diff
-       }(rr, Lr.slot) : "track" === Lr.action ? {
-         ...rr,
-         tracked: Lr.slot
-       } : nt(function(rr, Lr) {
-         const {
-           needs: tr
-         } = rr.orders[Lr], pr = rr => {
-           const [Lr, pr, sr, Kr, Cr] = rr, br = it(tr, rr);
-           return br ? [Lr, pr, sr - br[2], Kr - br[2], Cr] : rr
-         };
-         return {
-           ...rr,
-           sellLines: rr.sellLines.map(pr),
-           goldenLines: Ft(rr.goldenLines.map(pr)),
-           delivering: [...rr.delivering, Lr]
-         }
- ... (4310 more removed lines; see GitHub link above)
+         Do = oU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L2)

```diff
- export const ids = [240, 262];
+ export const ids = [240];
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4-L35` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L4-L28) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L4-L35)

```diff
-   38123: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       capturePreviewPicture: () => Ir,
-       holdPreviewsLow: () => Cr.g,
-       openLiveFigure: () => dr,
-       pageRenderBackend: () => Tr.z,
-       rasterNametag: () => mr
-     });
-     var pr = tr(1378),
-       sr = tr(3846),
-       Kr = tr(36010),
-       Cr = tr(38125),
-       br = tr(38127),
-       kr = tr(35995),
-       Sr = tr(38132),
-       Rr = tr(38232),
- ... (16 more removed lines; see GitHub link above)
+   42385: (UU, oU, yU) => {
+     var qU = {
+       "./breach-zero-uncaught.webp": 42388,
+       "./breach-zero.webp": 42395,
+       "./brood-father-uncaught.webp": 42403,
+       "./brood-father.webp": 42411,
+       "./carousel-uncaught.webp": 42419,
+       "./carousel.webp": 42426,
+       "./deadlock-uncaught.webp": 42433,
+       "./deadlock.webp": 42437,
+       "./doom-warlord-uncaught.webp": 42444,
+       "./doom-warlord.webp": 42449,
+       "./frost-revenant-uncaught.webp": 42451,
+       "./frost-revenant.webp": 42454,
+       "./hollow-choir-uncaught.webp": 42459,
+       "./hollow-choir.webp": 42467,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L37-L38` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L30-L32) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L37-L38)

```diff
-     function lr() {
-       return !xr && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, er.isWebKit)()
+     function RU(UU) {
+       var oU = DU(UU);
+       return yU(oU)
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L42-L47` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L36-L40) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L42-L47)

```diff
-       var Lr;
-       xr || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), xr = !0, null === (Lr = wr) || void 0 === Lr || Lr.then((rr => {
-         rr.terminate()
-       }), (() => {})), wr = null;
-       for (const tr of gr.values()) tr("failed");
-       gr.clear()
+       if (!yU.o(qU, UU)) {
+         var oU = new Error("Cannot find module '" + UU + "'");
+         throw oU.code = "MODULE_NOT_FOUND", oU
+       }
+       return qU[UU]
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L50-L70` → after: `L54-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L54-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L54-L68) · [Before (L50-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L50-L70)

```diff
-     function ur() {
-       return wr ??= (async () => {
-         const rr = await async function() {
-           return await Br.ready(), Br.start()
-         }(), Lr = new Promise(((Lr, tr) => {
-           rr.onmessage = tr => {
-             var pr;
-             let {
-               data: sr
-             } = tr;
-             "started" !== sr.type ? "failed" !== sr.type ? (null === (pr = gr.get(sr.id)) || void 0 === pr || pr(sr.url), gr.delete(sr.id)) : fr(`failed a picture (${sr.message})`) : Lr(rr)
-           }, rr.onerror = rr => {
-             rr.preventDefault();
-             const Lr = rr.message || "its script did not load or run";
-             fr(`stopped (${Lr})`), tr(new Error(Lr))
-           }
- ... (5 more removed lines; see GitHub link above)
+     function VU(UU) {
+       let {
+         owned: oU,
+         total: yU
+       } = UU;
+       return yU <= 1 ? null : (0, DU.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: yU
+         }, ((UU, yU) => (0, DU.jsx)("span", {
+           className: RU()("TierPip", {
+             Filled: yU < oU
+           })
+         }, yU)))
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L72-L78` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L70-L94) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L72-L78)

```diff
-     const Hr = 480,
-       Er = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
+   },
+   42378: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => hy
+     });
+     var qU = yU(68);
+     var RU = yU(21),
+       DU = yU(2318),
+       VU = yU(28),
+       kU = yU(3796),
+       MU = yU(1350),
+       ZU = yU.n(MU),
+       nU = yU(1793),
+       TU = yU(1440),
+       hU = yU(5897),
+       PU = yU(1817),
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L81-L84` → after: `L97-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L97-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L97-L149) · [Before (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L81-L84)

```diff
-       try {
-         performance.measure(rr, {
-           start: Lr,
-           end: performance.now()
+       const yU = oU ? UU : `${UU}-uncaught`,
+         qU = (0, FU.e)(lU, yU);
+       return void 0 !== qU || sU.has(yU) || (sU.add(yU), console.warn(`Containment Breach has no mugshot ${yU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), qU
+     }
+     var aU = yU(1548);
+     const OU = "containmentBreach",
+       JU = "Gold Coin";
+ 
+     function GU(UU) {
+       let {
+         open: oU,
+         onDismiss: yU,
+         title: qU,
+         className: RU,
+         decor: DU,
+         headerExtra: VU,
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L86` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L151) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L86)

```diff
-       } catch {}
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L90-L95` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L155-L161) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L90-L95)

```diff
-       const Lr = Math.min(rr.width, Math.round(rr.height * Nr.h));
-       return {
-         canvas: rr,
-         x: Math.round((rr.width - Lr) / 2),
-         width: Lr
-       }
+       let {
+         itemName: oU
+       } = UU;
+       return (0, aU.jsx)(mU.d, {
+         itemName: oU,
+         amount: 0
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L98-L195` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L164-L180) · [Before (L98-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L98-L195)

```diff
-     function ir(rr, Lr, tr, pr) {
-       return new Promise((sr => {
-         let Kr = !1;
-         const br = pr => {
-           (0, Cr.d)((() => {
-             if (!Lr() || !rr.isConnected) return void sr();
-             const Cr = Fr(rr),
-               kr = nr(Cr);
-             if (null === kr) return void sr();
-             const Sr = tr.wanted(kr.height);
-             if ("take" !== Sr) return "eN" === Sr && tr.eN(), void sr();
-             const Rr = (0, qr.q)(),
-               Nr = () => {
-                 pr > 1 && Lr() ? br(pr - 1) : sr()
-               },
-               yr = rr => {
- ... (82 more removed lines; see GitHub link above)
+     function QU(UU) {
+       let {
+         anomalyId: oU,
+         caught: yU
+       } = UU;
+       const RU = (0, qU.useRef)(null);
+       return (0, PU.b)(RU, !yU), (0, aU.jsx)("span", {
+         ref: RU,
+         className: ZU()("BoardMugshot", {
+           Uncaught: !yU
+         }),
+         children: (0, aU.jsx)("img", {
+           src: rU(oU, yU),
+           alt: "",
+           draggable: !1
+         })
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L200-L201` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L185-L188) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L200-L201)

```diff
-         canvas: Lr,
-         width: tr
+         itemName: oU,
+         amount: yU,
+         AZ: qU,
+         inTile: RU = !1
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L203-L208` → after: `L190-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L190-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L190-L211) · [Before (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L203-L208)

```diff
-       if (0 === tr || 0 === Lr.height) return null;
-       const pr = Math.min(1, Hr / Lr.height);
-       return {
-         width: Math.max(1, Math.round(tr * pr)),
-         height: Math.max(1, Math.round(Lr.height * pr))
-       }
+       return (0, aU.jsx)(CU.h, {
+         delayShow: 200,
+         hoverOnly: RU,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, aU.jsx)(bU, {
+           itemName: oU,
+           amount: yU,
+           AZ: qU
+         }),
+         children: (0, aU.jsxs)("span", {
+           className: ZU()("BoardChip", {
+             Short: void 0 !== qU && qU < yU
+           }),
+           children: [(0, aU.jsx)("span", {
+             className: "BoardChipIcon",
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L212-L213` → after: `L216-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L216-L221) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L212-L213)

```diff
-       const Lr = nr(rr);
-       if (null === Lr) return null;
+       var oU;
+       let {
+         itemName: yU,
+         amount: qU,
+         AZ: RU
+       } = UU;
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L215-L303` → after: `L223-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L223-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L223-L230) · [Before (L215-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L215-L303)

```diff
-         canvas: tr,
-         x: pr,
-         width: sr
-       } = rr, Kr = document.createElement("canvas");
-       Kr.width = Lr.width, Kr.height = Lr.height;
-       const Cr = Kr.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Cr ? (Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), function(rr) {
-         for (let Lr = 3; Lr < rr.length; Lr += 4)
-           if (0 !== rr[Lr]) return !0;
-         return !1
-       }(Cr.getImageData(0, 0, Kr.width, Kr.height).data) ? Kr.toDataURL("image/webp", .85) : null) : null
-     }
-     var Tr = tr(38271);
-     const Jr = 16,
- ... (73 more removed lines; see GitHub link above)
+         t: DU
+       } = (0, TU.J)(), VU = (0, KU.g)("itemInfo", (UU => UU[yU])), {
+         lore: kU,
+         droppedBy: MU
+       } = function(UU) {
+         if ("string" !== typeof UU) return {
+           lore: UU,
+           droppedBy: null
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L305-L385` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L232-L238) · [Before (L305-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L305-L385)

```diff
-       return Nr.ready.then((() => {
-         if (qr) return !1;
-         for (const Cr of pr.t) {
-           var rr;
-           Nr.setCosmetic(Cr, null !== (rr = Lr.cosmetics[Cr]) && void 0 !== rr ? rr : (0, sr.b)(Cr))
-         }
-         const tr = Promise.all(pr.t.map((rr => Nr.untilDrawn(rr)))).then((() => !0)),
-           Kr = new Promise((rr => {
-             setTimeout((() => {
-               (0, Cr.d)((() => {
-                 rr(!1)
-               }))
-             }), or)
-           }));
-         return Promise.race([tr, Kr])
-       })).then((async rr => {
- ... (65 more removed lines; see GitHub link above)
+         const oU = HU.exec(UU);
+         return null === oU ? {
+           lore: UU,
+           droppedBy: null
+         } : {
+           lore: "" === oU[1] ? void 0 : oU[1],
+           droppedBy: oU[2]
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L387` → after: `L240-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L240-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L240-L288) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L387)

```diff
-       }
+       }(null === VU || void 0 === VU ? void 0 : VU.description);
+       return (0, aU.jsxs)("div", {
+         className: "BoardChipTooltip",
+         children: [(0, aU.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, aU.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, aU.jsx)(YU, {
+               itemName: yU
+             })
+           }), (0, aU.jsx)(wU.c, {
+             text: null !== (oU = null === VU || void 0 === VU ? void 0 : VU.displayName) && void 0 !== oU ? oU : yU,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== kU || null !== MU) && (0, aU.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L390-L400` → after: `L291-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L291-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L291-L317) · [Before (L390-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L390-L400)

```diff
-     function Ir(rr, Lr) {
-       return new Promise((tr => {
-         const pr = sr => {
-           (0, Cr.d)((() => {
-             if (!Lr()) return void tr(null);
-             const Kr = rr.isConnected ? Dr(Fr(rr)) : null;
-             null !== Kr || sr <= 1 || !rr.isConnected ? tr(Kr) : pr(sr - 1)
-           }))
-         };
-         pr(Pr)
-       }))
+     function xU(UU) {
+       let {
+         icon: oU,
+         name: yU,
+         selected: qU,
+         locked: RU,
+         className: DU,
+         buttonRef: VU,
+         onSelect: kU,
+         children: MU
+       } = UU;
+       return (0, aU.jsxs)("button", {
+         ref: VU,
+         type: "button",
+         className: ZU()("BoardTile", DU, {
+           Selected: qU,
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L404` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L320) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L404)

```diff
-     function Mr(rr, Lr) {
+     function NU(UU) {
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L406-L408` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L322-L324) · [Before (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L406-L408)

```diff
-         canvas: tr,
-         x: pr,
-         width: sr
+         icon: oU,
+         name: yU,
+         children: qU
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L410-L421` → after: `L326-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L326-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L326-L340) · [Before (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L410-L421)

```diff
-       if (0 === sr || 0 === tr.height) return null;
-       if (Xr ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Xr) return null;
-       const Kr = Xr.canvas;
-       Kr.height = Math.min(tr.height, Lr), Kr.width = Math.max(1, Math.round(sr * Kr.height / tr.height));
-       const Cr = Xr;
-       return Cr.imageSmoothingQuality = "high", Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), {
-         cols: Kr.width,
-         rows: Kr.height,
-         pixels: Cr.getImageData(0, 0, Kr.width, Kr.height).data
-       }
+       return (0, aU.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, aU.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: oU
+         }), (0, aU.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, aU.jsx)("h3", {
+             children: yU
+           }), (0, aU.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: qU
+           })]
+         })]
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L425-L427` → after: `L344-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L344-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L344-L354) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L425-L427)

```diff
-       for (let Lr = 3; Lr < rr.length; Lr += 4)
-         if (0 !== rr[Lr]) return !0;
-       return !1
+       let {
+         coins: oU,
+         children: yU
+       } = UU;
+       return (0, aU.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, aU.jsx)(AU, {
+           itemName: JU,
+           amount: oU
+         }), yU]
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L429-L451` → after: `L356-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L356-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L356-L362) · [Before (L429-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L429-L451)

```diff
-     async function mr(rr) {
-       var Lr;
-       await Rr.n.load();
-       const tr = {
-           name: rr.name,
-           info: null,
-           colour: null !== (Lr = rr.nameColour) && void 0 !== Lr ? Lr : "default",
-           ranks: rr.ranks,
-           effects: [],
-           health: null,
-           gb: null,
-           hideNameSeed: null,
-           player: !rr.isYou && void 0 === rr.relation
-         },
-         pr = document.createElement("canvas");
-       pr.getContext("2d", {
- ... (7 more removed lines; see GitHub link above)
+     var vU = yU(41478);
+     const tU = "containmentCodexView";
+     class gU extends vU.d {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
+           this.selectedId = UU, this.emit()
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L453-L467` → after: `L364-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L364-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L364-L372) · [Before (L453-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L453-L467)

```diff
-     }
-   },
-   36017: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br,
-       g: () => sr,
-       k: () => Nr
-     });
-     var pr = tr(1781);
- 
-     function sr(rr) {
-       var Lr;
-       return {
-         ...br.store,
-         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
+       HT(UU) {
+         this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L471-L474` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L376-L378) · [Before (L471-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L471-L474)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
+         codexAnyDifficulty: `${OU}:codexNeedsAny`,
+         codexNormalOnly: `${OU}:codexNeedsNormal`,
+         codexHardOnly: `${OU}:codexNeedsHard`
```

#### 25. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L477-L479` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L381-L383) · [Before (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L477-L479)

```diff
-         ...Kr,
-         radius: 33,
-         target: [0, 3.9, 0]
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 26. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L482-L488` → after: `L386-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L386-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L386-L390) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L482-L488)

```diff
-         player: Kr,
-         store: Cr,
-         showcase: {
-           ...Cr,
-           target: [0, 1.9, 0]
-         }
-       };
+         codexContained: `${OU}:codexContainedBadge`,
+         codexEncountered: `${OU}:codexEncounteredBadge`,
+         codexUnidentified: `${OU}:codexUnidentifiedBadge`
+       },
+       jU = ["94%", "81%", "88%", "46%", "72%"];
```

#### 27. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L490-L629` → after: `L392-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L392-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L392-L402) · [Before (L490-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L490-L629)

```diff
-     function kr(rr, Lr) {
-       rr instanceof Promise ? rr.then(Lr).catch((rr => {
-         console.error("Couldn't open the preview", rr)
-       })) : Lr(rr)
-     }
-     class Sr {
-       constructor(rr) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
-           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
-         }))
-       }
-       show(rr) {
-         var Lr;
-         this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
-       }
-       resize(rr, Lr) {
- ... (124 more removed lines; see GitHub link above)
+     function SU(UU) {
+       let {
+         entry: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, TU.J)();
+       return (0, aU.jsx)("span", {
+         className: ZU()("BoardBadge", IU[oU.codexEntryState]),
+         children: yU(BU[oU.codexEntryState])
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L641-L644` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L405-L409) · [Before (L641-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L641-L644)

```diff
-     function Kr(rr, Lr, tr) {
-       let [Kr, Cr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Lr], br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr, kr = Math.min(Number.isFinite(tr) && tr > 0 ? tr : 1, sr);
-       const Sr = Math.max(0, Kr, rr) * Math.max(0, Cr, Lr) * kr * kr;
-       return Sr > br && (kr *= Math.sqrt(br / Sr)), [Math.max(1, Math.floor(Math.max(0, rr) * kr)), Math.max(1, Math.floor(Math.max(0, Lr) * kr))]
+     function dU(UU) {
+       const {
+         t: oU
+       } = (0, TU.J)();
+       return "codexUnidentified" === UU.codexEntryState ? oU(`${OU}:codexUnidentifiedName`) : UU.codexEntryName
```

#### 29. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L661-L666` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L412-L429) · [Before (L661-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L661-L666)

```diff
-     function Rr(rr, Lr, tr) {
-       return {
-         ...rr,
-         alpha: rr.alpha - Lr * pr,
-         beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
-       }
+     function uU(UU) {
+       let {
+         entry: oU
+       } = UU;
+       return "codexUnidentified" === oU.codexEntryState ? (0, aU.jsx)(YU, {
+         itemName: "Book"
+       }) : (0, aU.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, aU.jsx)(QU, {
+           anomalyId: oU.codexEntryId,
+           caught: "codexContained" === oU.codexEntryState
+         }), (0, aU.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L670-L671` → after: `L433-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L433-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L433-L436) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L670-L671)

```diff
-       const {
-         canvas: Lr
+       let {
+         entry: oU,
+         selected: yU,
+         onSelect: qU
```

#### 31. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L673-L699` → after: `L438-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L438-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L438-L448) · [Before (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L673-L699)

```diff
-       let tr = null;
-       const pr = rr => {
-           var pr;
-           tr = {
-             pointer: rr.pointerId,
-             x: rr.clientX,
-             y: rr.clientY
-           }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
-         },
-         Kr = Lr => {
-           var pr;
-           const sr = rr.orbit;
-           if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
-           const Kr = Lr.clientX - tr.x,
-             Cr = Lr.clientY - tr.y;
-           tr = {
- ... (11 more removed lines; see GitHub link above)
+       const RU = "codexUnidentified" === oU.codexEntryState;
+       return (0, aU.jsxs)(xU, {
+         icon: (0, aU.jsx)(uU, {
+           entry: oU
+         }),
+         name: dU(oU),
+         selected: yU,
+         locked: RU,
+         className: ZU()("CodexFolder", IU[oU.codexEntryState]),
+         onSelect: () => {
+           qU(oU.codexEntryId)
```

#### 32. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L701-L716` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L450-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L450-L458) · [Before (L701-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L701-L716)

```diff
-         yr = Lr => {
-           const tr = rr.orbit;
-           if (null === tr) return;
-           Lr.preventDefault();
-           const pr = Lr.deltaY * (Lr.deltaMode === WheelEvent.DOM_DELTA_LINE ? kr : Lr.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sr : 1),
-             Kr = Math.min(br, Math.max(Cr, tr.radius + pr * sr));
-           rr.setOrbit({
-             ...tr,
-             radius: Kr
-           })
-         };
-       return Lr.style.touchAction = "none", Lr.addEventListener("pointerdown", pr), Lr.addEventListener("pointermove", Kr), Lr.addEventListener("pointerup", Nr), Lr.addEventListener("pointercancel", Nr), Lr.addEventListener("wheel", yr, {
-         passive: !1
-       }), () => {
-         Lr.removeEventListener("pointerdown", pr), Lr.removeEventListener("pointermove", Kr), Lr.removeEventListener("pointerup", Nr), Lr.removeEventListener("pointercancel", Nr), Lr.removeEventListener("wheel", yr)
-       }
+         children: [!RU && (0, aU.jsx)(SU, {
+           entry: oU
+         }), RU && (0, aU.jsx)("img", {
+           className: "CodexSeal",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
+           alt: "",
+           draggable: !1
+         })]
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L738-L743` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L461-L480) · [Before (L738-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L738-L743)

```diff
-     function Rr() {
-       0 === Kr && (Cr = !1, br = !1), Kr++;
-       let rr = !1;
-       return () => {
-         rr || (rr = !0, Kr--)
-       }
+     function EU(UU) {
+       let {
+         count: oU
+       } = UU;
+       const yU = [];
+       for (let qU = Math.min(oU, 25); qU > 0; qU -= 5) yU.push(Math.min(qU, 5));
+       return (0, aU.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: yU.map(((UU, oU) => (0, aU.jsx)("span", {
+           className: ZU()("CodexTallyGroup", {
+             Gate: 5 === UU
+           }),
+           children: Array.from({
+             length: Math.min(UU, 4)
+           }, ((UU, oU) => (0, aU.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L747` → after: `L484-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L484-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L484-L504) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L747)

```diff
-       rr && (br = !0)
+       let {
+         contained: oU,
+         total: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, TU.J)();
+       return (0, aU.jsxs)("div", {
+         className: "CodexProgress",
+         children: [qU(`${OU}:codexProgress`, {
+           contained: String(oU),
+           total: String(yU)
+         }), (0, aU.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, aU.jsx)("span", {
+             style: {
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L750-L751` → after: `L507-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L507-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L507-L573) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L750-L751)

```diff
-     function yr() {
-       return br
+     function cU(UU) {
+       let {
+         entry: oU,
+         fileNumber: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, TU.J)(), RU = "codexContained" === oU.codexEntryState;
+       return (0, aU.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, aU.jsxs)("article", {
+           className: ZU()("CodexDossier", IU[oU.codexEntryState]),
+           children: [(0, aU.jsx)("span", {
+             className: "CodexFileNumber",
+             children: qU(`${OU}:codexFileNumber`, {
+               number: String(yU).padStart(3, "0")
+ ... (51 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L755` → after: `L577-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L577-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L577-L640) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L755)

```diff
-       Cr = rr
+       let {
+         controller: oU
+       } = UU;
+       const yU = (0, nU.l)(tU, oU.getSnapshot()),
+         {
+           t: qU
+         } = (0, TU.J)();
+       if (0 === yU.entries.length) return null;
+       const RU = yU.entries.find((UU => UU.codexEntryId === yU.selectedId)),
+         DU = yU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
+         VU = yU.entries.map((UU => UU.codexEntryId)).sort().indexOf(RU.codexEntryId) + 1;
+       return (0, aU.jsxs)(GU, {
+         open: yU.open,
+         onDismiss: oU.dismiss,
+         title: qU(`${OU}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (48 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L758-L759` → after: `L643-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L643-L646) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L758-L759)

```diff
-     function Br() {
-       return Kr > 0
+     function yo(UU, oU) {
+       return UU.loadoutCoins >= oU.loadoutCostCoins && oU.loadoutCostParts.every((oU => function(UU, oU) {
+         return qo(UU, oU).loadoutHeldPartAmount
+       }(UU, oU.loadoutPartCurrency) >= oU.loadoutPartAmount))
```

#### 38. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L762-L763` → after: `L649-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L649-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L649-L654) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L762-L763)

```diff
-     function ar(rr) {
-       return !(Kr > 0 && (Cr || rr - kr < 1e3 / pr - sr)) && (kr = rr, !0)
+     function qo(UU, oU) {
+       return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === oU))
+     }
+ 
+     function Ro(UU, oU) {
+       return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === oU))
```

#### 39. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L767-L769` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L658) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L767-L769)

```diff
-       return Sr.push(rr), () => {
-         Sr = Sr.filter((Lr => Lr !== rr))
-       }
+       return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
```

#### 40. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L772-L779` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L661-L664) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L772-L779)

```diff
-     function Zr() {
-       if (0 === Sr.length) return;
-       const rr = Sr;
-       Sr = [];
-       for (const tr of rr) try {
-         tr()
-       } catch (Lr) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Lr)
+     function Vo(UU, oU, yU) {
+       for (const RU of UU.loadoutSlots) {
+         const qU = RU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === yU));
+         if (qU) return "loadoutArmour" === RU.loadoutSlotKind ? Mo(UU, RU, qU, oU) : ko(UU, RU, qU, oU)
```

#### 41. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L782-L785` → after: `L694-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L694-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L694-L714) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L782-L785)

```diff
-   },
-   38487: (rr, Lr, tr) => {
-     function pr(rr) {
-       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
+ 
+     function ko(UU, oU, yU, qU) {
+       const RU = yU.loadoutOptionOwnedTier,
+         DU = yU.loadoutOptionName;
+       if ("loadoutEquip" === qU) return 0 === RU ? null : {
+         board: Zo(UU, oU, yU.loadoutOptionId, null),
+         notice: ho("loadoutNoticeEquipped", DU)
+       };
+       const VU = "loadoutUnlock" === qU;
+       if (VU && 0 !== RU || "loadoutUpgrade" === qU && (0 === RU || RU >= yU.loadoutOptionTiers.length) || "loadoutUnequip" === qU) return null;
+       const kU = yU.loadoutOptionTiers[RU].loadoutTierCost;
+       if (!yo(UU, kU)) return null;
+       const MU = {
+           ...yU,
+           loadoutOptionOwnedTier: RU + 1
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L799-L823` → after: `L717-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L717-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L717-L742) · [Before (L799-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L799-L823)

```diff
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
-         discordLink: !1,
-         confirm: "general:tryAgain",
- ... (9 more removed lines; see GitHub link above)
+     function Mo(UU, oU, yU, qU) {
+       const RU = yU.loadoutOptionOwnedTier > 0,
+         DU = yU.loadoutOptionName;
+       if ("loadoutEquip" === qU && RU) return {
+         board: Zo(UU, oU, yU.loadoutOptionId, null),
+         notice: ho("loadoutNoticeEquipped", DU)
+       };
+       const VU = yU.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== qU || RU || !yo(UU, VU) ? null : {
+         board: Zo(To(UU, VU), oU, yU.loadoutOptionId, {
+           ...yU,
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: ho("loadoutNoticeUnlocked", DU)
+       }
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L829-L830` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L748-L749) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L829-L830)

```diff
-         ...Kr(rr, Lr),
-         help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
+         ...UU,
+         loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === oU.loadoutPerkId ? oU : UU))
```

#### 44. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L834` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L753) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L834)

```diff
-     function br(rr) {
+     function To(UU, oU) {
```

#### 45. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L836-L842` → after: `L755-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L755-L763) · [Before (L836-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L836-L842)

```diff
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${rr}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+         ...UU,
+         loadoutCoins: UU.loadoutCoins - oU.loadoutCostCoins,
+         loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
+           const yU = oU.loadoutCostParts.find((oU => oU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
+           return yU ? {
+             ...UU,
+             loadoutHeldPartAmount: UU.loadoutHeldPartAmount - yU.loadoutPartAmount
+           } : UU
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L848-L856` → after: `L769-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L769-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L769-L772) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L848-L856)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Lr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: rr.code
-         },
-         discordLink: Lr,
-         confirm: "general:reload",
-         cancel: "general:back"
+         loadoutNoticeKey: UU,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: oU,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 47. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L862-L868` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L859-L861) · [Before (L862-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L862-L868)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         name: RU.loadoutOptionName,
+         owned: RU.loadoutOptionOwnedTier > 0,
+         equipped: qU.loadoutSlotEquippedId === yU
```

#### 48. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L874-L878` → after: `L1505-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1505-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1505-L1510) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L874-L878)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: rr.reason
+         board: {
+           ...DU,
+           locatorEntries: DU.locatorEntries.map((UU => UU.locatorEntryId === yU ? {
+             ...UU,
+             locatorEntryOwned: !0
+           } : UU))
```

#### 49. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L880-L882` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1512) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L880-L882)

```diff
-         discordLink: null === rr.name,
-         confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         notice: Xo("locatorNoticeBought", RU)
```

#### 50. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L885-L893` → after: `L1515-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1515-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1515-L1524) · [Before (L885-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L885-L893)

```diff
-   },
-   38263: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr
-     });
-     const pr = {
-       wait: function(rr) {
-         return new Promise((Lr => {
-           setTimeout(Lr, rr)
+ 
+     function uo(UU, oU) {
+       return {
+         ...UU,
+         locatorEntries: UU.locatorEntries.map((UU => {
+           const yU = UU.locatorEntryId === oU;
+           return UU.locatorEntryArmed === yU ? UU : {
+             ...UU,
+             locatorEntryArmed: yU
+           }
```

#### 51. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L896-L897` → after: `L1573-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1573-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1573-L1800) · [Before (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L896-L897)

```diff
-       stallMs: 2e4
-     };
+       io = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${OU}:locatorAttunedNormal`,
+         codexHardOnly: `${OU}:locatorAttunedHard`
+       };
+ 
+     function fo() {
+       return (0, aU.jsx)(aU.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((UU, oU) => (0, aU.jsx)("span", {
+           className: "LocatorFly",
+           children: (0, aU.jsx)("img", {
+             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
+             alt: "",
+             draggable: !1
+ ... (212 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L900-L909` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1803) · [Before (L900-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L900-L909)

```diff
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
-         this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
-       }
-       ready() {
-         if (null === this.fetched) {
-           const rr = new AbortController;
-           this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
-         }
-         return this.fetched
+         this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
```

#### 53. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L911-L912` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1805-L1806) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L911-L912)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       isPending() {
+         return null !== this.replyTimer
```

#### 54. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L914-L915` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1808-L1811) · [Before (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L914-L915)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       send(UU, oU) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, oU(), this.notify()
+         }), ky.b), this.sendMessageToServer(UU), this.notify(), !0)
```

#### 55. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L917-L918` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1813-L1814) · [Before (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L917-L918)

```diff
-       get href() {
-         return this.url.href
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 56. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L920-L928` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1816-L1818) · [Before (L920-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L920-L928)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(rr) {
-         for (let Lr = 0;; Lr++) {
-           const tr = new URL(this.url);
-           if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
-           if (Lr >= 3 || rr.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 57. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L931-L963` → after: `L1821-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L1821-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/240.js#L1821-L1888) · [Before (L931-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/240.js#L931-L963)

```diff
-       async fetchWhole(rr, Lr) {
-         const tr = new AbortController;
-         let pr;
-         const sr = () => {
-             clearTimeout(pr), pr = setTimeout((() => {
-               tr.abort()
-             }), this.timing.stallMs)
-           },
-           Kr = () => {
-             tr.abort()
-           };
-         Lr.addEventListener("abort", Kr, {
-           once: !0
-         }), sr();
-         try {
-           var Cr;
- ... (17 more removed lines; see GitHub link above)
+       dispose() {
+         this.settle(), this.listeners.clear()
+       }
+       notify() {
+         for (const UU of this.listeners) UU()
+       }
+     }
+     var Zy = yU(41506);
+     const ny = new Map([
+       ["npc_general", Co],
+       ["npc_tentacle_guy", Zy]
+     ]);
+ 
+     function Ty(UU) {
+       const oU = ny.get(UU);
+       if (void 0 === oU) return null;
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L4-L6)

```diff
-   38558: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       GiftOpening: () => CL
+   36478: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => RU,
+       h: () => VU,
+       i: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8-L26` → after: `L10-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L10-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L10-L44) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L8-L26)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(1317),
-       br = tr(26),
-       kr = tr(1703),
-       Sr = tr(36010),
-       Rr = tr(5671),
-       Nr = tr(1678),
-       yr = tr(1554),
-       qr = tr(3592),
-       Br = tr(3955),
-       ar = tr(3534),
-       er = tr(1239),
-       Zr = tr(4693),
-       vr = tr(1423);
- ... (3 more removed lines; see GitHub link above)
+     var qU = yU(68);
+     const RU = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(UU) {
+         var oU;
+         return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
+       }
+       setInFlight(UU, oU) {
+         this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L29` → after: `L47-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L47-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L47-L287) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L29)

```diff
-     function xr(rr) {
+     function DU(UU, oU) {
+       const [yU, DU] = (0, qU.useState)((() => RU.getInFlight(UU)));
+       return (0, qU.useLayoutEffect)((() => {
+         const oU = () => {
+           DU(RU.getInFlight(UU))
+         };
+         return oU(), RU.subscribe(oU)
+       }), [UU]), Math.max(0, oU - yU)
+     }
+ 
+     function VU(UU, oU) {
+       let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, qU.useLayoutEffect)((() => {
+         if (yU) return RU.addLanding(UU, oU.current)
+       }), [UU, oU, yU])
+     }
+ ... (225 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L31-L36` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L289-L292) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L31-L36)

```diff
-         wrap: Lr,
-         className: tr,
-         rootRef: pr,
-         bodyRef: sr,
-         lidRef: Cr,
-         seamRef: br
+         contents: yU,
+         capacity: qU,
+         full: RU,
+         children: DU
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L38` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L294-L298) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L38)

```diff
-       const kr = wr[Lr];
+       const VU = [...yU].sort(((UU, oU) => {
+         let [yU] = UU, [qU] = oU;
+         return yU.localeCompare(qU)
+       }));
+       let kU = 0;
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L42-L91` → after: `L301-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L301-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L301-L320) · [Before (L42-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L42-L91)

```diff
-         children: [(0, vr.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, vr.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: sr,
-           children: [(0, vr.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, vr.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [kr && (0, vr.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: kr
-               }), "blocks" === Lr && (0, vr.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
- ... (34 more removed lines; see GitHub link above)
+         className: "GreenvilleBackpackBag",
+         children: [DU, (0, eU.jsx)("img", {
+           className: pU()("GreenvilleBackpackArt", {
+             Full: RU
+           }),
+           src: FU,
+           alt: "",
+           draggable: !1
+         }), (0, eU.jsx)("div", {
+           className: "GreenvilleBackpackWindow",
+           children: VU.map((UU => {
+             let [oU, yU] = UU;
+             const RU = Math.min(1 - kU, yU / qU),
+               DU = (0, eU.jsx)(rU, {
+                 item: oU,
+                 below: kU,
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L95-L97` → after: `L331-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L331-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L331-L371) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L95-L97)

```diff
-     var jr = tr(5397),
-       gr = tr(4572),
-       cr = tr(3367);
+     const rU = (0, RU.memo)((function(UU) {
+       let {
+         item: oU,
+         below: yU,
+         share: qU
+       } = UU;
+       return (0, eU.jsx)("div", {
+         className: "GreenvilleBackpackOre",
+         style: {
+           bottom: `calc(var(--rise) * ${yU})`,
+           height: `calc(var(--rise) * ${qU} + var(--slant))`
+         },
+         children: Array.from({
+           length: 18
+         }, ((UU, yU) => (0, eU.jsx)("div", {
+           className: "GreenvilleBackpackOreTile",
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L100-L106` → after: `L374-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L374-L382) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L100-L106)

```diff
-       const [tr] = Lr.cosmeticPacks;
-       return void 0 !== tr ? (0, cr.g)(tr) : Lr.superDays > 0 ? rr("paymentHistory:superRankDays", {
-         count: Lr.superDays
-       }) : Lr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
-         count: Lr.hyperDays
-       }) : rr("paymentHistory:premiumCurrency", {
-         count: Lr.premiumCurrency
+       const yU = UU.getBoundingClientRect(),
+         qU = oU.left + oU.width / 2 - (yU.left + yU.width / 2);
+       return UU.animate([{
+         transform: `translate(${qU}px, ${oU.bottom-yU.bottom}px) scale(${oU.width/yU.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
```

#### 9. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L129-L130` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L388-L392) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L129-L130)

```diff
-         gift: Lr,
-         shown: tr
+         view: oU,
+         bursting: yU,
+         bagRef: qU,
+         cornerBag: DU,
+         leftFrom: VU
```

#### 10. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L134-L140` → after: `L396-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L396-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L396-L416) · [Before (L134-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L134-L140)

```diff
-       } = (0, Cr.z)(), {
-         message: sr,
-         level: br
-       } = fr(Lr);
-       return (0, vr.jsxs)("div", {
-         className: Kr()("GiftOpeningCard", {
-           GiftOpeningCardShown: tr
+       } = (0, GU.J)(), {
+         isTouchScreen: MU
+       } = (0, OU.q)(["isTouchScreen"]), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(yU).current;
+       return (0, RU.useLayoutEffect)((() => {
+         const UU = ZU.current,
+           oU = TU || (0, nU.d)() ? null : QU(UU, DU.current.getBoundingClientRect());
+         return () => {
+           VU.current = UU.getBoundingClientRect(), null === oU || void 0 === oU || oU.cancel()
+         }
+       }), [TU, DU, VU]), (0, RU.useLayoutEffect)((() => {
+         if (!yU || (0, nU.d)()) return;
+         const UU = qU.current.animate(YU, {
+           duration: 520,
+           easing: "ease-out"
+         });
+         return () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L142-L147` → after: `L418-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L418-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L418-L437) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L142-L147)

```diff
-         children: [(0, vr.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: lr(pr, Lr.items)
-         }), null !== sr && (0, vr.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: sr
+         role: "status",
+         children: [(0, eU.jsx)("span", {
+           className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
+           children: kU("greenvilleGame:backpackFull")
+         }), (0, eU.jsxs)("div", {
+           className: "GreenvilleBackpackSpotlightStage",
+           children: [(0, eU.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightGlow"
+           }), (0, eU.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightRing"
+           }), (0, eU.jsx)("div", {
+             ref: ZU,
+             className: "GreenvilleBackpackSpotlightMover",
+             children: (0, eU.jsx)(lU, {
+               ref: qU,
+               contents: oU.contents,
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L149-L150` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L439-L444) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L149-L150)

```diff
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [Lr.senderName, null !== br && ` \xb7 ${br}`]
+           className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
+           children: [MU && kU("greenvilleGame:backpackReturnSurfaceTouch"), !MU && (0, eU.jsxs)(eU.Fragment, {
+             children: [(0, eU.jsx)(JU.d, {
+               noaAction: "SpecialAction2"
+             }), kU("greenvilleGame:backpackReturnSurface")]
+           })]
```

#### 13. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L152` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L446) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L152)

```diff
-       })
+       }), document.body)
```

#### 14. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L157` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L459-L460) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L157)

```diff
-         gift: Lr
+         x: oU,
+         y: yU
```

#### 15. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L159-L171` → after: `L462-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L462-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L462-L465) · [Before (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L159-L171)

```diff
-       const {
-         message: tr,
-         level: pr
-       } = fr(Lr);
-       return (0, vr.jsxs)(vr.Fragment, {
-         children: [null !== tr && (0, vr.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${tr}"`
-         }), null !== pr && (0, vr.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
-           children: pr
-         })]
-       })
+       return {
+         x: Math.min(Math.max(oU, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(yU, 32), window.innerHeight - 32)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L176-L180` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L470-L471) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L176-L180)

```diff
-         gift: Lr,
-         preview: tr,
-         analyticsValue: pr,
-         onReplay: sr,
-         onClose: Kr
+         unload: oU,
+         from: yU
```

#### 17. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L182-L204` → after: `L473-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L473-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L473-L553) · [Before (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L182-L204)

```diff
-       const {
-         t: Sr
-       } = (0, Cr.z)(), {
-         gameState: Rr
-       } = (0, br.q)(["gameState"]), qr = !tr && Lr.items.cosmeticPacks.length > 0 && !(0, br.g)(Rr);
-       return (0, vr.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [tr && (0, vr.jsxs)(Nr.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: sr,
-           children: [(0, vr.jsx)(yr.d, {
-             name: "rotate-right"
-           }), " ", Sr("giftOpening:replay")]
-         }), qr && (0, vr.jsx)(Nr.d, {
-           className: "GiftOpeningButton",
- ... (7 more removed lines; see GitHub link above)
+       const qU = (0, wU.b)(),
+         [DU, VU] = (0, RU.useState)([]),
+         [kU, MU] = (0, RU.useState)([]),
+         ZU = (0, RU.useRef)(null),
+         TU = (0, RU.useRef)(null === oU || void 0 === oU ? void 0 : oU.token);
+       (0, RU.useLayoutEffect)((() => {
+         if (null !== oU && oU.token !== TU.current && (TU.current = oU.token, !qU && !(0, nU.d)())) {
+           const UU = function(UU, oU) {
+             const yU = Math.max(1, Math.min(4, Math.floor(14 / UU.items.length))),
+               qU = [];
+             for (const [DU, VU] of UU.items) {
+               const UU = Math.min(VU, yU);
+               for (let oU = 0; oU < UU; oU++) qU.push({
+                 item: DU,
+                 gain: oU === UU - 1 ? VU : null
+               })
+ ... (65 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L206-L214` → after: `L555-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L555-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L555-L566) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L206-L214)

```diff
-           children: Sr("general:customize")
-         }), (0, vr.jsx)(Nr.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !qr,
-           touchPressOn: "pointerup",
-           onClick: Kr,
-           children: Sr(tr ? "giftOpening:back" : "giftOpening:done")
-         })]
-       })
+           onAnimationEnd: () => {
+             PU(UU.id)
+           },
+           children: ["+", UU.count, (0, eU.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, eU.jsx)(CU.d, {
+               itemName: UU.item,
+               amount: 0
+             })
+           })]
+         }, UU.id)))]
+       }), document.body)
```

#### 19. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L234-L235` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L569-L574) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L234-L235)

```diff
-     function Dr(rr, Lr) {
-       return "sting" === rr ? Fr[Lr] : ir[rr]
+     function tU(UU, oU, yU) {
+       let {
+         x: qU,
+         y: RU
+       } = UU;
+       return `translate(${qU}px, ${RU}px) scale(${oU}) rotate(${yU}deg)`
```

#### 20. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L238-L266` → after: `L577-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L577-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L577-L583) · [Before (L238-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L238-L266)

```diff
-     function Tr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         Yr.c.play(Dr(rr, Lr), nr[rr]).rate(Math.pow(2, 2 * tr / 12))
-       } catch (pr) {
-         console.warn("[gift-opening] a sound failed to play", pr)
-       }
-     }
-     const Jr = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class Wr {
-       constructor(rr, Lr) {
-         this.parts = rr, this.options = Lr, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(rr) {
-         this.phase = rr, this.options.onPhase(rr)
-       }
- ... (13 more removed lines; see GitHub link above)
+     function gU(UU) {
+       let {
+         flight: oU,
+         onLanded: yU
+       } = UU;
+       const qU = (0, RU.useRef)(null);
+       return (0, RU.useEffect)((() => {
```

#### 21. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L268-L309` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L585-L590) · [Before (L268-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L268-L309)

```diff
-           timeline: rr,
-           reducedMotion: Lr
-         } = this.options, tr = Lr ? [{
-           opacity: 0
-         }, {
-           opacity: 1
-         }] : [{
-           transform: "translateY(-140%) scale(0.9)",
-           opacity: 0,
-           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
-         }, {
-           transform: "translateY(0) scale(1.14, 0.86)",
-           opacity: 1,
-           offset: .68
-         }, {
-           transform: "scale(0.95, 1.07)",
- ... (26 more removed lines; see GitHub link above)
+           from: UU,
+           burstTo: RU,
+           spinDeg: DU,
+           order: VU
+         } = oU, kU = qU.current, MU = kU.animate([{
+           transform: tU(UU, .4, 0),
```

#### 22. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L318-L385` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L594) · [Before (L318-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L318-L385)

```diff
-           transform: "none"
-         }], {
-           duration: 300
-         }), Tr("sting", this.options.tier), this.at(300, (() => {
-           this.setPhase("done")
-         }))
-       }
-       charge() {
-         const {
-           timeline: rr,
-           tier: Lr,
-           fx: tr
-         } = this.options;
-         this.setPhase("charge");
-         const pr = rr.wobbles,
-           sr = rr.burstAt,
- ... (52 more removed lines; see GitHub link above)
+           offset: .2
```

#### 23. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L389-L390` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L599-L602) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L389-L390)

```diff
-           duration: sr,
-           easing: "steps(3, end)"
+           duration: 420,
+           delay: 15 * VU,
+           easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
+           fill: "both"
```

#### 24. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L392-L438` → after: `L604-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L604-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L604-L623) · [Before (L392-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L392-L438)

```diff
-         const {
-           x: Sr,
-           y: Rr
-         } = this.boxCentre();
-         null === tr || void 0 === tr || tr.charge(Sr, Rr, rr.chargeMs), this.at(sr, (() => {
-           this.burst(sr)
-         }))
-       }
-       boxCentre() {
-         const rr = this.parts.box.getBoundingClientRect();
-         return {
-           x: rr.left + rr.width / 2,
-           y: rr.top + .45 * rr.height,
-           floorY: rr.bottom
-         }
-       }
- ... (31 more removed lines; see GitHub link above)
+         let ZU = null;
+         return MU.onfinish = () => {
+           const UU = function(UU) {
+             const oU = HU.gameBridge.latest("hotbar").items.findIndex((oU => (null === oU || void 0 === oU ? void 0 : oU.name) === UU)),
+               yU = -1 === oU ? null : (0, bU.c)(oU);
+             if (null !== yU) return {
+               element: yU,
+               slot: !0
+             };
+             const qU = document.querySelector(".HotBar");
+             return null === qU ? null : {
+               element: qU,
+               slot: !1
+             }
+           }(oU.item);
+           if (null === UU) return void yU(oU, null);
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L440-L441` → after: `L625-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L625-L630) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L440-L441)

```diff
-             transform: "scale(0.94, 1.1)",
-             offset: .35
+             transform: tU({
+               x: RU.x,
+               y: RU.y - 24
+             }, 1.4, 1.1 * DU),
+             offset: .3,
+             easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 26. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L443` → after: `L632-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L632-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L632-L635) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L443)

```diff
-             transform: "none"
+             transform: tU({
+               x: qU.left + qU.width / 2,
+               y: qU.top + qU.height / 2
+             }, .6, 0)
```

#### 27. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L445-L464` → after: `L637-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L637-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L637-L731) · [Before (L445-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L445-L464)

```diff
-             duration: 260,
-             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
-           }), this.animate(this.parts.seam, [{
-             opacity: 1,
-             transform: "translate(-50%, -50%) scale(1.3)"
-           }, {
-             opacity: 0,
-             transform: "translate(-50%, -50%) scale(3)"
-           }], {
-             duration: 380,
-             easing: Jr
-           }), Lr.flashAlpha > 0 && this.animate(this.parts.flash, [{
-             opacity: 0
-           }, {
-             opacity: Lr.flashAlpha,
-             offset: .2
- ... (4 more removed lines; see GitHub link above)
+             duration: 460,
+             delay: 140 + 60 * VU,
+             fill: "both"
+           }), ZU.onfinish = () => {
+             yU(oU, UU)
+           }
+         }, () => {
+           MU.onfinish = null, MU.cancel(), null !== ZU && (ZU.onfinish = null, ZU.cancel())
+         }
+       }), [oU, yU]), (0, eU.jsx)("div", {
+         ref: qU,
+         className: "GreenvilleBackpackFlyingOut",
+         children: (0, eU.jsx)(CU.d, {
+           itemName: oU.item,
+           amount: 0
+         })
+ ... (79 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L466-L475` → after: `L733-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L733-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L733-L1037) · [Before (L466-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L466-L475)

```diff
-           }), this.animate(this.parts.ring, [{
-             opacity: .9,
-             transform: "translate(-50%, -50%) scale(0.2)"
-           }, {
-             opacity: 0,
-             transform: "translate(-50%, -50%) scale(3.6)"
-           }], {
-             duration: 520,
-             easing: Jr
-           }), this.animate(this.parts.beam, [{
+           }), ZU.current.animate(IU, {
+             duration: 220,
+             easing: "ease-out"
+           })]
+         }), []),
+         rU = (0, RU.useCallback)((UU => {
+           DU((oU => oU.filter((oU => oU.id !== UU)))), sU()
+         }), [sU]),
+         aU = oU.total - qU.length,
+         OU = aU >= oU.capacity,
+         JU = !yU && (OU || FU);
+       (0, RU.useLayoutEffect)((() => {
+         const UU = MU.current;
+         if (JU || null === UU) return;
+         if (MU.current = null, (0, nU.d)()) return;
+         const oU = QU(VU.current, UU);
+ ... (289 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L477` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1039) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L477)

```diff
-             transform: "translateX(-50%) scaleY(0)"
+             easing: "ease-out"
```

#### 30. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L480-L493` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1043-L1044) · [Before (L480-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L480-L493)

```diff
-             transform: "translateX(-50%) scaleY(1)",
-             offset: .25
-           }, {
-             opacity: 0,
-             transform: "translateX(-50%) scaleY(1) scaleX(0.3)"
-           }], {
-             duration: 900,
-             easing: Jr
-           }), Lr.kickPx > 0) {
-           const rr = Lr.kickPx;
-           this.animate(this.parts.shake, [{
-             transform: "none"
-           }, {
-             transform: `translate(${rr}px, ${-rr}px)`
+             offset: .15,
+             easing: "ease-out"
```

#### 31. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L495` → after: `L1046-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1046-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1046-L1048) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L495)

```diff
-             transform: `translate(${.7*-rr}px, ${.5*rr}px)`
+             transform: `translate(${kU+RU.x}px, ${ZU+RU.y}px) scale(1)`,
+             offset: .35,
+             easing: "ease-in-out"
```

#### 32. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L497` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1050-L1052) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L497)

```diff
-             transform: `translate(${.4*rr}px, ${.3*rr}px)`
+             transform: `translate(${kU+RU.x}px, ${ZU+RU.y+6}px) scale(1)`,
+             offset: .45,
+             easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 33. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L499` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1054-L1055) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L499)

```diff
-             transform: "none"
+             transform: `translate(${nU}px, ${TU}px) scale(0.6)`,
+             opacity: 1
```

#### 34. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L501-L504` → after: `L1057-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1057-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1057-L1081) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L501-L504)

```diff
-             duration: 300,
-             easing: "linear",
-             fill: "none"
-           })
+             duration: 950,
+             delay: oU.delayMs,
+             fill: "both"
+           });
+         let PU = hU;
+         PU.onfinish = () => {
+           qU(oU, VU)
+         };
+         const pU = WU.e.subscribe((() => {
+           var UU;
+           if (null === VU || PU !== hU || WU.e.hasLanding(cU, VU)) return;
+           const RU = yU.current.getBoundingClientRect();
+           hU.commitStyles(), PU = DU.current.animate([{
+             transform: `translate(${RU.left+RU.width/2}px, ${RU.top+RU.height/2}px) scale(0.6)`,
+             opacity: 1
+           }], {
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L506-L517` → after: `L1083-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1083-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1083-L1125) · [Before (L506-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L506-L517)

```diff
-         Tr("pop", tr), Tr("sparkle", tr, 2);
-         const {
-           x: Cr,
-           y: br,
-           floorY: kr
-         } = this.boxCentre();
-         null === pr || void 0 === pr || pr.burst(Cr, br, Lr.burstParticles, kr), this.at(sr(Lr.revealAt), (() => {
-           this.reveal()
-         })), this.at(sr(Lr.cardAt), (() => {
-           this.setPhase("card")
-         })), this.at(sr(Lr.buttonsAt), (() => {
-           this.setPhase("done")
+       }), [oU, yU, VU, qU]), (0, eU.jsx)("div", {
+         ref: DU,
+         className: pU()("GreenvilleGoldCoin", {
+           IntoMenu: kU
+         }),
+         children: (0, eU.jsx)(CU.d, {
+           itemName: iU,
+           amount: 0
+         })
+       })
+     }
+     var Vo = yU(41408);
+     class ko {
+       constructor(UU) {
+         this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+ ... (27 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L520` → after: `L1128-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1128-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1128-L1141) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L520)

```diff
-       reveal() {
+       JT() {
+         return 0 === this.unanswered.length
+       }
+       push(UU) {
+         const oU = this.nextId++;
+         this.unanswered.push({
+           request: UU,
+           id: oU,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(UU, oU)
+       }
+       takeAnswer(UU) {
+         const oU = this.unanswered.findIndex((oU => oU.id === UU));
+         if (-1 === oU) return null;
```

#### 37. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L522-L549` → after: `L1143-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1143-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1143-L1165) · [Before (L522-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L522-L549)

```diff
-           timeline: rr,
-           tier: Lr,
-           fx: tr
-         } = this.options;
-         this.setPhase("reveal"), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "translateY(30%) scale(0.5)"
-         }, {
-           opacity: 1,
-           transform: "translateY(-4%) scale(1.08)",
-           offset: .6
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 520,
- ... (12 more removed lines; see GitHub link above)
+           request: yU
+         } = this.unanswered[oU];
+         return this.unanswered.splice(0, oU + 1), this.waitForOldest(), yU
+       }
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
+       }
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Vo.b - performance.now()))
+       }
+     }
+     class Zo {
+       constructor(UU, oU, yU) {
+         this.confirmed = UU, this.send = oU, this.onAnswersTimedOut = yU, this.sent = void 0, this.AZ = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new ko(this.onAnswerTimeout)
+ ... (7 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L551` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1167) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L551)

```diff
-       skip() {
+       getLatest() {
```

#### 39. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L553-L554` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1169) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L553-L554)

```diff
-         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (rr = this.options.fx) || void 0 === rr || rr.clear());
-         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+         return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
```

#### 40. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L556-L558` → after: `L1171-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1171-L1172) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L556-L558)

```diff
-       cancelAnimations() {
-         for (const rr of this.animations) rr.cancel();
-         this.animations = []
+       JT() {
+         return void 0 === this.sent
```

#### 41. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L560-L562` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1174-L1175) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L560-L562)

```diff
-       clearTimers() {
-         for (const rr of this.timers) clearTimeout(rr);
-         this.timers = []
+       push(UU) {
+         void 0 === this.sent ? this.sendPick(UU) : this.AZ = UU
```

#### 42. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L564-L565` → after: `L1177-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1177-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1177-L1192) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L564-L565)

```diff
-       dispose() {
-         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
+       takeAnswer(UU, oU) {
+         var yU;
+         this.confirmed = oU, UU === (null === (yU = this.sent) || void 0 === yU ? void 0 : yU.id) && (this.answerTimer.stop(), this.sendHeld())
+       }
+       clear() {
+         this.sent = void 0, this.AZ = void 0, this.answerTimer.stop()
+       }
+       sendPick(UU) {
+         this.sent = {
+           OP: UU,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(UU, this.sent.id)
+       }
+       sendHeld() {
+         const UU = this.AZ;
+         return this.sent = void 0, this.AZ = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
```

#### 43. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L568-L610` → after: `L1195-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1195-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1195-L1201) · [Before (L568-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L568-L610)

```diff
-     const Pr = {
-       2: 500,
-       3: 1200
-     };
-     const or = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
- ... (27 more removed lines; see GitHub link above)
+     class no {
+       constructor(UU, oU, yU) {
+         this.closed = UU, this.MT = oU, this.menu = yU, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = UU
```

#### 44. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L612` → after: `L1203-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1203-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1203-L1278) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L612)

```diff
-     };
+       getView() {
+         return this.view
+       }
+       show(UU) {
+         this.set(UU), this.menu.open(this)
+       }
+       close() {
+         this.closePanel() && this.menu.close()
+       }
+       set(UU) {
+         this.view = UU, this.MT(UU)
+       }
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
+       }
+     }
+ ... (60 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L615-L618` → after: `L1281-L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1281-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L1281-L5846) · [Before (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L615-L618)

```diff
-       const Lr = or[rr];
-       return {
-         ...Lr,
-         burstAt: Lr.chargeMs + Lr.hitStopMs
+       var oU;
+       let {
+         item: yU,
+         className: qU
+       } = UU;
+       return (0, eU.jsx)(Ko.c, {
+         className: qU,
+         text: null !== (oU = (0, Co.displayNameOf)((0, wo.e)(yU))) && void 0 !== oU ? oU : yU
+       })
+     }
+ 
+     function so(UU) {
+       let {
+         item: oU
+       } = UU;
+       return (0, eU.jsx)(CU.d, {
+ ... (4550 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L622-L624` → after: `L5851-L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5851-L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5851-L5853) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L622-L624)

```diff
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
+       rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
+       rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
+       rotatesHours: "greenvilleGame:smugglerRotatesHours"
```

#### 47. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L627-L634` → after: `L5856-L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5856-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5856-L5867) · [Before (L627-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L627-L634)

```diff
-     function dr(rr, Lr, tr) {
-       const pr = document.createElement("canvas"),
-         sr = Math.ceil(rr * Lr);
-       pr.width = sr, pr.height = sr;
-       const Kr = pr.getContext("2d");
-       return Kr && tr(Kr, sr), {
-         image: pr
-       }
+     function aD(UU) {
+       let {
+         deal: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, GU.J)(), [qU, RU] = oU;
+       return (0, eU.jsxs)(eU.Fragment, {
+         children: [(0, eU.jsx)(eo, {
+           item: qU
+         }), RU > 1 && ` ${yU("greenvilleGame:smugglerAmount",{amount:RU})}`]
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L638-L646` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5871) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L638-L646)

```diff
-       return dr(16, Lr, ((Lr, tr) => {
-         Lr.fillStyle = rr, Lr.fillRect(.3 * tr, 0, .4 * tr, tr)
-       }))
-     }
- 
-     function Xr(rr, Lr, tr) {
-       return dr(14, tr, ((tr, pr) => {
-         tr.fillStyle = Lr, tr.fillRect(0, 0, pr, pr), tr.fillStyle = rr, tr.fillRect(0, 0, pr, .35 * pr)
-       }))
+       return UU.boughtSlot === oU ? "bought" : UU.soldOutSlots.includes(oU) ? "soldOut" : "forSale"
```

#### 49. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L649-L652` → after: `L5874-L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5874-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5874-L5889) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L649-L652)

```diff
-     function Mr(rr, Lr) {
-       return dr(18, Lr, ((Lr, tr) => {
-         Lr.fillStyle = rr, Lr.beginPath(), Lr.moveTo(tr / 2, 0), Lr.lineTo(.85 * tr, .55 * tr), Lr.lineTo(tr / 2, tr), Lr.lineTo(.2 * tr, .45 * tr), Lr.closePath(), Lr.fill(), Lr.fillStyle = "rgba(255,255,255,0.55)", Lr.beginPath(), Lr.moveTo(tr / 2, 0), Lr.lineTo(.6 * tr, .5 * t … [truncated]
-       }))
+     function JD(UU) {
+       let {
+         state: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, GU.J)();
+       return (0, eU.jsxs)(eU.Fragment, {
+         children: ["bought" === oU && (0, eU.jsx)("span", {
+           className: "GreenvilleBoardBadge",
+           children: yU("greenvilleGame:smugglerJustBought")
+         }), "soldOut" === oU && (0, eU.jsx)("span", {
+           className: "GreenvilleBoardBadge Muted",
+           children: yU("greenvilleGame:smugglerSoldOut")
+         })]
+       })
```

#### 50. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L655-L665` → after: `L5897-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5897-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5897-L5941) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L655-L665)

```diff
-     function hr(rr, Lr) {
-       return dr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lr, ((Lr, tr) => {
-         const pr = tr / 2;
-         Lr.fillStyle = rr, Lr.beginPath();
-         for (let rr = 0; rr < 10; rr++) {
-           const tr = rr % 2 === 0 ? pr : .45 * pr,
-             sr = -Math.PI / 2 + rr * Math.PI / 5;
-           Lr.lineTo(pr + Math.cos(sr) * tr, pr + Math.sin(sr) * tr)
-         }
-         Lr.closePath(), Lr.fill()
-       }))
+     function YD(UU) {
+       let {
+         view: oU,
+         gold: yU,
+         controller: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, GU.J)(), DU = oU.selected, VU = oU.deals[DU], [kU, , MU] = VU, ZU = OD(oU, DU), nU = MU > yU;
+       return (0, eU.jsxs)(Go, {
+         icon: (0, eU.jsx)(so, {
+           item: kU
+         }),
+         name: (0, eU.jsx)(aD, {
+           deal: VU
+         }),
+ ... (29 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L668-L672` → after: `L5944-L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L5944-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L5944-L6003) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L668-L672)

```diff
-     function mr(rr, Lr) {
-       return dr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lr, ((Lr, tr) => {
-         const pr = Lr.createRadialGradient(tr / 2, tr / 2, 0, tr / 2, tr / 2, tr / 2);
-         pr.addColorStop(0, "rgba(255,255,255,1)"), pr.addColorStop(.25, rr), pr.addColorStop(1, "rgba(0,0,0,0)"), Lr.fillStyle = pr, Lr.fillRect(0, 0, tr, tr)
-       }))
+     function QD(UU) {
+       var oU;
+       let {
+         controller: yU
+       } = UU;
+       const qU = (0, KU.l)(FD, yU.getView()),
+         RU = fU(),
+         {
+           t: DU
+         } = (0, GU.J)(),
+         VU = (0, sD.c)(rD, qU.rotatesAtMs, qU.open);
+       return 0 === qU.deals.length ? null : (0, eU.jsxs)(ro, {
+         open: qU.open,
+         onDismiss: yU.dismiss,
+         title: DU("greenvilleGame:smugglerTitle"),
+         className: "GreenvilleSmugglerBoard",
+ ... (44 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L674-L744` → after: `L6005-L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6005-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6005-L6018) · [Before (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L674-L744)

```diff
-     const Gr = {
-       classic: rr => [Ir("#e63946", rr), Ir("#ffffff", rr), Ir("#ffd166", rr), Ir("#2a9d8f", rr), hr("#ffd166", rr, 14)],
-       blocks: rr => [Xr("#6abe30", "#8a5a33", rr), Xr("#8a5a33", "#6d4426", rr), Xr("#9da3a6", "#7b8083", rr), Xr("#7ff3f0", "#3fb7c0", rr)],
-       gems: rr => [Mr("#b673ff", rr), Mr("#ff7ad9", rr), Mr("#6fe0ff", rr), Mr("#ffffff", rr)],
-       stars: rr => [hr("#fff6b0", rr), hr("#ffffff", rr, 14), hr("#9fd0ff", rr, 12), mr("#9fd0ff", rr, 16)],
-       legend: rr => [Ir("#ffc83d", rr), Ir("#ff5d8f", rr), Ir("#5ab8ff", rr), Ir("#7cf29a", rr), hr("#ffc83d", rr), hr("#fff4c2", rr, 14)],
-       sweater: rr => [mr("#ffffff", rr, 18), mr("#dff3ff", rr, 12), hr("#ffffff", rr, 12)],
-       festive: rr => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Lr => function(rr, Lr) {
-         return dr(26, Lr, ((Lr, tr) => {
-           Lr.font = `${Math.round(.8*tr)}px sans-serif`, Lr.textAlign = "center", Lr.textBaseline = "middle", Lr.fillText(rr, tr / 2, tr / 2 + .05 * tr)
-         }))
-       }(Lr, rr)))
-     };
-     const Qr = {
-       classic: {
-         gravity: 1e3,
- ... (55 more removed lines; see GitHub link above)
+     const AD = [{
+         transform: "translateY(100%)",
+         opacity: 0
+       }, {
+         transform: "translateY(0)",
+         opacity: 1
+       }],
+       HD = [{
+         transform: "translateY(-100%)",
+         opacity: 0
+       }, {
+         transform: "translateY(0)",
+         opacity: 1
+       }];
```

#### 53. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L747-L748` → after: `L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6021) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L747-L748)

```diff
-       let [Lr, tr] = rr;
-       return Lr + Math.random() * (tr - Lr)
+       return UU ? `${UU.number}|${UU.street.name}` : ""
```

#### 54. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L752-L850` → after: `L6025-L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6025-L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6025-L6076) · [Before (L752-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L752-L850)

```diff
-       return rr[Math.floor(Math.random() * rr.length)]
-     }
-     class Ur {
-       constructor(rr, Lr) {
-         var tr, pr, sr;
-         this.canvas = rr, this.options = Lr, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Lr = Math.min(rr - this.lastAt, 50);
-           this.lastAt = rr, this.spawnLingering(Lr), this.step(Lr), this.draw();
-           const tr = rr < this.embersUntil || rr < this.rainUntil;
-           this.frame = this.particles.length > 0 || tr ? requestAnimationFrame(this.ON) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = rr.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Lr.phone ? 1.5 : 2), this.sprites = (tr = Lr.wrap, pr = Ar[Lr.tier], sr = this.scale, {
-           burst: Gr[tr](sr),
-           spark: mr(pr, sr),
-           rain: [hr("#ffc83d", sr, 16), Ir("#ffc83d", sr), Ir("#fff1b8", sr)]
-         }), this.resize()
-       }
- ... (83 more removed lines; see GitHub link above)
+       let {
+         address: oU,
+         large: yU,
+         rootRef: qU
+       } = UU;
+       const DU = function(UU) {
+           switch (UU.kind) {
+             case "junction":
+               return [{
+                 street: UU.along,
+                 number: null
+               }, {
+                 street: UU.cross,
+                 number: null
+               }];
+             case "plot":
+ ... (36 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L852-L887` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6078) · [Before (L852-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L852-L887)

```diff
-       }
-       linger(rr, Lr, tr) {
-         const pr = performance.now();
-         this.embersX = rr, this.embersUntil = pr + Lr, this.rainUntil = tr ? pr + Math.min(Lr, 1800) : 0, this.wake()
-       }
-       spawnLingering(rr) {
-         const {
-           clientWidth: Lr,
-           clientHeight: tr
-         } = this.canvas, pr = performance.now(), sr = (pr < this.embersUntil ? this.count(14) : 0) + (pr < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += sr * rr / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, pr < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: zr(this.sprites.rain),
-           x: Math.random() * Lr,
-           y: -20,
-           cW: 60 * (Math.random() - .5),
-           vy: Vr([160, 320]),
- ... (20 more removed lines; see GitHub link above)
+       }), [bD(DU[0]), bD(DU[1])]), (0, RU.useLayoutEffect)((() => {
```

#### 56. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L889-L908` → after: `L6080-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6080-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6080-L6100) · [Before (L889-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L889-L908)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (rr = this.context) || void 0 === rr || rr.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.ON), this.canvas.style.visibility = "visible")
-       }
-       step(rr) {
-         const Lr = rr / 1e3;
-         let tr = 0;
-         for (const pr of this.particles)
-           if (pr.ageMs += rr, !(pr.ageMs >= pr.lifeMs)) {
-             if ("converge" === pr.motion) {
-               const rr = pr.ageMs / pr.lifeMs,
-                 Lr = rr * rr * rr;
- ... (4 more removed lines; see GitHub link above)
+         const oU = qU.current,
+           RU = TU.current;
+         TU.current = {
+           large: yU,
+           top: oU.offsetTop,
+           height: oU.offsetHeight
+         }, RU.large === yU || 0 === RU.height || 0 === oU.offsetHeight || (0, nU.d)() || (null === (UU = PU.current) || void 0 === UU || UU.cancel(), PU.current = oU.animate([{
+           transform: `translateY(${RU.top-oU.offsetTop}px) scale(${RU.height/oU.offsetHeight})`
+         }, {
+           transform: "none"
+         }], {
+           duration: 260,
+           easing: "ease-out"
+         }))
+       }), [yU, VU, bD(DU[0]), bD(DU[1])]), (0, RU.useEffect)((() => {
+         const UU = qU.current,
+ ... (5 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L910-L930` → after: `L6102-L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6102-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6102-L6107) · [Before (L910-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L910-L930)

```diff
-             pr.rotation += pr.spin * Lr, pr.flutter += pr.flutterSpeed * Lr, this.particles[tr++] = pr
-           } this.particles.length = tr
-       }
-       draw() {
-         const rr = this.context;
-         if (rr) {
-           rr.setTransform(1, 0, 0, 1, 0, 0), rr.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const Lr of this.particles) {
-             const tr = Lr.ageMs / Lr.lifeMs,
-               pr = "converge" === Lr.motion ? .35 + .65 * tr : Math.min(1, 4 * (1 - tr)),
-               sr = Lr.size,
-               Kr = Math.cos(Lr.rotation) * sr,
-               Cr = Math.sin(Lr.rotation) * sr,
-               br = 0 === Lr.flutterSpeed ? 1 : Math.cos(Lr.flutter);
-             rr.globalAlpha = pr, rr.globalCompositeOperation = Lr.additive ? "lighter" : "source-over", rr.setTransform(Kr * br, Cr * br, -Cr, Kr, Lr.x * this.scale, Lr.y * this.scale);
-             const {
- ... (5 more removed lines; see GitHub link above)
+           }));
+         return oU.observe(UU.parentElement), () => {
+           var UU;
+           oU.disconnect();
+           for (const oU of hU.current) oU.cancel();
+           null === (UU = PU.current) || void 0 === UU || UU.cancel()
```

#### 58. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L932` → after: `L6109-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6109-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6109-L6153) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L932)

```diff
-       }
+       }), [qU]);
+       const [mU, CU] = DU;
+       return (0, eU.jsxs)("div", {
+         ref: qU,
+         className: pU()("GreenvilleNavSign", {
+           Large: yU
+         }),
+         children: [(0, eU.jsxs)("div", {
+           className: "GreenvilleNavBlade",
+           children: [null !== VU && (0, eU.jsx)("span", {
+             className: "GreenvilleNavHeader",
+             children: VU
+           }), (0, eU.jsx)(ND, {
+             blade: mU,
+             textRef: kU
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L934-L939` → after: `L6155-L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6155-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6155-L6177) · [Before (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L934-L939)

```diff
-     var rL = tr(3499),
-       LL = tr(1773),
-       tL = tr(1781),
-       pL = tr(3293);
-     var sL = tr(4648);
-     const KL = 5e3;
+     const zD = "4rem",
+       vD = `translateY(${zD}) scale(1.4)`,
+       tD = [{
+         transform: vD,
+         opacity: 0
+       }, {
+         transform: vD,
+         opacity: 1,
+         offset: .12
+       }, {
+         transform: vD,
+         opacity: 1,
+         offset: .7,
+         easing: "ease-in-out"
+       }, {
+         transform: "none",
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L943` → after: `L6182-L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6182-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6182-L6183) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L943)

```diff
-         request: Lr
+         controller: yU,
+         nav: qU
```

#### 61. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L947-L1006` → after: `L6188-L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6188-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6188-L6192) · [Before (L947-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L947-L1006)

```diff
-       } = (0, Cr.z)(), {
-         userContext: sr
-       } = (0, er.b)(), {
-         gift: wr,
-         preview: cr
-       } = Lr, {
-         isTouchScreen: lr
-       } = (0, br.q)(["isTouchScreen"]), fr = function(rr) {
-         var Lr;
-         const tr = gr.l.find((Lr => Lr.id === rr));
-         return null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.id) && void 0 !== Lr ? Lr : "classic"
-       }(wr.wrap), Fr = (ir = wr.gems) >= Pr[3] ? 3 : ir >= Pr[2] ? 2 : 1;
-       var ir;
-       const nr = `${fr}:t${Fr}`,
-         [Tr] = (0, pr.useState)((() => function(rr, Lr) {
-           const [tr] = rr.cosmeticPacks;
- ... (44 more removed lines; see GitHub link above)
+       } = (0, GU.J)(), VU = (0, wU.b)(), kU = (0, RU.useRef)(null), MU = (0, RU.useRef)(null), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(null), hU = (0, RU.useRef)(null), PU = (0, RU.useRef)(null), pU = (0, Wo.i)("hiddenPlayerNames"), mU = yU.getPlace(), CU = qU.getAddress() … [truncated]
+         if (qU) return {
+           key: "sewers",
+           name: UU("greenvilleGame:placeSewers"),
+           eyebrow: null
```

#### 62. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1008-L1051` → after: `L6194-L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6194-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6194-L6215) · [Before (L1008-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1008-L1051)

```diff
-       (0, Zr.h)("paused"), (0, pr.useEffect)((() => {
-         const rr = setTimeout((() => {
-           Qr(!0)
-         }), KL);
-         return () => {
-           clearTimeout(rr)
-         }
-       }), []), (0, pr.useEffect)((() => {
-         const rr = (0, sL.e)(),
-           tr = CL.canvas.current,
-           pr = tr && !rr ? new Ur(tr, {
-             wrap: fr,
-             tier: Fr,
-             phone: lr
-           }) : null,
-           sr = () => {
- ... (28 more removed lines; see GitHub link above)
+         switch (oU.kind) {
+           case "hudTown":
+             return "city" !== oU.place ? {
+               key: oU.place,
+               name: UU(`greenvilleGame:${oU.place}`),
+               eyebrow: null
+             } : "tile" === yU.kind ? {
+               key: `place|${Fq[yU.district]}`,
+               name: Fq[yU.district],
+               eyebrow: null
+             } : "outside" === yU.kind ? {
+               key: "city|outside",
+               name: UU("greenvilleGame:placeGreenville"),
+               eyebrow: null
+             } : null;
+           case "hudJob": {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1053-L1140` → after: `L6217-L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6217-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6217-L6219) · [Before (L1053-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1053-L1140)

```diff
-         });
-         return zr.current = Kr, Kr.arrive(), () => {
-           window.removeEventListener("resize", sr), Kr.dispose(), pr && (! function(rr) {
-             if (rr.frameMs.length < 10) return;
-             const Lr = [...rr.frameMs].sort(((rr, Lr) => rr - Lr)),
-               tr = {
-                 frames: Lr.length,
-                 medianFps: Math.round(1e3 / Math.max(Lr[Math.floor(Lr.length / 2)], 1)),
-                 p95FrameMs: Math.round(Lr[Math.floor(.95 * Lr.length)])
-               };
-             window.giftOpeningFrames = tr, console.info("[gift-opening] frames", tr)
-           }(pr), pr.stop())
-         }
-       }), [dr]);
-       const bL = () => {
-           (0, jr.c)(Lr)
- ... (72 more removed lines; see GitHub link above)
+           case "hudHome": {
+             const yU = oU.isOwner ? UU("greenvilleGame:placeYourHouse") : UU("greenvilleGame:homePlayersHouse", {
+                 player: (0, Zq.h)(oU.ownerName, RU)
```

#### 64. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1142-L1179` → after: `L6221-L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6221-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6221-L6229) · [Before (L1142-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1142-L1179)

```diff
-               rootRef: CL.box,
-               bodyRef: CL.body,
-               lidRef: CL.lid,
-               seamRef: CL.seam
-             }), (0, vr.jsx)("div", {
-               className: "GiftOpeningRing",
-               ref: CL.ring
-             })]
-           }), (0, vr.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: CL.canvas
-           }), (0, vr.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: CL.flash
-           }), RL && (0, vr.jsxs)("div", {
-             className: "GiftOpeningTitle",
- ... (22 more removed lines; see GitHub link above)
+               qU = `home|${oU.ownerName}|${oU.houseName}`;
+             return null === oU.houseName ? {
+               key: qU,
+               name: yU,
+               eyebrow: null
+             } : {
+               key: qU,
+               name: oU.houseName,
+               eyebrow: yU
```

#### 65. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1181-L1196` → after: `L6231-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6231-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6231-L6284) · [Before (L1181-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1181-L1196)

```diff
-           }), NL && (0, vr.jsxs)(Nr.e, {
-             className: "GiftOpeningSkip",
-             onClick: kL,
-             children: [tr("giftOpening:skip"), " ", (0, vr.jsx)(yr.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === Jr && (0, vr.jsx)(Er, {
-             gift: wr,
-             preview: cr,
-             analyticsValue: nr,
-             onReplay: () => {
-               Ir(dr + 1)
-             },
-             onClose: bL
-           })]
-         })
+           }
+           case "hudSpleef":
+             return {
+               key: "spleef", name: UU("greenvilleGame:placeSpleef"), eyebrow: null
+             }
+         }
+       }(DU, mU, CU, FU, pU), sU = lU ? lU.key : null;
+       if ((0, RU.useLayoutEffect)((() => {
+           var UU, oU, yU, qU;
+           if (null === sU) return null === (yU = TU.current) || void 0 === yU || yU.cancel(), void(null === (qU = hU.current) || void 0 === qU || qU.cancel());
+           if (kU.current === sU) return;
+           if (kU.current = sU, VU) return;
+           const RU = (0, nU.d)();
+           null === (UU = TU.current) || void 0 === UU || UU.cancel(), TU.current = MU.current.animate(RU ? gD : tD, {
+             duration: RU ? 400 : 2200
+           }), null === (oU = hU.current) || void 0 === oU || oU.cancel(), !RU && ZU.current && (hU.current = ZU.current.animate(function(UU) {
+ ... (38 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1209-L1212` → after: `L6289-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6289-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6289-L6409) · [Before (L1209-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1209-L1212)

```diff
-       var Lr;
-       return {
-         ...br.store,
-         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
+       let {
+         title: oU,
+         tagRef: yU,
+         job: qU,
+         home: RU,
+         sewers: DU
+       } = UU;
+       return (0, eU.jsxs)("div", {
+         ref: yU,
+         className: pU()("GreenvillePlaceTag", {
+           Sewers: DU
+         }),
+         role: "status",
+         children: [null !== oU.eyebrow && (0, eU.jsx)("span", {
+           className: "GreenvillePlaceTagEyebrow",
+           children: oU.eyebrow
+ ... (105 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1215-L1225` → after: `L6412-L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6412-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6412-L6439) · [Before (L1215-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1215-L1225)

```diff
-     const Kr = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Cr = {
-         ...Kr,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
+ 
+     function SD(UU) {
+       let {
+         home: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, GU.J)();
+       return oU.pvp || oU.parkour || !oU.visitorsAllowed ? (0, eU.jsxs)("div", {
+         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
+         children: [oU.pvp && (0, eU.jsx)("span", {
+           className: "GreenvillePlaceChip Danger",
+           children: yU("greenvilleGame:houseChipPvp")
+         }), oU.parkour && (0, eU.jsx)("span", {
+           className: "GreenvillePlaceChip",
+           children: yU("greenvilleGame:houseChipParkour")
+ ... (12 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1227-L1232` → after: `L6441-L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6441-L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6441-L6443) · [Before (L1227-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1227-L1232)

```diff
-         player: Kr,
-         store: Cr,
-         showcase: {
-           ...Cr,
-           target: [0, 1.9, 0]
-         }
+         card: null,
+         picker: null,
+         homeMarker: !1
```

#### 69. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1235-L1238` → after: `L6446-L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6446-L6447) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1235-L1238)

```diff
-     function kr(rr, Lr) {
-       rr instanceof Promise ? rr.then(Lr).catch((rr => {
-         console.error("Couldn't open the preview", rr)
-       })) : Lr(rr)
+     function cD(UU) {
+       return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
```

#### 70. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1241-L1255` → after: `L6450-L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6450-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6450-L6512) · [Before (L1241-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1241-L1255)

```diff
-       constructor(rr) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
-           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
-         }))
-       }
-       show(rr) {
-         var Lr;
-         this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
-       }
-       resize(rr, Lr) {
-         var tr;
-         this.size = {
-           width: rr,
-           height: Lr
-         }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
+       constructor(UU, oU, yU, qU, RU) {
+         this.markers = UU, this.MT = oU, this.send = yU, this.celebrate = qU, this.nav = RU, this.view = WD, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
+           this.press({
+             tutorialAction: "go",
+             tutorialPlace: null
+           })
+         }, this.goTo = UU => {
+           this.press({
+             tutorialAction: "go",
+             tutorialPlace: UU
+           })
+         }, this.skip = UU => {
+           this.press({
+             tutorialAction: "skip",
+             tutorialOwner: UU
+           })
+ ... (47 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1257-L1259` → after: `L6514-L6515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6514-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6514-L6515) · [Before (L1257-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1257-L1259)

```diff
-       close() {
-         var rr;
-         this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
+       getView() {
+         return this.view
```

#### 72. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1261-L1266` → after: `L6517-L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6517-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6517-L6582) · [Before (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1261-L1266)

```diff
-     }
-     class Rr {
-       constructor(rr) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
-           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
-         }))
+       HT(UU) {
+         switch (UU[0]) {
+           case "tutCard": {
+             const [, oU, yU, qU, RU, DU, VU, kU, MU] = UU;
+             this.setCard({
+               kind: "step",
+               owner: oU,
+               lineKey: yU,
+               byDevice: qU,
+               count: RU,
+               goal: DU,
+               action: VU,
+               target: kU && {
+                 x: kU[0],
+                 y: kU[1],
+                 z: kU[2],
+ ... (50 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1268-L1269` → after: `L6584-L6586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6584-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6584-L6586) · [Before (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1268-L1269)

```diff
-       get dev() {
-         return this.opened.dev
+       getTarget() {
+         const UU = this.view.card;
+         return "step" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.target : null
```

#### 74. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1271-L1273` → after: `L6588-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6588-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6588-L6592) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1271-L1273)

```diff
-       isReady() {
-         var rr, Lr;
-         return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
+       getShownHome() {
+         if (!this.view.homeMarker) return null;
+         const UU = this.nav.getHomeGate(),
+           oU = this.getTarget();
+         return null === UU || oU && Math.hypot(oU.x - UU[0], oU.z - UU[1]) < 12 ? null : UU
```

#### 75. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1275-L1277` → after: `L6594-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6594-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6594-L6599) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1275-L1277)

```diff
-       setCosmetic(rr, Lr) {
-         var tr;
-         null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
+       frame(UU, oU) {
+         if (this.markers.setRender(UU), !this.markers.hasMarkers()) return;
+         const yU = this.getTarget();
+         yU && this.markers.update(uD, yU.x, yU.y + 1, yU.z, oU);
+         const qU = oU && this.getShownHome();
+         qU && this.markers.update(XD, qU[0], 2, qU[1], oU)
```

#### 76. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1279-L1281` → after: `L6601-L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6601-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6601-L6602) · [Before (L1279-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1279-L1281)

```diff
-       setNametag(rr) {
-         var Lr;
-         null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
+       dispose() {
+         this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
```

#### 77. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1283-L1285` → after: `L6604-L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6604-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6604-L6613) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1283-L1285)

```diff
-       playEmote(rr) {
-         var Lr;
-         null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
+       setCard(UU) {
+         cD(UU) !== cD(this.view.card) && this.forgetPresses(), this.set({
+           ...this.view,
+           card: UU
+         });
+         const oU = this.getTarget();
+         this.nav.setGoal(oU && {
+           x: oU.x,
+           z: oU.z
+         })
```

#### 78. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1287-L1289` → after: `L6615-L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6615-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6615-L6616) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1287-L1289)

```diff
-       setOrbit(rr) {
-         var Lr;
-         null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
+       set(UU) {
+         this.view = UU, this.MT(UU)
```

#### 79. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1291-L1293` → after: `L6618-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6618-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6618-L6622) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1291-L1293)

```diff
-       resetCamera() {
-         var rr;
-         null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
+       press(UU) {
+         const oU = JSON.stringify(UU);
+         this.pressed.has(oU) || (this.pressed.set(oU, setTimeout((() => {
+           this.pressed.delete(oU)
+         }), 3e3)), this.send(UU))
```

#### 80. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1295-L1297` → after: `L6624-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6624-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6624-L6626) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1295-L1297)

```diff
-       async untilDrawn(rr) {
-         var Lr;
-         await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
+       forgetPresses() {
+         for (const UU of this.pressed.values()) clearTimeout(UU);
+         this.pressed.clear()
```

#### 81. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1299-L1301` → after: `L6628-L6629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6628-L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6628-L6629) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1299-L1301)

```diff
-       resize() {
-         for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
-         this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
+       dropPickerPresses() {
+         this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
```

#### 82. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1303` → after: `L6631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6631) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1303)

```diff
-       close() {
+       getLatestHouse() {
```

#### 83. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1305` → after: `L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6633) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1305)

```diff
-         this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
+         return null !== (UU = this.tries.getPending().at(-1)) && void 0 !== UU ? UU : this.confirmedHouse
```

#### 84. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1308-L1339` → after: `L6636-L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6636-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6636-L6662) · [Before (L1308-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1308-L1339)

```diff
-     const Nr = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(rr) {
-         this.host = rr
-       }
-       setDefaultHost(rr) {
-         this.makeDefault = rr
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (16 more removed lines; see GitHub link above)
+     const fD = "GreenvilleHousePickerTitle";
+ 
+     function UV() {}
+ 
+     function oV(UU) {
+       let {
+         controller: oU
+       } = UU;
+       (0, KU.l)(dD, null);
+       const yU = oU.getView().picker;
+       return (0, eU.jsx)(Fo.e, {
+         show: null !== yU,
+         forcePointerUnlock: null !== yU,
+         close: UV,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+ ... (11 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1341-L1357` → after: `L6664-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6664-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6664-L6718) · [Before (L1341-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1341-L1357)

```diff
-   },
-   36010: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr.e,
-       g: () => pr.g,
-       i: () => pr.k
-     });
-     var pr = tr(36017);
-     class sr {
-       constructor(rr) {
-         this.load = rr, this.loaded = null, this.loading = null
-       }
-       run(rr) {
-         return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
-           throw this.loading = null, rr
-         })), this.loading.then(rr))
- ... (1 more removed lines; see GitHub link above)
+ 
+     function yV(UU) {
+       let {
+         picker: oU,
+         controller: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, GU.J)();
+       return (0, eU.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": fD,
+         children: [(0, eU.jsx)("h2", {
+           id: fD,
+ ... (39 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1359-L1374` → after: `L6720-L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6720-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6720-L6804) · [Before (L1359-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1359-L1374)

```diff
-     class Kr {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
-       }
-       openMob(rr) {
-         return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
-       }
-       openPet(rr) {
-         return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
-       }
-       openMobLineup(rr) {
-         return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
-       }
-       openCharacter(rr, Lr) {
-         return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
-       }
+     var qV = yU(41421);
+     const RV = {
+       farm: "farming",
+       lumberMill: "woodcutting",
+       quarry: "mining",
+       marketStreet: "market",
+       demolitionYard: "demolition"
+     };
+ 
+     function DV(UU) {
+       let {
+         controller: oU,
+         hud: yU
+       } = UU;
+       (0, KU.l)(dD, null);
+       const qU = oU.getView().card;
+ ... (69 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1389` → after: `L6808-L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6808-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6808-L6850) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1389)

```diff
-       return rr === (0, sr.g)().BX ? (0, sr.g)().EX : rr
+       let {
+         card: oU,
+         controller: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, GU.J)();
+       return (0, eU.jsxs)(ZV, {
+         heading: (0, eU.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+           children: qU("greenvilleGame:tutJobsTitle")
+         }),
+         children: [(0, eU.jsx)("ul", {
+           className: "GreenvilleTutorialCardJobs",
+           children: oU.places.map((UU => (0, eU.jsxs)("li", {
+             className: "GreenvilleTutorialCardJob",
+ ... (27 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1392-L1394` → after: `L6853-L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6853-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6853-L6868) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1392-L1394)

```diff
-     function Cr(rr, Lr) {
-       const tr = Kr(Lr);
-       return String(tr) === String(rr.EX) ? rr.EX : tr
+     function MV(UU) {
+       let {
+         owner: oU,
+         controller: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, GU.J)();
+       return (0, eU.jsx)(mo.g, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: () => {
+           yU.skip(oU)
+         },
+         children: qU("guide" === oU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       })
```

#### 89. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L1398` → after: `L6872-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6872-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/241.js#L6872-L6900) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/241.js#L1398)

```diff
-       return !(0, pr.R)(rr) && Kr(rr) === (0, sr.g)().EX
+       let {
+         heading: oU,
+         compactAction: yU,
+         children: qU
+       } = UU;
+       const DU = (0, qV.d)(),
+         [VU, kU] = (0, RU.useState)(!1),
+         MU = DU && !VU;
+       return (0, eU.jsxs)("div", {
+         className: pU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
+           Compact: MU
+         }),
+         children: [(0, eU.jsxs)("div", {
+           className: "GreenvilleTutorialCardHead",
+           children: [DU && (0, eU.jsxs)("button", {
+             type: "button",
+ ... (13 more added lines; see GitHub link above)
```
