# Changed — Bundle Modifications Report (Part 018 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `18 / 79` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (406 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 339. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16145-L16146` → after: `L14574-L14578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14574-L14578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14574-L14578) · [Before (L16145-L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16145-L16146)

```diff
-       dispose() {
-         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = SZ, this.Jb = 0, this.QS = null, this.expr … [truncated]
+       _isXmlnsDecl(UU, oU) {
+         if (UU) return UU === fV.Xmlns;
+         const yU = oU.length,
+           qU = fV.Xmlns.length;
+         return yU >= qU && (oU.startsWith(fV.Xmlns) && (oU.length == qU || oU[qU] == fV.Semicolon))
```

#### 340. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16148-L16162` → after: `L14580-L14584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14580-L14584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14580-L14584) · [Before (L16148-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16148-L16162)

```diff
-       readAfloat(rr, Lr, tr) {
-         if (null === tr || 0 === Lr || !br() || !CZ(this.resolve(rr, Lr).rootName)) return !1;
-         const pr = `${tr[0]},${tr[1]},${tr[2]},${Lr}`,
-           sr = performance.now();
-         return pr === this.afloatKey && sr - this.afloatAt < BZ ? this.afloat : (this.afloatKey = pr, this.afloatAt = sr, function(rr, Lr) {
-           for (const [tr, pr, sr] of KZ) {
-             const Kr = Lr(rr[0] + tr, rr[1] + pr, rr[2] + sr);
-             if (void 0 === Kr || null !== Kr && !CZ(Kr)) return !1
-           }
-           return !0
-         }(tr, ((Lr, tr, pr) => function(rr, Lr, tr, pr) {
-           if (!rr.isBlockInLoadedChunk(Lr, tr, pr)) return;
-           const sr = rr.getBlockId(Lr, tr, pr);
-           return 0 === sr ? null : rr.getMetaInfo(sr).rootName
-         }(rr, Lr, tr, pr))))
+       _registerNamespace(UU, oU, yU) {
+         if (oU === fV.Xml || oU === fV.Xmlns) throw new Error(`reserved prefix '${oU}'`);
+         const qU = UU.prefix2ns.get(oU);
+         if (qU && qU !== yU) throw new Error(`prefix '${oU}' already bound to a different namespace`);
+         UU.ns2prefix.get(yU) || UU.ns2prefix.set(yU, oU), UU.prefix2ns.set(oU, yU)
```

#### 341. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16164-L16192` → after: `L14586-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14586-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14586-L14590) · [Before (L16164-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16164-L16192)

```diff
-       liveMoved(rr) {
-         var Lr;
-         const {
-           livePos: tr
-         } = this;
-         return null === rr || rr[0] !== tr[0] || rr[1] !== tr[1] || rr[2] !== tr[2] || (null === (Lr = this.live) || void 0 === Lr ? void 0 : Lr.version()) !== this.liveVersion
-       }
-       updatePlan(rr) {
-         const Lr = null === rr ? "" : rr.join(","),
-           tr = performance.now();
-         if (Lr === this.planPos && tr - this.planMs < 250) return !1;
-         this.planPos = Lr, this.planMs = tr;
-         const pr = null === rr ? null : this.planAt([rr[0], rr[1], rr[2]]),
-           sr = !XB(pr, this.plan);
-         return this.plan = pr, sr
-       }
- ... (13 more removed lines; see GitHub link above)
+       _allocPrefix(UU) {
+         let oU = 1;
+         for (;;) {
+           const yU = "ns" + oU++;
+           if (!UU.prefix2ns.has(yU)) return yU
```

#### 342. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16196-L16237` → after: `L14593-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14593-L14598) · [Before (L16196-L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16196-L16237)

```diff
-       hanging(rr) {
-         let {
-           info: Lr,
-           rootName: tr
-         } = rr;
-         if (null === Lr) return null;
-         let pr = this.afloatByRoot.get(tr);
-         return void 0 === pr && (pr = {
-           ...Lr,
-           detail: `${RZ}lookOreAfloat`,
-           detailItem: null
-         }, this.afloatByRoot.set(tr, pr)), pr
-       }
-       rowsOf(rr, Lr) {
-         if (null === Lr) return kZ;
-         const tr = `${rr}|${Lr}`;
- ... (26 more removed lines; see GitHub link above)
+       _ensurePrefixDeclared(UU, oU) {
+         const yU = this._lookupPrefix(oU);
+         if (yU) return yU;
+         if (UU.closed) throw new Error(`can not declare namespace after start tag closed for <${UU.name}>`);
+         const qU = this._allocPrefix(UU);
+         return this._writeAttStr(`${fV.Xmlns}:${qU}`, oU), this._registerNamespace(UU, qU, oU), qU
```

#### 343. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16239-L16258` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14600-L14601) · [Before (L16239-L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16239-L16258)

```diff
-       resolve(rr, Lr) {
-         const {
-           rootId: tr,
-           rootName: pr
-         } = rr.getMetaInfo(Lr), sr = (0, Bt.i)(pr) ? Lr : tr;
-         let Kr = this.byRootId.get(sr);
-         const Cr = br();
-         if (void 0 === Kr || Kr.nuclear !== Cr) {
-           var kr;
-           const tr = function(rr) {
-             return Jp(LZ, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr)
-           }(pr, rr.blockIdToBlockName(Lr));
-           Kr = {
-             info: tr,
-             rootName: pr,
-             live: null !== tr && !0 === (null === (kr = this.live) || void 0 === kr ? void 0 : kr.handles(pr)),
- ... (4 more removed lines; see GitHub link above)
+       _closeOpenTagIfNeeded(UU) {
+         UU.closed || (this._w.write(fV.CloseTag), UU.closed = !0)
```

#### 344. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16261-L16384` → after: `L14604-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14604-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14604-L14608) · [Before (L16261-L16384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16261-L16384)

```diff
-     const BZ = 500;
-     const aZ = (0, pr.memo)((function(rr) {
-       var Lr, tr;
-       let {
-         store: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Hs.z)(), [Cr, br] = (0, pr.useState)((() => sr.get()));
-       (0, pr.useEffect)((() => (br(sr.get()), sr.subscribe((() => {
-         br(sr.get())
-       })))), [sr]);
-       const {
-         openInGameMenuName: kr,
-         openEverythingMenuName: Sr,
-         isTouchScreen: Rr
- ... (108 more removed lines; see GitHub link above)
+     yk.Context = class {
+       constructor(UU, oU) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = oU
+       }
+     };
```

#### 345. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16387-L16457` → after: `L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14611) · [Before (L16387-L16457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16387-L16457)

```diff
-         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
-       }
-       index(rr) {
-         this.indexed = !0;
-         for (const Lr of HL)
-           for (const tr of wZ(Lr)) {
-             const Lr = rr.blockNameToBlockId(tr, !0),
-               pr = gZ(tr);
-             null !== Lr && pr.length > 0 && (this.offsetsList.push(pr), this.offsetsIndexById[Lr] = this.offsetsList.length)
-           }
-       }
-       onAfterRender(rr, Lr) {
-         this.indexed || this.index(rr);
-         const tr = performance.now();
-         if (tr - this.lastCheckMs < 100) return;
-         this.lastCheckMs = tr, this.checks++;
- ... (55 more removed lines; see GitHub link above)
+         this.count = 0, this._chunks = []
```

#### 346. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16459-L16514` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14613-L14617) · [Before (L16459-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16459-L16514)

```diff
-       scan(rr, Lr, tr) {
-         let [pr, sr, Kr] = tr;
-         const Cr = yB.i.EN,
-           br = this.hits;
-         br.length = 0;
-         const kr = rr.scanBlocks(pr, sr, Kr, pr + Cr, sr + Cr, Kr + Cr, this.offsetsIndexById, br),
-           Sr = [];
-         for (let Rr = 0; Rr < br.length; Rr += 4) Sr.push({
-           pos: [br[Rr], br[Rr + 1], br[Rr + 2]],
-           offsets: this.offsetsList[this.offsetsIndexById[br[Rr + 3]] - 1]
-         });
-         return Lr.machines = Sr, Lr.cellChunks = function(rr, Lr) {
-           const tr = new Set,
-             pr = [];
-           for (const {
-               pos: sr,
- ... (40 more removed lines; see GitHub link above)
+       write() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (0 === oU.length) return this;
+         const qU = oU.join("");
+         return this._chunks.push(qU), this.count += qU.length, this
```

#### 347. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16516-L16527` → after: `L14619-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14619-L14620) · [Before (L16516-L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16516-L16527)

```diff
-       build(rr, Lr, tr) {
-         const pr = Lr[0],
-           sr = [],
-           Kr = [];
-         for (const [Cr, br, kr] of Lr)(0, eZ.e)(sr, Kr, [Cr - pr[0] + .5, br - pr[1] + .5, kr - pr[2] + .5], cZ, tr);
-         return rr.createGameMesh({
-           positions: sr,
-           indices: Kr
-         }, {
-           rgb: tr ? fZ : lZ,
-           alpha: .4
-         }, pr)
+       toString() {
+         return this._chunks.join("")
```

#### 348. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16529-L16531` → after: `L14622-L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14622-L14623) · [Before (L16529-L16531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16529-L16531)

```diff
-       clearMeshes(rr) {
-         for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
-         this.meshes = []
+       clear() {
+         this._chunks = [], this.count = 0
```

#### 349. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16556-L16558` → after: `L14627-L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14627-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14627-L14629) · [Before (L16556-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16556-L16558)

```diff
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YZ;
-         this.style = rr, this.particles = null, this.points = new Float32Array(800), this.budget = EZ, this.lastMs = 0
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = UU, this._opts = oU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
```

#### 350. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16560-L16561` → after: `L14631-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14631-L14638) · [Before (L16560-L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16560-L16561)

```diff
-       static blade() {
-         return new nZ(FZ)
+       write() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (0 === oU.length) return this;
+         const qU = oU.join("");
+         if (0 === qU.length) return this;
+         this._pending += qU, this._pendingChars += qU.length;
+         const RU = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= RU && this.flush(), this
```

#### 351. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16563-L16565` → after: `L14640-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14640-L14643) · [Before (L16563-L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16563-L16565)

```diff
-       Ve(rr, Lr) {
-         const tr = Math.min(Lr.arcStruck, Lr.arcPoints.length);
-         this.draw(rr, [Lr.arcFrom, ...Lr.arcPoints], Lr.arcPoints.slice(0, tr))
+       flush() {
+         if (0 === this._pendingChars) return this;
+         const UU = this._encoder.encode(this._pending);
+         return this._sink.push(UU), this.count += UU.length, this._pending = "", this._pendingChars = 0, this
```

#### 352. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16567-L16573` → after: `L14645-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14645-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14645-L14674) · [Before (L16567-L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16567-L16573)

```diff
-       onBlade(rr, Lr) {
-         const [tr, pr, sr] = Lr.bladeCentre, [Kr, Cr] = Lr.bladeFacing, br = tr - 1.5 * Kr, kr = sr - 1.5 * Cr, Sr = Math.atan2(Cr, Kr), Rr = [];
-         for (let Nr = 0; Nr <= 8; Nr++) {
-           const rr = Sr - iZ / 2 + iZ * Nr / 8;
-           Rr.push([br + 2.5 * Math.cos(rr), pr, kr + 2.5 * Math.sin(rr)])
-         }
-         this.draw(rr, Rr, Lr.bladeStruck)
+       finish() {
+         this.flush(), this._sink.push(new Uint8Array(0), !0)
+       }
+       clear() {
+         this._pending = "", this._pendingChars = 0, this.count = 0
+       }
+     }
+     const Dk = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       Vk = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var kk, Mk;
+     ! function(UU) {
+       UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
+     }(kk || (kk = {})),
+     function(UU) {
+       UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
+     }(Mk || (Mk = {}));
+ ... (14 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16575-L16577` → after: `L14676-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14676-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14676-L14677) · [Before (L16575-L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16575-L16577)

```diff
-       dispose() {
-         var rr;
-         null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
+       static IsThreeDimModel(UU) {
+         return UU === wk.ThreeDimModel
```

#### 354. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16579-L16600` → after: `L14679-L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14679-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14679-L14690) · [Before (L16579-L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16579-L16600)

```diff
-       draw(rr, Lr, tr) {
-         if (!rr.particlesEnabled() || Lr.length < 2) return;
-         const pr = performance.now();
-         this.budget = Math.min(EZ, this.budget + (pr - this.lastMs) / 1e3 * EZ), this.lastMs = pr;
-         const sr = [];
-         let Kr = 0,
-           Cr = Lr[0];
-         for (const Zr of Lr.slice(1)) {
-           const rr = Math.min(48, Math.round(Math.hypot(Zr[0] - Cr[0], Zr[1] - Cr[1], Zr[2] - Cr[2]) * this.style.perBlock));
-           sr.push([Cr, Zr, rr]), Kr += rr, Cr = Zr
-         }
-         const br = tr.length;
-         Kr += 10 * br;
-         const kr = Kr > this.budget ? this.budget / Kr : 1;
-         if (0 === Kr || kr * Kr < 1) return;
-         const Sr = Lr[0],
- ... (6 more removed lines; see GitHub link above)
+     }
+     wk.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", wk.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", wk.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", wk.MustPre … [truncated]
+     let Kk = (() => {
+         let UU, oU, yU = [bV({
+             ns: Zk,
+             name: "Types"
+           })],
+           qU = [];
+         oU = class {
+           constructor() {
+             this.items = []
+           }
```

#### 355. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16602-L16609` → after: `L14692-L14720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14692-L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14692-L14720) · [Before (L16602-L16609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16602-L16609)

```diff
-         sr.forEach(((rr, Lr) => {
-           let [tr, pr, sr] = rr;
-           const Kr = Math.min(Math.floor(sr * kr), EZ - Br),
-             Cr = Math.hypot(pr[0] - tr[0], pr[1] - tr[1], pr[2] - tr[2]),
-             br = 0 === Lr && Cr > 0 ? Math.min(.5, .1 * Cr) / Cr : 0;
-           for (let kr = 0; kr < Kr; kr++) {
-             const rr = br + (kr + .5) / Kr * (1 - br);
-             ar(tr[0] + (pr[0] - tr[0]) * rr, tr[1] + (pr[1] - tr[1]) * rr, tr[2] + (pr[2] - tr[2]) * rr, .15)
+         return (0, OU.m)(oU, "ThreeMfContentTypes"), (() => {
+           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, OU.g)(null, UU = {
+             value: oU
+           }, yU, {
+             kind: "class",
+             name: oU.name,
+             metadata: RU
+           }, null, qU), oU = UU.value, RU && Object.defineProperty(oU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: RU
+           }), (0, OU.j)(oU, qU)
+         })(), oU
+       })(),
+ ... (13 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16611-L16638` → after: `L14722-L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14722-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14722-L14783) · [Before (L16611-L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16611-L16638)

```diff
-         }));
-         const er = Math.floor(10 * kr);
-         for (let Zr = 0; Zr < br; Zr++) {
-           const [rr, Lr, pr] = tr[Zr];
-           for (let tr = 0; tr < er && Br < EZ; tr++) ar(rr, Lr, pr, 2.5)
-         }
-         this.budget -= Br, this.particles ??= rr.createParticles(function(rr) {
-           const [Lr, tr] = rr.colours;
-           return {
-             texture: "square_particle",
-             Ky: 400,
-             minLifeTime: rr.life[0] / HZ,
-             maxLifeTime: rr.life[1] / HZ,
-             minSize: rr.size[0],
-             maxSize: rr.size[1],
-             minEmitPower: 1,
- ... (12 more removed lines; see GitHub link above)
+         };
+         return (0, OU.m)(oU, "ThreeMfContentType"), (() => {
+           const nU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           yU = [NV({
+             name: {
+               ns: Zk,
+               name: "Extension"
+             }
+           })], qU = [NV({
+             name: {
+               ns: Zk,
+               name: "ContentType"
+             }
+           })], (0, OU.g)(null, null, yU, {
+             kind: "field",
+             name: "ext",
+ ... (46 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16640-L16653` → after: `L14785-L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14785-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14785-L14879) · [Before (L16640-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16640-L16653)

```diff
-         }(this.style), {
-           pos: Sr
-         }), this.particles.emitPoints(Sr, qr, Br)
-       }
-     }
-     const DZ = new Set(["Sky Spring"]);
- 
-     function TZ(rr, Lr, tr) {
-       const pr = rr.split("|")[0];
-       return "Air" !== Lr || tr || ! function(rr) {
-         const Lr = rr.split("|")[0];
-         return void 0 !== Ct[Lr] || DZ.has(Lr)
-       }(pr) ? null : rr
-     }
+         };
+         return (0, OU.m)(oU, "ThreeMfRelationships"), (() => {
+           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, OU.g)(null, UU = {
+             value: oU
+           }, yU, {
+             kind: "class",
+             name: oU.name,
+             metadata: RU
+           }, null, qU), oU = UU.value, RU && Object.defineProperty(oU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: RU
+           }), (0, OU.j)(oU, qU)
+         })(), oU
+ ... (79 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16655-L16660` → after: `L14881-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14881-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14881-L14882) · [Before (L16655-L16660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16655-L16660)

```diff
-       constructor() {
-         this.lastTapAt = -1 / 0
-       }
-       isNewPress(rr) {
-         const Lr = rr - this.lastTapAt >= 300;
-         return this.lastTapAt = rr, Lr
+       constructor(UU, oU, yU) {
+         this.contentTypes = UU, this.relationships = oU, this.model = yU
```

#### 359. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16664-L16665` → after: `L14886-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14886-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14886-L14887) · [Before (L16664-L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16664-L16665)

```diff
-       constructor() {
-         this.presses = new JZ, this.predicted = null
+       static Zero() {
+         return new rk([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
```

#### 360. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16667-L16672` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14889-L14890) · [Before (L16667-L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16667-L16672)

```diff
-       tap(rr, Lr) {
-         const tr = this.presses.isNewPress(Lr);
-         return tr && (this.predicted = {
-           station: rr,
-           at: Lr
-         }), tr
+       constructor(UU) {
+         this.values = UU
```

#### 361. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16674-L16676` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14892-L14893) · [Before (L16674-L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16674-L16676)

```diff
-       consumeServerOpen(rr, Lr) {
-         const tr = this.predicted;
-         return !(null === tr || tr.station !== rr || Lr - tr.at > 2e3) && (this.predicted = null, !0)
+       toString() {
+         return this.values.join(" ")
```

#### 362. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16680-L16681` → after: `L14897-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14897-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14897-L14898) · [Before (L16680-L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16680-L16681)

```diff
-       constructor() {
-         this.thrustAt = -1 / 0
+       constructor(UU) {
+         this.o = UU, this._f = new uV(UU)
```

#### 363. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16683-L16684` → after: `L14900-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14900-L14901) · [Before (L16683-L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16683-L16684)

```diff
-       lit(rr, Lr) {
-         return rr && (this.thrustAt = Lr), Lr - this.thrustAt < 200
+       toString(UU) {
+         return UU.values.map((UU => this._f.toString(UU))).join(" ")
```

#### 364. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16687-L16711` → after: `L14904-L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14904-L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14904-L15868) · [Before (L16687-L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16687-L16711)

```diff
-     const oZ = [.1, .05, .1],
-       OZ = {
-         texture: "effect_5",
-         Ky: Math.ceil(48),
-         minLifeTime: .35,
-         maxLifeTime: .8,
-         minEmitPower: 1,
-         maxEmitPower: 2,
-         minSize: .2,
-         maxSize: .45,
-         emitRate: 0,
-         gravity: [0, -2, 0],
-         dir1: [-.15, -1, -.15],
-         dir2: [.15, -1, .15],
-         colorGradients: [{
-           timeFraction: 0,
- ... (9 more removed lines; see GitHub link above)
+     let Ok = (() => {
+         let UU, oU, yU, qU, RU, DU = [bV({
+             ns: Dk,
+             name: "model"
+           })],
+           VU = [],
+           kU = [],
+           MU = [],
+           ZU = [],
+           nU = [],
+           TU = [],
+           hU = [];
+         oU = class {
+           constructor() {
+             this.unit = (0, OU.j)(this, kU, kk.millimeter), this.requiredextensions = ((0, OU.j)(this, MU), (0, OU.j)(this, ZU, void 0)), this.recommendedextensions = ((0, OU.j)(this, nU), (0, OU.j)(this, TU, void 0)), this.metadata = (0, OU.j)(this, hU)
+           }
+ ... (949 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16713-L16714` → after: `L15870-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15870-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15870-L15871) · [Before (L16713-L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16713-L16714)

```diff
-       constructor() {
-         this.flames = new Map, this.lit = new Set, this.hold = new PZ, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
+       constructor(UU, oU) {
+         this._object = new Qk(UU, oU)
```

#### 366. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16716-L16717` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15873-L15874) · [Before (L16716-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16716-L16717)

```diff
-       Ve(rr, Lr) {
-         for (const [tr, pr] of Lr.baf2JetFlames) rr.isLocalPlayer(tr) || (pr ? this.lit.add(tr) : this.lit.delete(tr))
+       withName(UU) {
+         return this._object.name = UU, this
```

#### 367. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16719-L16724` → after: `L15876-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15876-L15877) · [Before (L16719-L16724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16719-L16724)

```diff
-       onAfterRender(rr, Lr) {
-         const tr = performance.now(),
-           pr = this.hold.lit(this.selfThrusting(rr, Lr), tr);
-         for (const [sr, Kr] of this.flames)(sr === Lr ? pr : this.lit.has(sr)) || this.setEmitting(Kr, !1), sr === Lr || rr.getPositionView(sr) ? !Kr.emitting && tr - Kr.offAt >= 1300 && (Kr.particles.stop(), this.flames.delete(sr)) : (Kr.particles.dispose(), this.flames.delete(s … [truncated]
-         pr && this.draw(rr, Lr, Lr);
-         for (const sr of this.lit) this.draw(rr, Lr, sr)
+       withThumbnail(UU) {
+         return this._object.thumbnail = UU, this
```

#### 368. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16726-L16728` → after: `L15879-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15879-L15881) · [Before (L16726-L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16726-L16728)

```diff
-       dispose() {
-         for (const rr of this.flames.values()) rr.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       withProperty(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._object.pid = UU, this._object.id = oU, this
```

#### 369. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16730-L16739` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15883-L15884) · [Before (L16730-L16739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16730-L16739)

```diff
-       selfThrusting(rr, Lr) {
-         var tr;
-         const pr = rr.getLocalPlayerMovement();
-         return !!pr && (null !== (sr = {
-           option: null !== (tr = rr.getClientOption(Lr, "jumpHoldThrust")) && void 0 !== tr ? tr : null,
-           jumping: pr.jumpHeld,
-           onGround: pr.onGround,
-           alive: rr.isAlive(Lr)
-         }).option && sr.option.maxUpSpeed >= 0 && sr.jumping && !sr.onGround && sr.alive);
-         var sr
+       build() {
+         return this._object
```

#### 370. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16741-L16753` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15886-L15887) · [Before (L16741-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16741-L16753)

```diff
-       draw(rr, Lr, tr) {
-         var pr, sr;
-         const Kr = this.pos;
-         if (!rr.readDrawnPosition(tr, Kr)) return;
-         const Cr = rr.readDrawnPosition(Lr, this.camera) ? this.camera : Kr;
-         if (!((Kr[0] - Cr[0]) ** 2 + (Kr[1] - Cr[1]) ** 2 + (Kr[2] - Cr[2]) ** 2 < 1600) || !rr.particlesEnabled()) {
-           const rr = this.flames.get(tr);
-           return void(rr && this.setEmitting(rr, !1))
-         }
-         const br = null !== (pr = this.flames.get(tr)) && void 0 !== pr ? pr : this.create(rr, tr, Kr),
-           kr = null !== (sr = rr.getDrawnHeading(tr)) && void 0 !== sr ? sr : 0,
-           Sr = this.at;
-         Sr[0] = Kr[0] - .35 * Math.sin(kr), Sr[1] = Kr[1] + 1.05, Sr[2] = Kr[2] - .35 * Math.cos(kr), br.particles.moveTo(Sr), this.setEmitting(br, !0)
+       reset(UU, oU) {
+         this._object = new Qk(UU, oU)
```

#### 371. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16755-L16756` → after: `L15889-L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15889-L15892) · [Before (L16755-L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16755-L16756)

```diff
-       setEmitting(rr, Lr) {
-         rr.emitting !== Lr && (rr.emitting = Lr, Lr || (rr.offAt = performance.now()), rr.particles.setEmitRate(Lr ? 60 : 0))
+     }
+     class jk extends Bk {
+       constructor(UU) {
+         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.model), this._object.content = new zk
```

#### 372. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16758-L16767` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15894-L15895) · [Before (L16758-L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16758-L16767)

```diff
-       create(rr, Lr, tr) {
-         const pr = {
-           particles: rr.createParticles(OZ, {
-             pos: tr,
-             half: oZ
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(Lr, pr), pr
+       withComponent(UU, oU) {
+         return this._object.content.component.push(new vk(UU, oU)), this
```

#### 373. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16770-L16792` → after: `L15898-L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15898-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15898-L15926) · [Before (L16770-L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16770-L16792)

```diff
- 
-     function dZ(rr) {
-       return "Reactor Frame" === sp("reactor", rr)
-     }
- 
-     function IZ(rr) {
-       return ot("reactor", rr) && !dZ(rr) && (rr.startsWith("Reactor Glass") || rr.startsWith("Reactor Port"))
-     }
-     const XZ = "baf2Goal";
-     class MZ {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ds.l.subscribe("setDirectionArrow", (rr => {
-           let {
-             id: Lr,
-             position: tr
-           } = rr;
- ... (7 more removed lines; see GitHub link above)
+     class Sk extends Bk {
+       constructor(UU) {
+         super(UU, Mk.model)
+       }
+       withPostProcessHandlers(UU, oU) {
+         return this._vh = UU, this._th = oU, this
+       }
+       withData(UU) {
+         return this._object.content = this._buildMesh(UU), this
+       }
+       withMaterial(UU, oU) {
+         return this._object.pid = UU, this._object.pindex = oU, this
+       }
+       _buildMesh(UU) {
+         const oU = this._buildVertices(UU.positions),
+           yU = this._buildTriangle(UU.indices);
+ ... (13 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16794-L16810` → after: `L15928-L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15928-L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15928-L15936) · [Before (L16794-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16794-L16810)

```diff
-       dispose() {
-         for (const rr of this.subs) Ds.l.unsubscribe(rr)
-       }
-       sideOf(rr, Lr, tr, pr) {
-         const sr = this.goal;
-         if (!sr) return 0;
-         tr - this.checkedAt > 1e3 && (this.checkedAt = tr, this.open = function(rr, Lr) {
-           const [tr, pr, sr] = rr.map(Math.floor);
-           if (!IZ(Lr(tr, pr, sr))) return null;
-           for (const [Kr, Cr] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const rr = Lr(tr + Kr, pr, sr + Cr),
-               br = Lr(tr - Kr, pr, sr - Cr);
-             if (dZ(br) && IZ(rr)) return [Kr, 0, Cr];
- ... (1 more removed lines; see GitHub link above)
+       _buildTriangle(UU) {
+         const oU = new xk;
+         if (UU)
+           for (let yU = 0; yU < UU.length;) {
+             const qU = UU[yU++],
+               RU = UU[yU++],
+               DU = UU[yU++];
+             let VU = new Nk(qU, RU, DU);
+             this._th && (VU = this._th(VU)), oU.triangle.push(VU)
```

#### 375. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16812-L16819` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15938) · [Before (L16812-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16812-L16819)

```diff
-           return null
-         }(sr, ((Lr, tr, pr) => rr.blockIdToBlockName(rr.getBlockId(Lr, tr, pr)))));
-         const Kr = this.open;
-         if (!Kr) return 0;
-         const Cr = pr(sr);
-         if (Math.abs(Cr.x - Lr.x) > .05 || Math.abs(Cr.y - Lr.y) > .05) return 0;
-         const br = pr([sr[0] + Kr[0], sr[1], sr[2] + Kr[2]]).x - Cr.x;
-         return Math.abs(br) < .3 ? 0 : br > 0 ? 1 : -1
+         return oU
```

#### 376. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16823-L16836` → after: `L15942-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15942-L15943) · [Before (L16823-L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16823-L16836)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.vx = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((rr => {
-           for (const Lr of rr) Lr.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Lr.target, Lr.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.oB || this.clear()
-         }, window.addEventListener("resize", this.vx)
-       }
-       onAfterRender(rr, Lr) {
-         var tr;
-         this.api = rr, this.project = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.projectWorldPosToScreenPos) && void 0 !== tr ? tr : null, this.queued || this.oB || (this.queued = !0, queueMicrotask(this.run))
+       constructor(UU) {
+         this._m = new tk(UU)
```

#### 377. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16838-L16843` → after: `L15945-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15945-L15948) · [Before (L16838-L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16838-L16843)

```diff
-       dispose() {
-         this.oB = !0;
-         for (const rr of this.moved.keys()) rr.style.transform = "";
-         this.moved.clear();
-         for (const rr of this.sideLabels.keys()) rr.style.transform = "";
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.vx)
+       withColor(UU, oU) {
+         this._m.base = this._m.base ?? [];
+         let yU = this._m.base.find((oU => oU.name.toLowerCase() === UU.toLowerCase()));
+         return yU ? (yU.displaycolor = this._rgbaToHex(oU), this) : (yU = new gk(UU, this._rgbaToHex(oU)), this._m.base.push(yU), this)
```

#### 378. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16845-L16885` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15950-L15951) · [Before (L16845-L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16845-L16885)

```diff
-       clear() {
-         for (const Kr of this.moved.keys()) Kr.isConnected || this.moved.delete(Kr);
-         for (const Kr of this.sideLabels.keys()) Kr.isConnected || this.sideLabels.delete(Kr);
-         if (0 === this.arrows.length) return;
-         const rr = performance.now(),
-           Lr = rr - this.refreshedAt > 1e3;
-         Lr && (this.refreshedAt = rr, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
-         const tr = this.trackerBox(),
-           pr = this.barsBox(),
-           sr = this.toastBox(Lr);
-         (tr || pr || sr) && Lr && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
-         for (let Kr = 0; Kr < this.arrows.length; Kr++) {
-           const Lr = this.arrows[Kr];
-           this.labelOffsets.set(Lr, this.runLabelAside(Lr, rr));
-           const Cr = (tr ? this.shiftLeftOf(Lr, tr) : 0) || this.shiftOnScreen(Lr),
-             br = Math.min(pr ? this.liftAbove(Lr, pr, Cr) : 0, sr ? this.liftAbove(Lr, sr, Cr) : 0),
- ... (25 more removed lines; see GitHub link above)
+       build() {
+         return this._m
```

#### 379. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16887-L16897` → after: `L15953-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15953-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15953-L15959) · [Before (L16887-L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16887-L16897)

```diff
-       barsBox() {
-         if (this.barsStale) {
-           var rr;
-           this.barsStale = !1;
-           const Lr = null === (rr = this.statBars[0]) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
-           this.bars = Lr && Lr.width > 0 && Lr.height > 0 ? {
-             left: Lr.left,
-             top: Lr.top,
-             right: Lr.right,
-             bottom: Lr.bottom
-           } : null
+       _rgbaToHex(UU) {
+         const oU = UU => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(UU, 1 / 2.2)))),
+           yU = oU(UU.r).toString(16).padStart(2, "0").toUpperCase(),
+           qU = oU(UU.g).toString(16).padStart(2, "0").toUpperCase(),
+           RU = oU(UU.b).toString(16).padStart(2, "0").toUpperCase();
+         if ("number" === typeof UU.a) {
+           return `#${yU}${qU}${RU}${Math.round(Math.min(255,Math.max(0,255*UU.a))).toString(16).padStart(2,"0").toUpperCase()}`
```

#### 380. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16899` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15961) · [Before (L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16899)

```diff
-         return this.bars
+         return `#${yU}${qU}${RU}`
```

#### 381. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16901-L16914` → after: `L15963-L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15963-L15966) · [Before (L16901-L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16901-L16914)

```diff
-       toastBox(rr) {
-         var Lr;
-         const tr = null !== (Lr = this.toasts[0]) && void 0 !== Lr ? Lr : null;
-         if (tr !== this.toastEl || rr && tr) {
-           this.toastEl = tr;
-           const rr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect();
-           this.toast = rr && rr.width > 0 && rr.height > 0 ? {
-             left: rr.left,
-             top: rr.top,
-             right: rr.right,
-             bottom: rr.bottom
-           } : null
-         }
-         return this.toast
+     }
+     class uk {
+       constructor() {
+         this._model = new Ok, this._objects = new Map
```

#### 382. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16916-L16935` → after: `L15968-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15968-L15969) · [Before (L16916-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16916-L16935)

```diff
-       liftAbove(rr, Lr, tr) {
-         var pr;
-         const sr = this.anchorOf(rr);
-         if (!sr) return 0;
-         const Kr = sr.x + tr + (null !== (pr = this.labelOffsets.get(rr)) && void 0 !== pr ? pr : 0),
-           {
-             halfWidth: Cr,
-             labelled: br
-           } = this.extentOf(rr),
-           kr = sr.y + this.em * (br ? 6.2 : 3);
-         return kr < Lr.top - 6 || Kr + Cr < Lr.left - 6 || Kr - Cr > Lr.right + 6 ? 0 : Lr.top - 6 - kr
-       }
-       watch(rr) {
-         var Lr, tr;
-         this.tracker && this.sizes.unobserve(this.tracker), null === (Lr = this.hud) || void 0 === Lr || Lr.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = rr, this.hud = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.closest(". … [truncated]
-           passive: !0
- ... (4 more removed lines; see GitHub link above)
+       withMetaData(UU, oU, yU, qU) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Jk(UU, oU, yU, qU)), this
```

#### 383. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16937-L16956` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15971-L15972) · [Before (L16937-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16937-L16956)

```diff
-       shiftLeftOf(rr, Lr) {
-         var tr;
-         const pr = this.anchorOf(rr);
-         if (!pr) return 0;
-         const {
-           y: sr
-         } = pr, Kr = pr.x + (null !== (tr = this.labelOffsets.get(rr)) && void 0 !== tr ? tr : 0), Cr = this.em, {
-           halfWidth: br,
-           labelled: kr
-         } = this.extentOf(rr), Sr = sr - Cr, Rr = Kr + br;
-         return sr + Cr * (kr ? 6.2 : 3) < Lr.top || Sr > Lr.bottom || Rr < Lr.left - 6 || Kr - br > Lr.right ? 0 : Math.max(Lr.left - 6 - Rr, 6 - (Kr - br))
-       }
-       shiftOnScreen(rr) {
-         var Lr;
-         const tr = this.anchorOf(rr);
-         if (!tr) return 0;
- ... (4 more removed lines; see GitHub link above)
+       withMaterial(UU) {
+         return UU instanceof dk && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new Yk, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
```

#### 384. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16958-L16981` → after: `L15974-L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15974-L15975) · [Before (L16958-L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16958-L16981)

```diff
-       runLabelAside(rr, Lr) {
-         var tr;
-         let pr = null;
-         for (let Cr = 0; Cr < rr.children.length; Cr++) rr.children[Cr].classList.contains("DirectionArrowLabel") && (pr = rr.children[Cr]);
-         if (!pr) return 0;
-         const sr = rr.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(rr) : null,
-           Kr = (sr && this.api ? this.side.sideOf(this.api, {
-             x: sr.x / this.innerWidth * 100,
-             y: sr.y / this.innerHeight * 100
-           }, Lr, this.project) : 0) * this.halfWidthOf(pr);
-         return Kr !== (null !== (tr = this.sideLabels.get(pr)) && void 0 !== tr ? tr : 0) && (pr.style.transform = 0 === Kr ? "" : `translateX(-50%) translateX(${Kr}px)`, 0 === Kr ? this.sideLabels.delete(pr) : this.sideLabels.set(pr, Kr)), Kr
-       }
-       extentOf(rr) {
-         let Lr = this.em,
-           tr = !1;
-         for (let pr = 0; pr < rr.children.length; pr++) {
- ... (8 more removed lines; see GitHub link above)
+       withMesh(UU) {
+         return UU instanceof Sk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
```

#### 385. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16983-L16985` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15977-L15978) · [Before (L16983-L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16983-L16985)

```diff
-       halfWidthOf(rr) {
-         let Lr = this.halfWidths.get(rr);
-         return void 0 === Lr && (Lr = rr.offsetWidth / 2, this.halfWidths.set(rr, Lr), this.sizes.observe(rr), this.labels.add(rr)), Lr
+       withComponents(UU) {
+         return UU instanceof jk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
```

#### 386. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16987-L16988` → after: `L15980-L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15980-L15981) · [Before (L16987-L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16987-L16988)

```diff
-       forgetGoneLabels() {
-         for (const rr of this.labels) rr.isConnected || (this.sizes.unobserve(rr), this.halfWidths.delete(rr), this.labels.delete(rr))
+       withBuild(UU, oU, yU) {
+         return this._model.build = this._model.build ?? new Lk, this._model.build.item?.push(new Ik(UU, oU, yU)), this
```

#### 387. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16990-L17003` → after: `L15983-L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15983-L15984) · [Before (L16990-L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16990-L17003)

```diff
-       anchorOf(rr) {
-         const Lr = rr.style.translate,
-           tr = this.anchors.get(rr);
-         if (tr && tr.translate === Lr && tr.innerWidth === this.innerWidth && tr.innerHeight === this.innerHeight) return tr;
-         const pr = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Lr);
-         if (!pr) return null;
-         const sr = {
-           translate: Lr,
-           x: parseFloat(pr[1]) / 100 * this.innerWidth,
-           y: parseFloat(pr[2]) / 100 * this.innerHeight,
-           innerWidth: this.innerWidth,
-           innerHeight: this.innerHeight
-         };
-         return this.anchors.set(rr, sr), sr
+       withUnit(UU) {
+         return this._model.unit = UU, this
```

#### 388. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17005-L17028` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15986-L15987) · [Before (L17005-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17005-L17028)

```diff
-     }
-     const mZ = "Baf2ArrowText";
- 
-     function GZ(rr, Lr) {
-       const tr = rr.rows.find((rr => rr.current));
-       return nr(rr.tutorial) && null !== tr && void 0 !== tr && tr.item && Ms(tr) && Er(tr.item).includes(Lr) ? tr.item : null
-     }
-     const QZ = new class {
-       constructor(rr) {
-         this.select = rr, this.picks = new Map
-       }
-       open(rr, Lr, tr) {
-         const pr = GZ(Lr, rr);
-         null !== pr && this.iq(rr, pr, tr)
-       }
-       follow(rr, Lr) {
- ... (8 more removed lines; see GitHub link above)
+       reset() {
+         return this._model = new Ok, this._objects = new Map, this
```

#### 389. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17030-L17031` → after: `L15989-L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15989-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15989-L15992) · [Before (L17030-L17031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17030-L17031)

```diff
-       clear() {
-         this.picks.clear()
+       build() {
+         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
+         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
+         return this._model
```

#### 390. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17033-L17037` → after: `L15994-L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15994-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L15994-L16000) · [Before (L17033-L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17033-L17037)

```diff
-       iq(rr, Lr, tr) {
-         this.picks.set(rr, {
-           item: Lr,
-           had: tr(Lr)
-         }), this.select(rr, Lr)
+     }
+     uk.KnownMetaSet = new Set(Ok.KnownMeta.map((UU => UU.toLowerCase())));
+     class Xk {
+       withContentType(UU) {
+         this._cts || (this._cts = new Kk);
+         const oU = this._cts.items;
+         return oU.some((oU => oU.ext === UU.ext && oU.ct === UU.ct)) || oU.push(UU), this
```

#### 391. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17039-L17045` → after: `L16002-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16002-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16002-L16005) · [Before (L17039-L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17039-L17045)

```diff
-     }(Ts.v);
- 
-     function VZ(rr) {
-       return Lr => {
-         let tr = 0;
-         for (const pr of rr.getInventoryItems())(null === pr || void 0 === pr ? void 0 : pr.name) === Lr && (tr += null === pr.amount ? 1 : Math.max(pr.amount, 0));
-         return tr
+       withRelationship(UU) {
+         this._rs || (this._rs = new ek);
+         const oU = this._rs.items;
+         return oU.some((oU => oU.id === UU.id)) || oU.push(UU), this.withContentType(new Fk("rels", Tk.Relationships)), this
```

#### 392. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17047-L17065` → after: `L16007-L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16007-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16007-L16015) · [Before (L17047-L17065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17047-L17065)

```diff
-     }
- 
-     function zZ(rr, Lr, tr, pr) {
-       rr.getClientOption(Lr, "canCraft") && "inventory" !== ws.d.get("openInGameMenuName") && (QZ.open(tr, pr.get(), VZ(rr)), Ds.l.qN("toggleMenu", `inventory|${tr}`))
-     }
-     let UZ = null,
-       rv = !1;
- 
-     function Lv(rr) {
-       const Lr = (0, xK.e)();
-       rr === UZ && Lr === rv || (UZ = rr, rv = Lr, (0, Ts.w)(function(rr, Lr) {
-         const tr = new Map;
-         for (let pr = rr + 1; pr <= sr.length; pr++) {
-           const sr = AK(pr, rr, Lr);
-           if (sr)
-             for (const Lr of Zr(pr).unlocks) tr.set(Lr, {
- ... (3 more removed lines; see GitHub link above)
+       withModel(UU) {
+         return UU instanceof uk && (UU = UU.build()), this._m = UU, this.withContentType(new Fk("model", Tk.Model)), this
+       }
+       build() {
+         if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
+         const UU = `${Pk}${pk}`;
+         if (!this._rs) {
+           const oU = `/${UU}`;
+           this.withRelationship(new lk("rel0", wk.ThreeDimModel, oU))
```

#### 393. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17067-L17073` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16017) · [Before (L17067-L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17067-L17073)

```diff
-         return tr
-       }(rr, Lr)))
-     }
- 
-     function tv() {
-       return (0, Ts.B)(OK(Object.keys(Hr), TK)), () => {
-         (0, Ts.B)([])
+         return new sk(this._cts, this._rs, this._m)
```

#### 394. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17094-L17114` → after: `L16022-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16022-L16058) · [Before (L17094-L17114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17094-L17114)

```diff
-         this.toasts = rr, this.lastAt = -1 / 0
-       }
-       onAltAction(rr, Lr, tr) {
-         const pr = rr.getTargetedBlock();
-         if (!pr || function(rr) {
-             const Lr = rr.split("|")[0];
-             return St(Lr) || null !== lp(Lr) || fr(Lr) || et.d.includes(Lr)
-           }(tr) && !Kv.has(tr.split("|")[0])) return;
-         const sr = rr.csr(Lr);
-         if (!sr || !Kv.has(sr.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
-         const Kr = sr.typeObj.id,
-           [Cr, br, kr] = pr.He,
-           Sr = rr.getBlockId(Cr, br, kr),
-           Rr = Fr.i[Sr];
-         (0 === Sr || null !== Rr && void 0 !== Rr && Rr.oq || null !== Rr && void 0 !== Rr && Rr.canBePlacedOver) && rr.isSolidToPlayerBlockId(Kr) && rr.canModifyBlockAt(Cr, br, kr) && rr.Mpr(Cr, br, kr, Kr) && !rr.Mpr(Cr, br, kr, Kr, Lr) && (this.lastAt = Date.now(), this.toasts … [truncated]
-           baf2ToastText: [(0, Dr.ze)({
- ... (5 more removed lines; see GitHub link above)
+         this._o = UU
+       }
+       get options() {
+         return this._o
+       }
+       async serializeAsync(UU) {
+         const oU = await this.ensureZipLibReadyAsync();
+         if (!oU) return;
+         const yU = oU.Zip,
+           qU = oU.ZipDeflate;
+         if (!yU || !qU) throw new Error("fflate Zip / ZipDeflate not available");
+         const RU = function(UU, oU, yU) {
+           const RU = new qU(oU, {
+             level: 6
+           });
+           UU.add(RU);
+ ... (21 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17118-L17136` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16062-L16072) · [Before (L17118-L17136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17118-L17136)

```diff
-       constructor(rr) {
-         this.show = rr, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
-       }
-       onMining(rr, Lr, tr) {
-         var pr;
-         if (!Lr) return this.started = null, void this.gatedThisHold.clear();
-         if (!rr) return void(this.started = null);
-         const sr = `${rr.x},${rr.y},${rr.z},${rr.QS}`;
-         if (sr === this.started) return;
-         this.started = sr;
-         const Kr = Wp(rr.y) ? tZ(rr.block, rr.QS, rr.level) : null;
-         if (null === Kr || this.gatedThisHold.has(sr)) return;
-         this.gatedThisHold.add(sr);
-         const Cr = rr.block.split("|")[0];
-         tr - (null !== (pr = this.hintedAt.get(Cr)) && void 0 !== pr ? pr : -1 / 0) < 5e3 || (this.hintedAt.set(Cr, tr), this.show({
-           baf2ToastText: pZ(Kr, rr.block),
- ... (3 more removed lines; see GitHub link above)
+       static async SerializeToMemoryAsync(UU) {
+         const oU = new Array;
+         let yU = 0;
+         for (var qU = arguments.length, RU = new Array(qU > 1 ? qU - 1 : 0), DU = 1; DU < qU; DU++) RU[DU - 1] = arguments[DU];
+         if (await UU.serializeAsync((function(UU, qU, RU) {
+             oU.push(qU), yU += qU.length
+           }), ...RU), !yU) return;
+         const VU = new Uint8Array(yU);
+         let kU = 0;
+         for (const MU of oU) VU.set(MU, kU), kU += MU.length;
+         return VU
```

#### 396. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17139-L17158` → after: `L16075-L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16075-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16075-L16082) · [Before (L17139-L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17139-L17158)

```diff
-     var kv = tr(50);
- 
-     function Sv(rr, Lr) {
-       const tr = [...rr.baf2CoreBankPaused];
-       for (const [sr] of rr.baf2CoreBanked) tr.push(sr);
-       for (const Cr of sr) {
-         for (const {
-             item: rr
-           }
-           of Cr.cost) tr.push(rr);
-         for (const rr of Cr.newDeposits) tr.push(rr.block);
-         for (const rr of Cr.unlocks) tr.push(rr, Yr(rr));
-         Cr.reward && tr.push(Cr.reward);
-         for (const {
-             item: rr
-           }
- ... (4 more removed lines; see GitHub link above)
+     class ck {}
+     ck.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class ik {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = UU, this._to = oU, this._step = yU, this._i = UU
```

#### 397. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17160-L17162` → after: `L16084-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16084-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16084-L16090) · [Before (L17160-L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17160-L17162)

```diff
-       return {
-         message: rr,
-         itemNames: Lr([...new Set(tr)])
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const UU = this._i;
+         return this._i += this._step, UU
+       }
+       reset() {
+         return this._i = this._from, this
```

#### 398. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17165-L17193` → after: `L16093-L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16093-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16093-L16112) · [Before (L17165-L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17165-L17193)

```diff
-     const Rv = "baf2MultiblockGuide";
-     const Nv = new Map;
-     const yv = function(rr, Lr, tr, sr) {
-       let {
-         localPlayerId: Kr
-       } = sr;
-       const Cr = new yb,
-         br = new Lq,
-         Sr = new kq,
-         Rr = new Cq(Sr),
-         Nr = (rr, Lr) => {
-           Lr ? Rr.observe(rr) : Rr.unobserve(rr)
-         },
-         yr = new Kq,
-         qr = new Rq(Nr),
-         Br = rr => qr.covers(rr),
- ... (13 more removed lines; see GitHub link above)
+     class fk extends Ek {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         super({
+           ...fk.DefaultOptions,
+           ...UU
+         })
+       }
+       toModel(UU) {
+         for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
+         yU = yU.filter((UU => UU instanceof Tq.d || UU instanceof PU.d));
+         const RU = new ik,
+           DU = UU,
+           VU = new Map,
+           kU = this.options.exportInstances ? [] : null;
+         for (let MU = 0; MU < yU.length; MU++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17195-L17223` → after: `L16114-L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16114-L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16114-L16127) · [Before (L17195-L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17195-L17223)

```diff
-           return pr
-         }(er, Kr, rr),
-         xr = new Os(vr),
-         jr = new dq((() => ws.d.get("loadingOverlayVisible"))),
-         gr = new gR(Zr, xr, jr),
-         cr = new mq,
-         lr = new Cv(jr),
-         ur = new bv((rr => {
-           jr.show(rr, rr.baf2ToastMs)
-         })),
-         Hr = new sB(Nr),
-         Er = new Ye(Hr),
-         Yr = new xC,
-         ir = new Ue,
-         nr = new zC,
-         Jr = new NB({
- ... (13 more removed lines; see GitHub link above)
+           const oU = UU.name || `mesh${MU}`,
+             qU = UU.getWorldMatrix(),
+             ZU = this._handleBabylonTo3mfMatrixTransformToRef(qU, rk.Zero()),
+             nU = UU.ZY;
+           if (void 0 === nU) continue;
+           const TU = 1 == nU.length;
+           for (let yU = 0; yU < nU.length; yU++) {
+             const qU = nU[yU],
+               kU = this._extractSubMesh(UU, qU);
+             if (kU) {
+               const UU = TU ? `${oU}` : `${oU}_${yU}`,
+                 MU = new Sk(RU.next()).withData(kU).withName(UU).build();
+               DU.withMesh(MU), DU.withBuild(MU.id, ZU), VU.set(qU, MU)
+             }
```

#### 400. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17225-L17264` → after: `L16129-L16141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16129-L16141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16129-L16141) · [Before (L17225-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17225-L17264)

```diff
-           return pr
-         }(er, rr)), ra(Zr)),
-         Or = new Ra(Jr, ra(Zr)),
-         Ar = new ba,
-         Xr = (rr, Lr) => {
-           let [tr, pr, sr] = rr;
-           Ar.answered(Lr) || jr.show({
-             baf2ToastText: [(0, Dr.ze)({
-               translationKey: "buildAFactory2Game:rxSizeNotTaken",
-               params: {
-                 w: tr,
-                 h: pr,
-                 d: sr
-               }
-             }, Dr.P.whiteUiText)],
-             baf2ToastMs: 4e3,
- ... (24 more removed lines; see GitHub link above)
+         }
+         if (kU && kU.length) {
+           const UU = this._groupBy(kU, (UU => UU.knU));
+           for (const [oU, yU] of Array.from(UU.entries()))
+             if (yU && yU.length)
+               for (let UU = 0; UU < yU.length; UU++) {
+                 const qU = yU[UU].getWorldMatrix(),
+                   RU = oU.ZY;
+                 for (let UU = 0; UU < RU.length; UU++) {
+                   const oU = RU[UU],
+                     yU = VU.get(oU);
+                   yU && DU.withBuild(yU.id, this._handleBabylonTo3mfMatrixTransformToRef(qU, rk.Zero()))
+                 }
```

#### 401. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17299` → after: `L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16144) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17299)

```diff
-         "quests" === (null === rr || void 0 === rr ? void 0 : rr.kind) && vr(), br.set(rr), null === rr && cr.release()
+         return DU.build()
```

#### 402. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17301-L17303` → after: `L16146-L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16146-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16146-L16150) · [Before (L17301-L17303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17301-L17303)

```diff
- 
-       function jL() {
-         (0, vs.i)(), xL(null)
+       async ensureZipLibReadyAsync() {
+         return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
+           const UU = globalThis;
+           return UU.fflate || await RU.Tools.LoadScriptAsync(ck.FFLATEUrl), UU.fflate
+         })()), await this._fflateReadyPromise
```

#### 403. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17305-L17473` → after: `L16152-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16152-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16152-L16171) · [Before (L17305-L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17305-L17473)

```diff
-       let gL = new Set,
-         cL = !1;
-       const lL = {
-         onCreate: rr => {
-           er = rr, er.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const Lr of HL) {
-             const rr = DL[Lr].inputSlots ? Hb(Cr) : lb(Lr, Cr, Yr, Zr);
-             wL.push((0, es.g)(Lr, rr))
-           }
-           wL.push((0, vs.P)((0, pr.createElement)(pr.Fragment, null, (0, pr.createElement)(qq, {
-             controller: qr
-           }), (0, pr.createElement)(bB, {
- ... (153 more removed lines; see GitHub link above)
+       _extractSubMesh(UU, oU) {
+         const yU = UU.IVU();
+         if (!yU) return;
+         const qU = UU.getVerticesData(fk._PositionKind);
+         if (!qU) return;
+         if (0 == oU.indexStart && oU.indexCount == yU.length) return {
+           positions: qU,
+           indices: yU
+         };
+         const RU = oU.indexStart,
+           DU = new Map,
+           VU = [],
+           kU = new Uint32Array(oU.indexCount);
+         for (let MU = 0; MU < oU.indexCount; MU++) {
+           const UU = yU[RU + MU];
+           let oU = DU.get(UU);
+ ... (4 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17475-L17725` → after: `L16173-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16173-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16173-L16177) · [Before (L17475-L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17475-L17725)

```diff
-           try {
-             kL.onAfterRender(er, Kr)
-           } catch (Sr) {
-             console.error("Error drawing BAF2 jet flames", Sr)
-           }
-           cL || (cL = !0, Zr.send("baf2clientready"));
-           const Cr = er.getPositionView(Kr);
-           qr.onAfterRender(Lr, Cr, yr), Hr.onAfterRender(Lr, Cr, yr, Br), Rr.run(yr), sL.onAfterRender(er, Cr), KL.onAfterRender(er, Cr), Er.onAfterRender(er, Cr), Wr.onAfterRender(er, Cr), Pr.onAfterRender(er, Kr, Cr), hr.onAfterRender(er, Kr, Cr), Qr.onAfterRender(er, Kr), Vr.o … [truncated]
-           const kr = er.getTargetedBlock();
-           pL.onAfterRender(er, Kr, null !== (tr = null === kr || void 0 === kr ? void 0 : kr.Grr) && void 0 !== tr ? tr : 0, null !== (pr = null === kr || void 0 === kr ? void 0 : kr.position) && void 0 !== pr ? pr : null), RL.onAfterRender(er, Lr), ur.onMining(function(rr, Lr) {
-             var tr, pr;
-             const sr = rr.getMiningBlock();
-             if (!sr) return null;
-             const Kr = (0, Fr.f)(rr.getBlockId(sr[0], sr[1], sr[2])),
-               Cr = null !== (tr = null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null,
-               br = rr.getItemStat(Lr, Kr.split("|")[0], "harvestLevel");
- ... (235 more removed lines; see GitHub link above)
+           kU[MU] = oU
+         }
+         return {
+           positions: new Float32Array(VU),
+           indices: kU
```

#### 405. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17727-L17781` → after: `L16179-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16179-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16179-L16191) · [Before (L17727-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17727-L17781)

```diff
-       };
-       return lL
-     }
-   },
-   40755: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr,
-       g: () => br
-     });
-     var pr = tr(388),
-       sr = tr(35955),
-       Kr = tr(4846);
- 
-     function Cr(rr) {
-       const Lr = (0, Kr.c)(rr);
-       return (0, pr.mc)(rr, void 0 === Lr ? void 0 : (0, sr.displayNameOf)(Lr))
- ... (39 more removed lines; see GitHub link above)
+       }
+       _groupBy(UU, oU) {
+         const yU = new Map;
+         for (const qU of UU) {
+           const UU = oU(qU),
+             RU = yU.get(UU);
+           RU ? RU.push(qU) : yU.set(UU, [qU])
+         }
+         return yU
+       }
+       _handleBabylonTo3mfMatrixTransformToRef(UU, oU) {
+         const yU = UU.multiplyToRef(fk._R_BJS_TO_3MF, tU.e.Zero()).m;
+         return oU.values = [yU[0], yU[1], yU[2], yU[4], yU[5], yU[6], yU[8], yU[9], yU[10], yU[12], yU[13], yU[14]], oU
```

#### 406. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L17784-L17855` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L16194-L16197) · [Before (L17784-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L17784-L17855)

```diff
-     tr.d(Lr, {
-       c: () => pr
-     })
-   },
-   40773: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => br
-     });
-     var pr = tr(40768);
-     const sr = 5,
-       Kr = [0, 0, 0],
-       Cr = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- ... (56 more removed lines; see GitHub link above)
+     fk.DefaultOptions = {
+       unit: kk.meter,
+       exportInstances: !1
+     }, fk._PositionKind = "position", fk._R_BJS_TO_3MF = tU.e.RotationX(Math.PI / 2).multiply(tU.e.Scaling(1, -1, 1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   54596: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       PostMatchWinners: () => ar
+   39996: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L75` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L8-L17) · [Before (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L8-L75)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(36010),
-       br = tr(54598),
-       kr = tr(54603),
-       Sr = tr(2282),
-       Rr = tr(1317),
-       Nr = tr(38851),
-       yr = tr(38857),
-       qr = tr(1423);
- 
-     function Br(rr) {
-       return Cr.i.openMobLineup(rr)
-     }
-     const ar = (0, pr.memo)((function(rr) {
- ... (52 more removed lines; see GitHub link above)
+     var qU = yU(40003);
+     class RU {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L77` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L19) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L77)

```diff
-   54603: (rr, Lr, tr) => {
+   39994: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L81-L99` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L23-L33) · [Before (L81-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L81-L99)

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
- ... (3 more removed lines; see GitHub link above)
+     class qU {
+       static SetMatrixPrecision(UU) {
+         if (qU.MatrixTrackPrecisionChange = !1, UU && !qU.MatrixUse64Bits && qU.MatrixTrackedMatrices)
+           for (let oU = 0; oU < qU.MatrixTrackedMatrices.length; ++oU) {
+             const UU = qU.MatrixTrackedMatrices[oU],
+               yU = UU._m;
+             UU._m = new Array(16);
+             for (let oU = 0; oU < 16; ++oU) UU._m[oU] = yU[oU]
+           }
+         qU.MatrixUse64Bits = UU, qU.MatrixCurrentType = qU.MatrixUse64Bits ? Array : Float32Array, qU.MatrixTrackedMatrices = null
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L102` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L37) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L102)

```diff
-   54598: (rr, Lr, tr) => {
+   40016: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L105-L106` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L40-L44) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L105-L106)

```diff
-       g: () => Nr,
-       j: () => kr
+       i: () => ZU,
+       j: () => MU,
+       n: () => qU,
+       p: () => DU,
+       t: () => VU
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L108-L109` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L46) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L108-L109)

```diff
-     var pr = tr(39351),
-       sr = tr(40987);
+     class qU {}
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L111-L119` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L48-L49) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L111-L119)

```diff
-     function Kr(rr, Lr) {
-       let [tr, pr, sr] = rr;
-       return [0, .5, 1].map((rr => ({
-         timeFraction: rr,
-         rotation: {
-           RC: "catmull-rom-spline",
-           point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
-         }
-       })))
+     function RU(UU) {
+       UU.updateFlag = qU._UpdateFlagSeed++
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L123-L152` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L53-L99) · [Before (L123-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L123-L152)

```diff
-       return {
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
- ... (14 more removed lines; see GitHub link above)
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const RU = UU.LVU(),
+         DU = oU.LVU(),
+         VU = RU[0],
+         kU = RU[1],
+         MU = RU[2],
+         ZU = RU[3],
+         nU = RU[4],
+         TU = RU[5],
+         hU = RU[6],
+         PU = RU[7],
+         pU = RU[8],
+         mU = RU[9],
+         CU = RU[10],
+         wU = RU[11],
+         KU = RU[12],
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L154-L159` → after: `L101-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L101-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L101-L164) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L154-L159)

```diff
-     const br = Cr([0, 0, 0], [0, 0, 0], .07),
-       kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
-       Sr = Cr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Rr = Cr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
-       yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
+ 
+     function MU(UU, oU) {
+       const yU = ZU(UU, oU.LVU());
+       return yU && RU(oU), yU
+     }
+ 
+     function ZU(UU, oU) {
+       const yU = UU.LVU(),
+         qU = yU[0],
+         RU = yU[1],
+         DU = yU[2],
+         VU = yU[3],
+         kU = yU[4],
+         MU = yU[5],
+         ZU = yU[6],
+         nU = yU[7],
+ ... (48 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L161` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L166) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L161)

```diff
-   40987: (rr, Lr, tr) => {
+   39975: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L164` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L169-L174) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L164)

```diff
-       f: () => Kr
+       h: () => pU,
+       i: () => eU,
+       l: () => wU,
+       p: () => TU,
+       q: () => hU,
+       u: () => PU
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L166-L169` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L176-L487) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L166-L169)

```diff
-     const pr = new WeakMap;
- 
-     function sr(rr, Lr) {
-       return pr.set(rr, Lr), rr
+     var qU = yU(39979),
+       RU = yU(39985),
+       DU = yU(39994),
+       VU = yU(39996),
+       kU = yU(40012),
+       MU = yU(40016),
+       ZU = yU(40021);
+     const nU = UU => parseInt(UU.toString().replace(/\W/g, ""));
+     class TU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = UU, this.y = oU
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L174` → after: `L489-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L489-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/289.js#L489-L2916) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/289.js#L171-L174)

```diff
- 
-     function Kr(rr) {
-       var Lr;
-       return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
+     TU._V8PerformanceHack = new TU(.5, .5), TU._ZeroReadOnly = TU.Zero();
+     class hU {
+       get x() {
+         return this._x
+       }
+       set x(UU) {
+         this._x = UU, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(UU) {
+         this._y = UU, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (2412 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   54898: (rr, Lr, tr) => {
+   40088: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L6)

```diff
-       e: () => Kr
+       d: () => TU,
+       e: () => hU,
+       g: () => mU,
+       j: () => PU
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L9` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L11-L30) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L8-L9)

```diff
-     var pr = tr(42879),
-       sr = tr(54901);
+     var qU = yU(39985),
+       RU = yU(39979),
+       DU = yU(40012),
+       VU = yU(40021);
+ 
+     function kU(UU) {
+       return Math.pow(UU, RU.h)
+     }
+ 
+     function MU(UU) {
+       return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
+     }
+ 
+     function ZU(UU) {
+       return Math.pow(UU, RU.d)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11-L13` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L32-L36) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L11-L13)

```diff
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = tr, this.Gkr = [], this._maxBlockCapacity = Lr || 64, this._selectionContent = new pr.b(1024), this._creationFunc = rr
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = UU, this.g = oU, this.b = yU
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15-L16` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L38-L39) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L15-L16)

```diff
-       update(rr, Lr, tr) {
-         sr.e._CreateBlocks(rr, Lr, tr, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L18-L21` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L41-L50) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L18-L21)

```diff
-       mKr(rr) {
-         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
-           this.blocks[Lr].addEntry(rr)
-         }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let UU = 255 * this.r | 0;
+         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
+       }
+       toArray(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, this
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L24-L26` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L53-L54) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L24-L26)

```diff
-         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
-           this.blocks[Lr].removeEntry(rr)
-         }
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return TU.FromArrayToRef(UU, oU, this), this
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L28-L33` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L56-L58) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L28-L33)

```diff
-       select(rr, Lr) {
-         this._selectionContent.reset();
-         for (let tr = 0; tr < this.blocks.length; tr++) {
-           this.blocks[tr].select(rr, this._selectionContent, Lr)
-         }
-         return Lr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
+       toColor4() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new hU(this.r, this.g, this.b, UU)
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L35-L40` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L60-L61) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L35-L40)

```diff
-       intersects(rr, Lr, tr) {
-         this._selectionContent.reset();
-         for (let pr = 0; pr < this.blocks.length; pr++) {
-           this.blocks[pr].intersects(rr, Lr, this._selectionContent, tr)
-         }
-         return tr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
+       LVU() {
+         return [this.r, this.g, this.b]
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L42-L47` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L63-L64) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L42-L47)

```diff
-       intersectsRay(rr) {
-         this._selectionContent.reset();
-         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
-           this.blocks[Lr].intersectsRay(rr, this._selectionContent)
-         }
-         return this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L49-L65` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L66-L67) · [Before (L49-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L49-L65)

```diff
-     }
-     Kr.CreationFuncForMeshes = (rr, Lr) => {
-       const tr = rr.YG();
-       !rr.isBlocked && tr.boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
-     }, Kr.CreationFuncForSubMeshes = (rr, Lr) => {
-       rr.YG().boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
-     }
-   },
-   54901: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
-     });
-     var pr = tr(39282),
-       sr = tr(43100);
-     class Kr {
-       constructor(rr, Lr, tr, pr, sr, Kr) {
- ... (1 more removed lines; see GitHub link above)
+       multiply(UU) {
+         return new TU(this.r * UU.r, this.g * UU.g, this.b * UU.b)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L67-L68` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L69-L70) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L67-L68)

```diff
-       get Ky() {
-         return this._capacity
+       multiplyToRef(UU, oU) {
+         return oU.r = this.r * UU.r, oU.g = this.g * UU.g, oU.b = this.b * UU.b, oU
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L70-L71` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L72-L73) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L70-L71)

```diff
-       get Akr() {
-         return this._minPoint
+       multiplyInPlace(UU) {
+         return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L73-L74` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L75-L76) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L73-L74)

```diff
-       get Okr() {
-         return this._maxPoint
+       multiplyByFloats(UU, oU, yU) {
+         return new TU(this.r * UU, this.g * oU, this.b * yU)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L76-L80` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L78-L79) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L76-L80)

```diff
-       addEntry(rr) {
-         if (this.blocks)
-           for (let Lr = 0; Lr < this.blocks.length; Lr++) {
-             this.blocks[Lr].addEntry(rr)
-           } else this._creationFunc(rr, this), this.entries.length > this.Ky && this._depth < this._maxDepth && this.createInnerBlocks()
+       divide(UU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L82-L90` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L81-L82) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L82-L90)

```diff
-       removeEntry(rr) {
-         if (this.blocks) {
-           for (let Lr = 0; Lr < this.blocks.length; Lr++) {
-             this.blocks[Lr].removeEntry(rr)
-           }
-           return
-         }
-         const Lr = this.entries.indexOf(rr);
-         Lr > -1 && this.entries.splice(Lr, 1)
+       divideToRef(UU, oU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L92-L96` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L84-L85) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L92-L96)

```diff
-       addEntries(rr) {
-         for (let Lr = 0; Lr < rr.length; Lr++) {
-           const tr = rr[Lr];
-           this.addEntry(tr)
-         }
+       divideInPlace(UU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L98-L107` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L87-L88) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L98-L107)

```diff
-       select(rr, Lr, tr) {
-         if (sr.c.IsInFrustum(this.Qkr, rr)) {
-           if (this.blocks) {
-             for (let pr = 0; pr < this.blocks.length; pr++) {
-               this.blocks[pr].select(rr, Lr, tr)
-             }
-             return
-           }
-           tr ? Lr.concat(this.entries) : Lr.concatWithNoDuplicate(this.entries)
-         }
+       minimizeInPlace(UU) {
+         return this.minimizeInPlaceFromFloats(UU.r, UU.g, UU.b)
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L109-L118` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L90-L91) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L109-L118)

```diff
-       intersects(rr, Lr, tr, pr) {
-         if (sr.c.IntersectsSphere(this._minPoint, this._maxPoint, rr, Lr)) {
-           if (this.blocks) {
-             for (let sr = 0; sr < this.blocks.length; sr++) {
-               this.blocks[sr].intersects(rr, Lr, tr, pr)
-             }
-             return
-           }
-           pr ? tr.concat(this.entries) : tr.concatWithNoDuplicate(this.entries)
-         }
+       maximizeInPlace(UU) {
+         return this.maximizeInPlaceFromFloats(UU.r, UU.g, UU.b)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L120-L129` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L93-L94) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L120-L129)

```diff
-       intersectsRay(rr, Lr) {
-         if (rr.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let tr = 0; tr < this.blocks.length; tr++) {
-               this.blocks[tr].intersectsRay(rr, Lr)
-             }
-             return
-           }
-           Lr.concatWithNoDuplicate(this.entries)
-         }
+       minimizeInPlaceFromFloats(UU, oU, yU) {
+         return this.r = Math.min(UU, this.r), this.g = Math.min(oU, this.g), this.b = Math.min(yU, this.b), this
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L131-L144` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L96-L97) · [Before (L131-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L131-L144)

```diff
-       createInnerBlocks() {
-         Kr._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
-       }
-       static _CreateBlocks(rr, Lr, tr, sr, Cr, br, kr, Sr) {
-         kr.blocks = new Array;
-         const Rr = new pr.r((Lr.x - rr.x) / 2, (Lr.y - rr.y) / 2, (Lr.z - rr.z) / 2);
-         for (let pr = 0; pr < 2; pr++)
-           for (let Lr = 0; Lr < 2; Lr++)
-             for (let Nr = 0; Nr < 2; Nr++) {
-               const yr = rr.add(Rr.multiplyByFloats(pr, Lr, Nr)),
-                 qr = rr.add(Rr.multiplyByFloats(pr + 1, Lr + 1, Nr + 1)),
-                 Br = new Kr(yr, qr, sr, Cr + 1, br, Sr);
-               Br.addEntries(tr), kr.blocks.push(Br)
-             }
+       maximizeInPlaceFromFloats(UU, oU, yU) {
+         return this.r = Math.max(UU, this.r), this.g = Math.max(oU, this.g), this.b = Math.max(yU, this.b), this
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L146-L172` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L99-L100) · [Before (L146-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L146-L172)

```diff
-     }
-   },
-   54908: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Rr
-     });
-     var pr = tr(42863),
-       sr = tr(39282),
-       Kr = tr(43219),
-       Cr = tr(54847),
-       br = tr(42935),
-       kr = tr(39303),
-       Sr = tr(54898);
-     class Rr {
-       constructor(rr) {
-         this.name = br.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Cr.F(sr.r.Zero(), new sr.r(1, 1, 1)), (rr = rr || kr.c.LastCreatedScene) && (this.Se = rr, this.Se.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Se.getActiveSubMeshCandidat … [truncated]
- ... (11 more removed lines; see GitHub link above)
+       floorToRef(UU) {
+         throw new ReferenceError("Can not floor a color")
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L174-L175` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L102-L103) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L174-L175)

```diff
-       getActiveMeshCandidates() {
-         return this.Se.tSr?.select(this.Se.frustumPlanes) || this.Se._getDefaultMeshCandidates()
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L177-L181` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L105-L106) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L177-L181)

```diff
-       getActiveSubMeshCandidates(rr) {
-         if (rr._submeshesOctree && rr.useOctreeForRenderingSelection) {
-           return rr._submeshesOctree.select(this.Se.frustumPlanes)
-         }
-         return this.Se._getDefaultSubMeshCandidates(rr)
+       fractToRef(UU) {
+         throw new ReferenceError("Can not fract a color")
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L183-L188` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L108-L109) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L183-L188)

```diff
-       getIntersectingSubMeshCandidates(rr, Lr) {
-         if (rr._submeshesOctree && rr.useOctreeForPicking) {
-           Cr.F.TransformToRef(Lr, rr.getWorldMatrix(), this._tempRay);
-           return rr._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.Se._getDefaultSubMeshCandidates(rr)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L195` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L111-L112) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L190-L195)

```diff
-       getCollidingSubMeshCandidates(rr, Lr) {
-         if (rr._submeshesOctree && rr.useOctreeForCollisions) {
-           const tr = Lr._velocityWorldLength + Math.max(Lr._radius.x, Lr._radius.y, Lr._radius.z);
-           return rr._submeshesOctree.intersects(Lr._basePointWorld, tr)
-         }
-         return this.Se._getDefaultSubMeshCandidates(rr)
+       equals(UU) {
+         return UU && this.r === UU.r && this.g === UU.g && this.b === UU.b
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L197-L251` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L114-L115) · [Before (L197-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L197-L251)

```diff
-       rebuild() {}
-       dispose() {}
-     }
-     let Nr = !1;
-     Nr || (Nr = !0, pr.f.prototype.createOrUpdateSelectionOctree = function() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         tr = this._getComponent(br.b.NAME_OCTREE);
-       tr || (tr = new Rr(this), this.EKr(tr)), this.tSr || (this.tSr = new Sr.e(Sr.e.CreationFuncForMeshes, rr, Lr));
-       const pr = this.getWorldExtends();
-       return this.tSr.update(pr.min, pr.max, this.meshes), this.tSr
-     }, Object.defineProperty(pr.f.prototype, "selectionOctree", {
-       get: function() {
-         return this.tSr
-       },
-       enumerable: !0,
- ... (39 more removed lines; see GitHub link above)
+       equalsFloats(UU, oU, yU) {
+         return this.PnU(UU, oU, yU)
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L275` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L117-L118) · [Before (L253-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L253-L275)

```diff
-       clone() {
-         return new Nr(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const pr = Nr._TmpVector3[0].jtr(rr.x - tr, rr.y - tr, rr.z - tr),
-           sr = Nr._TmpVector3[1].jtr(Lr.x + tr, Lr.y + tr, Lr.z + tr);
-         let Kr, Cr, br, kr, Sr = 0,
-           Rr = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < pr.x || this.origin.x > sr.x) return !1
-         } else if (Kr = 1 / this.direction.x, Cr = (pr.x - this.origin.x) * Kr, br = (sr.x - this.origin.x) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < pr.y || this.origin.y > sr.y) return !1
-         } else if (Kr = 1 / this.direction.y, Cr = (pr.y - this.origin.y) * Kr, br = (sr.y - this.origin.y) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
- ... (7 more removed lines; see GitHub link above)
+       PnU(UU, oU, yU) {
+         return this.r === UU && this.g === oU && this.b === yU
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L277-L316` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L120-L122) · [Before (L277-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L277-L316)

```diff
-       intersectsSphere(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const tr = rr.center.x - this.origin.x,
-           pr = rr.center.y - this.origin.y,
-           sr = rr.center.z - this.origin.z,
-           Kr = tr * tr + pr * pr + sr * sr,
-           Cr = rr.radius + Lr,
-           br = Cr * Cr;
-         if (Kr <= br) return !0;
-         const kr = tr * this.direction.x + pr * this.direction.y + sr * this.direction.z;
-         if (kr < 0) return !1;
-         return Kr - kr * kr <= br
-       }
-       intersectsTriangle(rr, Lr, tr) {
-         const pr = Nr._TmpVector3[0],
-           Kr = Nr._TmpVector3[1],
- ... (24 more removed lines; see GitHub link above)
+       equalsWithEpsilon(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU.b;
+         return (0, DU.WithinEpsilon)(this.r, UU.r, oU) && (0, DU.WithinEpsilon)(this.g, UU.g, oU) && (0, DU.WithinEpsilon)(this.b, UU.b, oU)
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L318-L335` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L124-L125) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L318-L335)

```diff
-       intersectsAxis(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (rr) {
-           case "y": {
-             const rr = (this.origin.y - Lr) / this.direction.y;
-             return rr > 0 ? null : new sr.r(this.origin.x + this.direction.x * -rr, Lr, this.origin.z + this.direction.z * -rr)
-           }
-           case "x": {
-             const rr = (this.origin.x - Lr) / this.direction.x;
-             return rr > 0 ? null : new sr.r(Lr, this.origin.y + this.direction.y * -rr, this.origin.z + this.direction.z * -rr)
-           }
-           case "z": {
-             const rr = (this.origin.z - Lr) / this.direction.z;
-             return rr > 0 ? null : new sr.r(this.origin.x + this.direction.x * -rr, this.origin.y + this.direction.y * -rr, Lr)
-           }
-           default:
- ... (2 more removed lines; see GitHub link above)
+       fp() {
+         throw new ReferenceError("Can not negate a color")
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L337-L419` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L127-L128) · [Before (L337-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L337-L419)

```diff
-       xSr(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Kr = arguments.length > 4 ? arguments[4] : void 0,
-           Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const br = sr.k.Matrix[0];
-         return rr.getWorldMatrix().invertToRef(br), this._tmpRay ? Nr.TransformToRef(this, br, this._tmpRay) : this._tmpRay = Nr.Transform(this, br), rr.intersects(this._tmpRay, Lr, tr, pr, Kr, Cr)
-       }
-       intersectsMeshes(rr, Lr, tr) {
-         tr ? tr.length = 0 : tr = [];
-         for (let pr = 0; pr < rr.length; pr++) {
-           const sr = this.xSr(rr[pr], Lr);
-           sr.hit && tr.push(sr)
-         }
-         return tr.sort(this._comparePickingInfo), tr
-       }
-       _comparePickingInfo(rr, Lr) {
- ... (67 more removed lines; see GitHub link above)
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L421-L430` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L130-L131) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L421-L430)

```diff
-       unprojectRayToRef(rr, Lr, tr, pr, Kr, Cr, br) {
-         const Sr = sr.k.Matrix[0];
-         Kr.multiplyToRef(Cr, Sr), Sr.multiplyToRef(br, Sr), Sr.invert();
-         const Rr = kr.c.LastCreatedEngine,
-           Nr = sr.k.ra[0];
-         Nr.x = rr / tr * 2 - 1, Nr.y = -(Lr / pr * 2 - 1), Nr.z = Rr?.GKr ? 1 : Rr?.isNDCHalfZRange ? 0 : -1;
-         const yr = sr.k.ra[1].jtr(Nr.x, Nr.y, 1 - 1e-8),
-           qr = sr.k.ra[2],
-           Br = sr.k.ra[3];
-         sr.r.TransformCoordinatesToRef(Nr, Sr, qr), sr.r.TransformCoordinatesToRef(yr, Sr, Br), this.origin.gJ(qr), Br.subtractToRef(qr, this.direction), this.direction.normalize()
+       negateToRef(UU) {
+         throw new ReferenceError("Can not negate a color")
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L432-L501` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L133-L134) · [Before (L432-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L432-L501)

```diff
-     }
- 
-     function yr(rr, Lr, tr, pr, sr) {
-       let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Cr = Nr.Zero();
-       return qr(rr, Lr, tr, pr, Cr, sr, Kr), Cr
-     }
- 
-     function qr(rr, Lr, tr, pr, Kr, Cr) {
-       let br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const Sr = rr.zB();
-       if (!Cr && !(Cr = rr.activeCamera) && !(Cr = rr.cameraToUseForPointers)) return rr;
-       const Rr = Cr.viewport,
-         Nr = Sr.getRenderHeight(),
-         {
- ... (54 more removed lines; see GitHub link above)
+       scale(UU) {
+         return new TU(this.r * UU, this.g * UU, this.b * UU)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L503-L548` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L136-L137) · [Before (L503-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L503-L548)

```diff
-     }
- 
-     function xr(rr, Lr, tr, pr, sr) {
-       const Kr = rr(tr, Lr.enableDistantPicking);
-       return Kr.intersectsSphere(pr.sSr, sr) && Kr.intersectsBox(pr.boundingBox, sr) ? Kr : null
-     }
- 
-     function jr(rr, Lr, tr, pr, Kr, Cr) {
-       let kr = null;
-       const Sr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
-         Nr = rr.cameraToUseForPointers || rr.activeCamera,
-         yr = Rr.internalPickerForMesh || er,
-         qr = yr === er;
-       for (let br = 0; br < rr.meshes.length; br++) {
-         const Rr = rr.meshes[br];
-         if (tr) {
- ... (30 more removed lines; see GitHub link above)
+       scaleInPlace(UU) {
+         return this.r *= UU, this.g *= UU, this.b *= UU, this
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L590` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L139-L140) · [Before (L550-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L550-L590)

```diff
-       return kr || new br.e
-     }
- 
-     function gr(rr, Lr, tr, pr) {
-       if (!br.e) return null;
-       const Kr = [],
-         Cr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
-         kr = rr.cameraToUseForPointers || rr.activeCamera,
-         Sr = Rr.internalPickerForMesh || er,
-         Nr = Sr === er;
-       for (let br = 0; br < rr.meshes.length; br++) {
-         const Rr = rr.meshes[br];
-         if (tr) {
-           if (!tr(Rr, -1)) continue
-         } else if (!Rr.isEnabled() || !Rr.isVisible || !Rr.ye) continue;
-         const yr = Cr && Rr.isWorldMatrixCameraDependent(),
- ... (25 more removed lines; see GitHub link above)
+       scaleToRef(UU, oU) {
+         return oU.r = this.r * UU, oU.g = this.g * UU, oU.b = this.b * UU, oU
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L592-L633` → after: `L142-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L142-L147) · [Before (L592-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L592-L633)

```diff
-       return Kr
-     }
- 
-     function cr(rr, Lr, tr, pr, Kr, Cr) {
-       if (!br.e) return null;
-       const kr = jr(rr, (pr => (rr._tempPickingRay || (rr._tempPickingRay = Nr.Zero()), qr(rr, Lr, tr, pr, rr._tempPickingRay, Cr || null), rr._tempPickingRay)), pr, Kr, !0);
-       return kr && (kr.ray = yr(rr, Lr, tr, sr.c.Identity(), Cr || null)), kr
-     }
- 
-     function lr(rr, Lr, tr, pr, Kr, Cr, br) {
-       const kr = jr(rr, ((pr, sr) => (rr._tempPickingRay || (rr._tempPickingRay = Nr.Zero()), qr(rr, Lr, tr, pr, rr._tempPickingRay, Cr || null, !1, sr), rr._tempPickingRay)), pr, Kr, !1, br);
-       return kr && (kr.ray = yr(rr, Lr, tr, sr.c.Identity(), Cr || null)), kr
-     }
- 
-     function fr(rr, Lr, tr, pr, Kr) {
-       const Cr = jr(rr, (tr => (rr._pickWithRayInverseMatrix || (rr._pickWithRayInverseMatrix = sr.c.Identity()), tr.invertToRef(rr._pickWithRayInverseMatrix), rr._cachedRayForTransform || (rr._cachedRayForTransform = Nr.Zero()), Nr.TransformToRef(Lr, rr._pickWithRayInverseMatrix … [truncated]
- ... (26 more removed lines; see GitHub link above)
+       scaleAndAddToRef(UU, oU) {
+         return oU.r += this.r * UU, oU.g += this.g * UU, oU.b += this.b * UU, oU
+       }
+       clampToRef() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L635-L916` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L149) · [Before (L635-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L635-L916)

```diff
-         return Er(this, new Nr(sr.r.Zero(), sr.r.Zero(), rr), rr, Lr, tr)
-       }, Lr.prototype.getForwardRayToRef = function(rr) {
-         return Er(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
-       }), rr && (Sr.c._IsPickingAvailable = !0, rr.prototype.createPickingRay = function(rr, Lr, tr, pr) {
-         return yr(this, rr, Lr, tr, pr, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
-       })
-     }
-     Nr._TmpVector3 = (0, Kr.d)(6, sr.r.Zero), Nr._RayDistant = Nr.Zero(), Nr._Smallnum = 1e-8, Nr._Rayl = 1e9
-   },
-   54843: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr.F
-     });
-     var pr = tr(42863),
-       sr = tr(42982),
-       Kr = tr(54847);
- ... (266 more removed lines; see GitHub link above)
+         return yU.r = (0, DU.Clamp)(this.r, UU, oU), yU.g = (0, DU.Clamp)(this.g, UU, oU), yU.b = (0, DU.Clamp)(this.b, UU, oU), yU
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L918-L919` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L151-L152) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L918-L919)

```diff
-       getColorToRef(rr) {
-         this.color2 ? pr.f.LerpToRef(this.color1, this.color2, Math.random(), rr) : rr.gJ(this.color1)
+       add(UU) {
+         return new TU(this.r + UU.r, this.g + UU.g, this.b + UU.b)
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L921-L924` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L154-L155) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L921-L924)

```diff
-     }
-     class Kr {
-       constructor(rr, Lr) {
-         this.gradient = rr, this.color = Lr
+       addInPlace(UU) {
+         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L926-L929` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L157-L158) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L926-L929)

```diff
-     }
-     class Cr {
-       constructor(rr, Lr, tr) {
-         this.gradient = rr, this.factor1 = Lr, this.factor2 = tr
+       addInPlaceFromFloats(UU, oU, yU) {
+         return this.r += UU, this.g += oU, this.b += yU, this
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L931-L932` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L160-L161) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L931-L932)

```diff
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+       addToRef(UU, oU) {
+         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L934-L946` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L163-L164) · [Before (L934-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L934-L946)

```diff
-     }
-     class br {
-       static GetCurrentGradient(rr, Lr, tr) {
-         if (Lr[0].gradient > rr) return void tr(Lr[0], Lr[0], 1);
-         for (let sr = 0; sr < Lr.length - 1; sr++) {
-           const pr = Lr[sr],
-             Kr = Lr[sr + 1];
-           if (rr >= pr.gradient && rr <= Kr.gradient) {
-             return void tr(pr, Kr, (rr - pr.gradient) / (Kr.gradient - pr.gradient))
-           }
-         }
-         const pr = Lr.length - 1;
-         tr(Lr[pr], Lr[pr], 1)
+       subtract(UU) {
+         return new TU(this.r - UU.r, this.g - UU.g, this.b - UU.b)
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L948-L973` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L166-L167) · [Before (L948-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L948-L973)

```diff
-     }
-   },
-   41064: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(39282),
-       sr = tr(39319),
-       Kr = tr(41024);
-     class Cr {
-       constructor() {
-         this.direction1 = new pr.r(0, 1, 0), this.direction2 = new pr.r(0, 1, 0), this.minEmitBox = new pr.r(-.5, -.5, -.5), this.maxEmitBox = new pr.r(.5, .5, .5)
-       }
-       startDirectionFunction(rr, Lr, tr, Kr) {
-         const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
-           br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
- ... (10 more removed lines; see GitHub link above)
+       subtractToRef(UU, oU) {
+         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L975-L977` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L169-L170) · [Before (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L975-L977)

```diff
-       clone() {
-         const rr = new Cr;
-         return Kr.e.DeepCopy(this, rr), rr
+       zZU(UU) {
+         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L979-L980` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L172-L173) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L979-L980)

```diff
-       applyToShader(rr) {
-         rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2), rr.setVector3("minEmitBox", this.minEmitBox), rr.setVector3("maxEmitBox", this.maxEmitBox)
+       subtractFromFloats(UU, oU, yU) {
+         return new TU(this.r - UU, this.g - oU, this.b - yU)
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L982-L983` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L175-L176) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L982-L983)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("direction1", 3), rr.addUniform("direction2", 3), rr.addUniform("minEmitBox", 3), rr.addUniform("maxEmitBox", 3)
+       subtractFromFloatsToRef(UU, oU, yU, qU) {
+         return qU.r = this.r - UU, qU.g = this.g - oU, qU.b = this.b - yU, qU
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L985-L986` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L178-L179) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L985-L986)

```diff
-       getEffectDefines() {
-         return "#define BOXEMITTER"
+       clone() {
+         return new TU(this.r, this.g, this.b)
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L988-L989` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L181-L182) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L988-L989)

```diff
-       getClassName() {
-         return "BoxParticleEmitter"
+       Av(UU) {
+         return this.r = UU.r, this.g = UU.g, this.b = UU.b, this
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L991-L993` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L184-L185) · [Before (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L991-L993)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr.minEmitBox = this.minEmitBox.VKr(), rr.maxEmitBox = this.maxEmitBox.VKr(), rr
+       KqU(UU, oU, yU) {
+         return this.r = UU, this.g = oU, this.b = yU, this
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L995-L996` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L187-L188) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L995-L996)

```diff
-       parse(rr) {
-         pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2), pr.r.FromArrayToRef(rr.minEmitBox, 0, this.minEmitBox), pr.r.FromArrayToRef(rr.maxEmitBox, 0, this.maxEmitBox)
+       set(UU, oU, yU) {
+         return this.KqU(UU, oU, yU)
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L998-L1029` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L190-L191) · [Before (L998-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L998-L1029)

```diff
-     }
-   },
-   41020: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br,
-       g: () => Cr
-     });
-     var pr = tr(39282),
-       sr = tr(39319),
-       Kr = tr(41024);
-     class Cr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
- ... (16 more removed lines; see GitHub link above)
+       jyU(UU) {
+         return this.r = this.g = this.b = UU, this
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1031-L1033` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L193-L197) · [Before (L1031-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1031-L1033)

```diff
-       clone() {
-         const rr = new Cr(this.radius, this.directionRandomizer);
-         return Kr.e.DeepCopy(this, rr), rr
+       toHexString() {
+         const UU = Math.round(255 * this.r),
+           oU = Math.round(255 * this.g),
+           yU = Math.round(255 * this.b);
+         return "#" + (0, DU.ToHex)(UU) + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU)
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1035-L1036` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L199-L200) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1035-L1036)

```diff
-       applyToShader(rr) {
-         rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
+       fromHexString(UU) {
+         return "#" !== UU.substring(0, 1) || 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255), this
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1038-L1039` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L202-L203) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1038-L1039)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
+       toHSV() {
+         return this.toHSVToRef(new TU)
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1041-L1042` → after: `L205-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L205-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L205-L215) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1041-L1042)

```diff
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER"
+       toHSVToRef(UU) {
+         const oU = this.r,
+           yU = this.g,
+           qU = this.b,
+           RU = Math.max(oU, yU, qU),
+           DU = Math.min(oU, yU, qU);
+         let VU = 0,
+           kU = 0;
+         const MU = RU,
+           ZU = RU - DU;
+         return 0 !== RU && (kU = ZU / RU), RU != DU && (RU == oU ? (VU = (yU - qU) / ZU, yU < qU && (VU += 6)) : RU == yU ? VU = (qU - oU) / ZU + 2 : RU == qU && (VU = (oU - yU) / ZU + 4), VU *= 60), UU.r = VU, UU.g = kU, UU.b = MU, UU
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1044-L1045` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L217-L220) · [Before (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1044-L1045)

```diff
-       getClassName() {
-         return "CylinderParticleEmitter"
+       toLinearSpace() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new TU;
+         return this.toLinearSpaceToRef(oU, UU), oU
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1047-L1049` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L222-L223) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1047-L1049)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.radius = this.radius, rr.height = this.height, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
+       toLinearSpaceToRef(UU) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = MU(this.r), UU.g = MU(this.g), UU.b = MU(this.b)) : (UU.r = kU(this.r), UU.g = kU(this.g), UU.b = kU(this.b)), this
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1051-L1052` → after: `L225-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L225-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L225-L253) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1051-L1052)

```diff
-       parse(rr) {
-         this.radius = rr.radius, this.height = rr.height, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
+       toGammaSpace() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new TU;
+         return this.toGammaSpaceToRef(oU, UU), oU
+       }
+       toGammaSpaceToRef(UU) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)) : (UU.r = ZU(this.r), UU.g = ZU(this.g), UU.b = ZU(this.b)), this
+       }
+       static HSVtoRGBToRef(UU, oU, yU, qU) {
+         const RU = yU * oU,
+           DU = UU / 60,
+           VU = RU * (1 - Math.abs(DU % 2 - 1));
+         let kU = 0,
+           MU = 0,
+           ZU = 0;
+         DU >= 0 && DU <= 1 ? (kU = RU, MU = VU) : DU >= 1 && DU <= 2 ? (kU = VU, MU = RU) : DU >= 2 && DU <= 3 ? (MU = RU, ZU = VU) : DU >= 3 && DU <= 4 ? (MU = VU, ZU = RU) : DU >= 4 && DU <= 5 ? (kU = VU, ZU = RU) : DU >= 5 && DU <= 6 && (kU = RU, ZU = VU);
+ ... (13 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1054-L1062` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L255-L258) · [Before (L1054-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1054-L1062)

```diff
-     }
-     class br extends Cr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new pr.r(0, 1, 0),
-           Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new pr.r(0, 1, 0);
-         super(rr, Lr, tr), this.direction1 = sr, this.direction2 = Kr
+       static FromArrayToRef(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         yU.r = UU[oU], yU.g = UU[oU + 1], yU.b = UU[oU + 2]
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1064-L1068` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L260-L261) · [Before (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1064-L1068)

```diff
-       startDirectionFunction(rr, Lr, tr, Kr) {
-         const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
-           br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
-           kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
-         Kr ? Lr.jtr(Cr, br, kr) : pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
+       static FromInts(UU, oU, yU) {
+         return new TU(UU / 255, oU / 255, yU / 255)
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1070-L1072` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L263-L265) · [Before (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1070-L1072)

```diff
-       clone() {
-         const rr = new br(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
-         return Kr.e.DeepCopy(this, rr), rr
+       static Lerp(UU, oU, yU) {
+         const qU = new TU(0, 0, 0);
+         return TU.LerpToRef(UU, oU, yU, qU), qU
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1074-L1075` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L267-L268) · [Before (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1074-L1075)

```diff
-       applyToShader(rr) {
-         rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
+       static LerpToRef(UU, oU, yU, qU) {
+         qU.r = UU.r + (oU.r - UU.r) * yU, qU.g = UU.g + (oU.g - UU.g) * yU, qU.b = UU.b + (oU.b - UU.b) * yU
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1077-L1078` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L270-L280) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1077-L1078)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
+       static Hermite(UU, oU, yU, qU, RU) {
+         const DU = RU * RU,
+           VU = RU * DU,
+           kU = 2 * VU - 3 * DU + 1,
+           MU = -2 * VU + 3 * DU,
+           ZU = VU - 2 * DU + RU,
+           nU = VU - DU,
+           hU = UU.r * kU + yU.r * MU + oU.r * ZU + qU.r * nU,
+           PU = UU.g * kU + yU.g * MU + oU.g * ZU + qU.g * nU,
+           pU = UU.b * kU + yU.b * MU + oU.b * ZU + qU.b * nU;
+         return new TU(hU, PU, pU)
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1080-L1081` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L282-L284) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1080-L1081)

```diff
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
+       static Hermite1stDerivative(UU, oU, yU, qU, RU) {
+         const DU = TU.Black();
+         return this.Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU), DU
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1083-L1084` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L286-L288) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1083-L1084)

```diff
-       getClassName() {
-         return "CylinderDirectedParticleEmitter"
+       static Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU) {
+         const VU = RU * RU;
+         DU.r = 6 * (VU - RU) * UU.r + (3 * VU - 4 * RU + 1) * oU.r + 6 * (-VU + RU) * yU.r + (3 * VU - 2 * RU) * qU.r, DU.g = 6 * (VU - RU) * UU.g + (3 * VU - 4 * RU + 1) * oU.g + 6 * (-VU + RU) * yU.g + (3 * VU - 2 * RU) * qU.g, DU.b = 6 * (VU - RU) * UU.b + (3 * VU - 4 * RU + 1 … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1086-L1088` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L290-L291) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1086-L1088)

```diff
-       serialize() {
-         const rr = super.serialize();
-         return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
+       static Red() {
+         return new TU(1, 0, 0)
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1090-L1091` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L293-L294) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1090-L1091)

```diff
-       parse(rr) {
-         super.parse(rr), pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
+       static Green() {
+         return new TU(0, 1, 0)
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1093-L1112` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L296-L297) · [Before (L1093-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1093-L1112)

```diff
-     }
-   },
-   54871: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => ML
-     });
-     var pr = tr(41056),
-       sr = tr(39312),
-       Kr = tr(39282),
-       Cr = tr(42911),
-       br = tr(54880),
-       kr = tr(39303),
-       Sr = tr(43063),
-       Rr = tr(39406),
-       Nr = tr(41064),
-       yr = tr(41024),
- ... (4 more removed lines; see GitHub link above)
+       static Blue() {
+         return new TU(0, 0, 1)
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1114-L1118` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L299-L300) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1114-L1118)

```diff
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
-           Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
-           br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
-         pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
+       static Black() {
+         return new TU(0, 0, 0)
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1120-L1121` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L302-L303) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1120-L1121)

```diff
-       startPositionFunction(rr, Lr, tr, pr) {
-         pr ? Lr.jtr(0, 0, 0) : Kr.r.TransformCoordinatesFromFloatsToRef(0, 0, 0, rr, Lr)
+       static get BlackReadOnly() {
+         return TU._BlackReadOnly
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1123-L1125` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L305-L306) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1123-L1125)

```diff
-       clone() {
-         const rr = new Br;
-         return yr.e.DeepCopy(this, rr), rr
+       static White() {
+         return new TU(1, 1, 1)
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1127-L1128` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L308-L309) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1127-L1128)

```diff
-       applyToShader(rr) {
-         rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
+       static Purple() {
+         return new TU(.5, 0, .5)
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1130-L1131` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L311-L312) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1130-L1131)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
+       static Magenta() {
+         return new TU(1, 0, 1)
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1133-L1134` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L314-L315) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1133-L1134)

```diff
-       getEffectDefines() {
-         return "#define POINTEMITTER"
+       static Yellow() {
+         return new TU(1, 1, 0)
```

#### 75. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1136-L1137` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L317-L318) · [Before (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1136-L1137)

```diff
-       getClassName() {
-         return "PointParticleEmitter"
+       static Gray() {
+         return new TU(.5, .5, .5)
```

#### 76. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1139-L1141` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L320-L321) · [Before (L1139-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1139-L1141)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
+       static Teal() {
+         return new TU(0, 1, 1)
```

#### 77. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1143-L1144` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L323-L324) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1143-L1144)

```diff
-       parse(rr) {
-         Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
+       static Random() {
+         return new TU(Math.random(), Math.random(), Math.random())
```

#### 78. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1149-L1169` → after: `L330-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L330-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L330-L334) · [Before (L1149-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1149-L1169)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.radius = rr, this.radiusRange = Lr, this.directionRandomizer = tr
-       }
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = tr.position.subtract(rr.getTranslation()).normalize(),
-           Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
-           br = (0, qr.RandomRange)(0, this.directionRandomizer),
-           kr = (0, qr.RandomRange)(0, this.directionRandomizer);
-         sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
-       }
-       startPositionFunction(rr, Lr, tr, pr) {
-         const sr = this.radius - (0, qr.RandomRange)(0, this.radius * this.radiusRange),
-           Cr = (0, qr.RandomRange)(0, 1),
-           br = (0, qr.RandomRange)(0, 2 * Math.PI),
- ... (5 more removed lines; see GitHub link above)
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = UU, this.g = oU, this.b = yU, this.a = qU
```

#### 79. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1171-L1173` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L336-L337) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1171-L1173)

```diff
-       clone() {
-         const rr = new ar(this.radius, this.directionRandomizer);
-         return yr.e.DeepCopy(this, rr), rr
+       LVU() {
+         return [this.r, this.g, this.b, this.a]
```

#### 80. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1175-L1176` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L339-L341) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1175-L1176)

```diff
-       applyToShader(rr) {
-         rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
+       toArray(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, UU[oU + 3] = this.a, this
```

#### 81. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1178-L1179` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L343-L345) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1178-L1179)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
+       nT(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = UU[oU], this.g = UU[oU + 1], this.b = UU[oU + 2], this.a = UU[oU + 3], this
```

#### 82. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1181-L1182` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L347-L348) · [Before (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1181-L1182)

```diff
-       getEffectDefines() {
-         return "#define HEMISPHERICEMITTER"
+       equals(UU) {
+         return UU && this.r === UU.r && this.g === UU.g && this.b === UU.b && this.a === UU.a
```

#### 83. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1184-L1185` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L350-L351) · [Before (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1184-L1185)

```diff
-       getClassName() {
-         return "HemisphericParticleEmitter"
+       add(UU) {
+         return new hU(this.r + UU.r, this.g + UU.g, this.b + UU.b, this.a + UU.a)
```

#### 84. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1187-L1189` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L353-L354) · [Before (L1187-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1187-L1189)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.radius = this.radius, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
+       addToRef(UU, oU) {
+         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU.a = this.a + UU.a, oU
```

#### 85. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1191-L1192` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L356-L357) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1191-L1192)

```diff
-       parse(rr) {
-         this.radius = rr.radius, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
+       addInPlace(UU) {
+         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this.a += UU.a, this
```

#### 86. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1194-L1217` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L359-L360) · [Before (L1194-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1194-L1217)

```diff
-     }
-     class er {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.radius = rr, this.radiusRange = Lr, this.directionRandomizer = tr
-       }
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = tr.position.subtract(rr.getTranslation()).normalize(),
-           Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
-           br = (0, qr.RandomRange)(0, this.directionRandomizer),
-           kr = (0, qr.RandomRange)(0, this.directionRandomizer);
-         sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
-       }
-       startPositionFunction(rr, Lr, tr, pr) {
- ... (8 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(UU, oU, yU, qU) {
+         return this.r += UU, this.g += oU, this.b += yU, this.a += qU, this
```

#### 87. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1219-L1221` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L362-L363) · [Before (L1219-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1219-L1221)

```diff
-       clone() {
-         const rr = new er(this.radius, this.directionRandomizer);
-         return yr.e.DeepCopy(this, rr), rr
+       subtract(UU) {
+         return new hU(this.r - UU.r, this.g - UU.g, this.b - UU.b, this.a - UU.a)
```

#### 88. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1223-L1224` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L365-L366) · [Before (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1223-L1224)

```diff
-       applyToShader(rr) {
-         rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
+       subtractToRef(UU, oU) {
+         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU.a = this.a - UU.a, oU
```

#### 89. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1226-L1227` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L368-L369) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1226-L1227)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
+       zZU(UU) {
+         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this.a -= UU.a, this
```

#### 90. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1229-L1230` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L371-L372) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1229-L1230)

```diff
-       getEffectDefines() {
-         return "#define SPHEREEMITTER"
+       subtractFromFloats(UU, oU, yU, qU) {
+         return new hU(this.r - UU, this.g - oU, this.b - yU, this.a - qU)
```

#### 91. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1232-L1233` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L374-L375) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1232-L1233)

```diff
-       getClassName() {
-         return "SphereParticleEmitter"
+       subtractFromFloatsToRef(UU, oU, yU, qU, RU) {
+         return RU.r = this.r - UU, RU.g = this.g - oU, RU.b = this.b - yU, RU.a = this.a - qU, RU
```

#### 92. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1235-L1237` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L377-L378) · [Before (L1235-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1235-L1237)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.radius = this.radius, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
+       scale(UU) {
+         return new hU(this.r * UU, this.g * UU, this.b * UU, this.a * UU)
```

#### 93. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1239-L1240` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L380-L381) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1239-L1240)

```diff
-       parse(rr) {
-         this.radius = rr.radius, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
+       scaleInPlace(UU) {
+         return this.r *= UU, this.g *= UU, this.b *= UU, this.a *= UU, this
```

#### 94. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1242-L1248` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L383-L384) · [Before (L1242-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1242-L1248)

```diff
-     }
-     class Zr extends er {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kr.r(0, 1, 0),
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0);
-         super(rr), this.direction1 = Lr, this.direction2 = tr
+       scaleToRef(UU, oU) {
+         return oU.r = this.r * UU, oU.g = this.g * UU, oU.b = this.b * UU, oU.a = this.a * UU, oU
```

#### 95. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1250-L1254` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L386-L387) · [Before (L1250-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1250-L1254)

```diff
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
-           Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
-           br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
-         pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
+       scaleAndAddToRef(UU, oU) {
+         return oU.r += this.r * UU, oU.g += this.g * UU, oU.b += this.b * UU, oU.a += this.a * UU, oU
```

#### 96. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1256-L1258` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L389-L393) · [Before (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1256-L1258)

```diff
-       clone() {
-         const rr = new Zr(this.radius, this.direction1, this.direction2);
-         return yr.e.DeepCopy(this, rr), rr
+       clampToRef() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         return yU.r = (0, DU.Clamp)(this.r, UU, oU), yU.g = (0, DU.Clamp)(this.g, UU, oU), yU.b = (0, DU.Clamp)(this.b, UU, oU), yU.a = (0, DU.Clamp)(this.a, UU, oU), yU
```

#### 97. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1260-L1261` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L395-L396) · [Before (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1260-L1261)

```diff
-       applyToShader(rr) {
-         rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
+       multiply(UU) {
+         return new hU(this.r * UU.r, this.g * UU.g, this.b * UU.b, this.a * UU.a)
```

#### 98. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1263-L1264` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L398-L399) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1263-L1264)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
+       multiplyToRef(UU, oU) {
+         return oU.r = this.r * UU.r, oU.g = this.g * UU.g, oU.b = this.b * UU.b, oU.a = this.a * UU.a, oU
```

#### 99. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1266-L1267` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L401-L402) · [Before (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1266-L1267)

```diff
-       getEffectDefines() {
-         return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
+       multiplyInPlace(UU) {
+         return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this.a *= UU.a, this
```

#### 100. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1269-L1270` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L404-L405) · [Before (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1269-L1270)

```diff
-       getClassName() {
-         return "SphereDirectedParticleEmitter"
+       multiplyByFloats(UU, oU, yU, qU) {
+         return new hU(this.r * UU, this.g * oU, this.b * yU, this.a * qU)
```

#### 101. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1272-L1274` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L407-L408) · [Before (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1272-L1274)

```diff
-       serialize() {
-         const rr = super.serialize();
-         return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
+       divide(UU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 102. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1276-L1277` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L410-L411) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1276-L1277)

```diff
-       parse(rr) {
-         super.parse(rr), Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
+       divideToRef(UU, oU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 103. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1279-L1283` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L413-L414) · [Before (L1279-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1279-L1283)

```diff
-     }
-     var vr = tr(41020);
-     class wr {
-       get radius() {
-         return this._radius
+       divideInPlace(UU) {
+         throw new ReferenceError("Can not divide a color")
```

#### 104. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1285-L1286` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L416-L417) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1285-L1286)

```diff
-       set radius(rr) {
-         this._radius = rr, this._buildHeight()
+       minimizeInPlace(UU) {
+         return this.r = Math.min(this.r, UU.r), this.g = Math.min(this.g, UU.g), this.b = Math.min(this.b, UU.b), this.a = Math.min(this.a, UU.a), this
```

#### 105. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1288-L1289` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L419-L420) · [Before (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1288-L1289)

```diff
-       get angle() {
-         return this._angle
+       maximizeInPlace(UU) {
+         return this.r = Math.max(this.r, UU.r), this.g = Math.max(this.g, UU.g), this.b = Math.max(this.b, UU.b), this.a = Math.max(this.a, UU.a), this
```

#### 106. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1291-L1292` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L422-L423) · [Before (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1291-L1292)

```diff
-       set angle(rr) {
-         this._angle = rr, this._buildHeight()
+       minimizeInPlaceFromFloats(UU, oU, yU, qU) {
+         return this.r = Math.min(UU, this.r), this.g = Math.min(oU, this.g), this.b = Math.min(yU, this.b), this.a = Math.min(qU, this.a), this
```

#### 107. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1294-L1295` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L425-L426) · [Before (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1294-L1295)

```diff
-       _buildHeight() {
-         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
+       maximizeInPlaceFromFloats(UU, oU, yU, qU) {
+         return this.r = Math.max(UU, this.r), this.g = Math.max(oU, this.g), this.b = Math.max(yU, this.b), this.a = Math.max(qU, this.a), this
```

#### 108. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1297-L1320` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L428-L429) · [Before (L1297-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1297-L1320)

```diff
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.directionRandomizer = tr, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Lr, this.radius = rr
-       }
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = tr.position.subtract(rr.getTranslation()).normalize(),
-           Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
-           br = (0, qr.RandomRange)(0, this.directionRandomizer),
-           kr = (0, qr.RandomRange)(0, this.directionRandomizer);
-         sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
-       }
-       startPositionFunction(rr, Lr, tr, pr) {
-         const sr = (0, qr.RandomRange)(0, 2 * Math.PI);
-         let Cr;
- ... (8 more removed lines; see GitHub link above)
+       floorToRef(UU) {
+         throw new ReferenceError("Can not floor a color")
```

#### 109. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1322-L1324` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L431-L432) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1322-L1324)

```diff
-       clone() {
-         const rr = new wr(this._radius, this._angle, this.directionRandomizer);
-         return yr.e.DeepCopy(this, rr), rr
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 110. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1326-L1327` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L434-L435) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1326-L1327)

```diff
-       applyToShader(rr) {
-         rr.setFloat2("radius", this._radius, this.radiusRange), rr.setFloat("coneAngle", this._angle), rr.setFloat2("height", this._height, this.heightRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
+       fractToRef(UU) {
+         throw new ReferenceError("Can not fract a color")
```

#### 111. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1329-L1330` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L437-L438) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1329-L1330)

```diff
-       buildUniformLayout(rr) {
-         rr.addUniform("radius", 2), rr.addUniform("coneAngle", 1), rr.addUniform("height", 2), rr.addUniform("directionRandomizer", 1)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 112. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1332-L1334` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L440-L441) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1332-L1334)

```diff
-       getEffectDefines() {
-         let rr = "#define CONEEMITTER";
-         return this.emitFromSpawnPointOnly && (rr += "\n#define CONEEMITTERSPAWNPOINT"), rr
+       fp() {
+         throw new ReferenceError("Can not negate a color")
```

#### 113. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1336-L1337` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L443-L444) · [Before (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1336-L1337)

```diff
-       getClassName() {
-         return "ConeParticleEmitter"
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
```

#### 114. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1339-L1341` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L446-L447) · [Before (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1339-L1341)

```diff
-       serialize() {
-         const rr = {};
-         return rr.type = this.getClassName(), rr.radius = this._radius, rr.angle = this._angle, rr.directionRandomizer = this.directionRandomizer, rr.radiusRange = this.radiusRange, rr.heightRange = this.heightRange, rr.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, rr
+       negateToRef(UU) {
+         throw new ReferenceError("Can not negate a color")
```

#### 115. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1343-L1344` → after: `L449-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L449-L451) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1343-L1344)

```diff
-       parse(rr) {
-         this.radius = rr.radius, this.angle = rr.angle, this.directionRandomizer = rr.directionRandomizer, this.radiusRange = void 0 !== rr.radiusRange ? rr.radiusRange : 1, this.heightRange = void 0 !== rr.heightRange ? rr.heightRange : 1, this.emitFromSpawnPointOnly = void 0 != … [truncated]
+       equalsWithEpsilon(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU.b;
+         return (0, DU.WithinEpsilon)(this.r, UU.r, oU) && (0, DU.WithinEpsilon)(this.g, UU.g, oU) && (0, DU.WithinEpsilon)(this.b, UU.b, oU) && (0, DU.WithinEpsilon)(this.a, UU.a, oU)
```

#### 116. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1346-L1359` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L453-L454) · [Before (L1346-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1346-L1359)

```diff
-     }
-     class xr extends wr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0),
-           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0);
-         super(rr, Lr), this.direction1 = tr, this.direction2 = pr
-       }
-       startDirectionFunction(rr, Lr, tr, pr) {
-         const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
-           Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
-           br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
-         pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
+       PnU(UU, oU, yU, qU) {
+         return this.r === UU && this.g === oU && this.b === yU && this.a === qU
```

#### 117. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1361-L1363` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L456-L457) · [Before (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1361-L1363)

```diff
-       clone() {
-         const rr = new xr(this.radius, this.angle, this.direction1, this.direction2);
-         return yr.e.DeepCopy(this, rr), rr
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
```

#### 118. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1365-L1366` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L459-L460) · [Before (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1365-L1366)

```diff
-       applyToShader(rr) {
-         super.applyToShader(rr), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
+       getClassName() {
+         return "Color4"
```

#### 119. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1368-L1369` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L462-L464) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1368-L1369)

```diff
-       buildUniformLayout(rr) {
-         super.buildUniformLayout(rr), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
+       getHashCode() {
+         let UU = 255 * this.r | 0;
+         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU = 397 * UU ^ 255 * this.a, UU
```

#### 120. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1371-L1372` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L466-L467) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1371-L1372)

```diff
-       getEffectDefines() {
-         return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
+       clone() {
+         return (new hU).Av(this)
```

#### 121. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1374-L1375` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L469-L470) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1374-L1375)

```diff
-       getClassName() {
-         return "ConeDirectedParticleEmitter"
+       Av(UU) {
+         return this.r = UU.r, this.g = UU.g, this.b = UU.b, this.a = UU.a, this
```

#### 122. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1377-L1379` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L472-L473) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1377-L1379)

```diff
-       serialize() {
-         const rr = super.serialize();
-         return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
+       KqU(UU, oU, yU, qU) {
+         return this.r = UU, this.g = oU, this.b = yU, this.a = qU, this
```

#### 123. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1381-L1382` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L475-L476) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1381-L1382)

```diff
-       parse(rr) {
-         super.parse(rr), Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
+       set(UU, oU, yU, qU) {
+         return this.KqU(UU, oU, yU, qU)
```

#### 124. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1384-L1387` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L478-L479) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1384-L1387)

```diff
-     }
-     class jr {
-       get mesh() {
-         return this._mesh
+       jyU(UU) {
+         return this.r = this.g = this.b = this.a = UU, this
```

#### 125. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1389-L1390` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L481-L488) · [Before (L1389-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1389-L1390)

```diff
-       set mesh(rr) {
-         this._mesh !== rr && (this._mesh = rr, rr ? (this._indices = rr.zKr(), this._positions = rr.getVerticesData(Cr.m.PositionKind), this._normals = rr.getVerticesData(Cr.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+       toHexString() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = Math.round(255 * this.r),
+           yU = Math.round(255 * this.g),
+           qU = Math.round(255 * this.b);
+         if (UU) return "#" + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU) + (0, DU.ToHex)(qU);
+         const RU = Math.round(255 * this.a);
+         return "#" + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU) + (0, DU.ToHex)(qU) + (0, DU.ToHex)(RU)
```

#### 126. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1392-L1743` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L490-L491) · [Before (L1392-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1392-L1743)

```diff
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Kr.r.Zero(), this._mesh = null, this.direction1 = new Kr.r(0, 1, 0), this.direction2 = new Kr.r(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = rr
-       }
-       startDirectionFunction(rr, Lr, tr, pr) {
-         if (this.useMeshNormalsForDirection && this._normals) return void Kr.r.TransformNormalToRef(this._storedNormal, rr, Lr);
-         const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
-           Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
-           br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
-         pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
-       }
-       startPositionFunction(rr, Lr, tr, pr) {
-         if (!this._indices || !this._positions) return;
-         const sr = 3 * (Math.random() * (this._indices.length / 3) | 0),
-           Cr = Math.random(),
-           br = Math.random() * (1 - Cr),
- ... (336 more removed lines; see GitHub link above)
+       fromHexString(UU) {
+         return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255, 9 === UU.length && (this.a = parseInt(UU.substrin … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1745-L1774` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L493-L496) · [Before (L1745-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1745-L1774)

```diff
-       _reset() {
-         this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = lr._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
-       }
-       copyTo(rr) {
-         rr.position.gJ(this.position), this._properties.initialDirection ? rr._properties.initialDirection ? rr._properties.initialDirection.gJ(this._properties.initialDirection) : rr._properties.initialDirection = this._properties.initialDirection.clone() : rr._properties.initia … [truncated]
-       }
-     }
-     lr._Count = 0;
-     var fr = tr(43699);
-     class ur {
-       get currentFrame() {
-         return this._currentFrame
-       }
-       get _evaluatedFrom() {
-         return this._playbackFrom
-       }
- ... (14 more removed lines; see GitHub link above)
+       toLinearSpace() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new hU;
+         return this.toLinearSpaceToRef(oU, UU), oU
```

#### 128. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1776-L1777` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L498-L499) · [Before (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1776-L1777)

```diff
-       get currentValue() {
-         return this._currentValue
+       toLinearSpaceToRef(UU) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = MU(this.r), UU.g = MU(this.g), UU.b = MU(this.b)) : (UU.r = kU(this.r), UU.g = kU(this.g), UU.b = kU(this.b)), UU.a = this.a, this
```

#### 129. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1779-L1780` → after: `L501-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L501-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L501-L533) · [Before (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1779-L1780)

```diff
-       get targetPath() {
-         return this._targetPath
+       toGammaSpace() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new hU;
+         return this.toGammaSpaceToRef(oU, UU), oU
+       }
+       toGammaSpaceToRef(UU) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)) : (UU.r = ZU(this.r), UU.g = ZU(this.g), UU.b = ZU(this.b)), UU.a = this.a, this
+       }
+       static FromHexString(UU) {
+         return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length ? new hU(0, 0, 0, 0) : new hU(0, 0, 0, 1).fromHexString(UU)
+       }
+       static Lerp(UU, oU, yU) {
+         return hU.LerpToRef(UU, oU, yU, new hU)
+       }
+       static LerpToRef(UU, oU, yU, qU) {
+         return qU.r = UU.r + (oU.r - UU.r) * yU, qU.g = UU.g + (oU.g - UU.g) * yU, qU.b = UU.b + (oU.b - UU.b) * yU, qU.a = UU.a + (oU.a - UU.a) * yU, qU
+ ... (17 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1782-L1783` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L535-L537) · [Before (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1782-L1783)

```diff
-       get target() {
-         return this._currentActiveTarget
+       static Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU) {
+         const VU = RU * RU;
+         DU.r = 6 * (VU - RU) * UU.r + (3 * VU - 4 * RU + 1) * oU.r + 6 * (-VU + RU) * yU.r + (3 * VU - 2 * RU) * qU.r, DU.g = 6 * (VU - RU) * UU.g + (3 * VU - 4 * RU + 1) * oU.g + 6 * (-VU + RU) * yU.g + (3 * VU - 2 * RU) * qU.g, DU.b = 6 * (VU - RU) * UU.b + (3 * VU - 4 * RU + 1 … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1785-L1786` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L539-L541) · [Before (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1785-L1786)

```diff
-       get isAdditive() {
-         return this._host && this._host.isAdditive
+       static FromColor3(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new hU(UU.r, UU.g, UU.b, oU)
```

#### 132. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1788-L1810` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L543) · [Before (L1788-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1788-L1810)

```diff
-       constructor(rr, Lr, tr, pr) {
-         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
-             key: 0,
-             repeatCount: 0,
-             CC: this._getCorrectLoopMode()
-           }, this._animation.dataType === fr.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Kr.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
-           const rr = {
-             frame: 0,
-             value: this._keys[0].value
-           };
-           this._keys.splice(0, 0, rr)
-         }
-         if (this.dN instanceof Array) {
-           let rr = 0;
-           for (const Lr of this.dN) this._preparePath(Lr, rr), this._getOriginalValues(rr), rr++;
-           this._targetIsArray = !0
- ... (7 more removed lines; see GitHub link above)
+       static FromArray(UU) {
```

#### 133. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1812-L2024` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L545) · [Before (L1812-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L1812-L2024)

```diff
-         const tr = this._animation.targetPropertyPath;
-         if (tr.length > 1) {
-           let pr = rr;
-           for (let rr = 0; rr < tr.length - 1; rr++) {
-             const Lr = tr[rr];
-             if (pr = pr[Lr], void 0 === pr) throw new Error(`Invalid property (${Lr}) in property path (${tr.join(".")})`)
-           }
-           this._targetPath = tr[tr.length - 1], this._activeTargets[Lr] = pr
-         } else this._targetPath = tr[0], this._activeTargets[Lr] = rr;
-         if (void 0 === this._activeTargets[Lr][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${tr.join(".")})`)
-       }
-       get animation() {
-         return this._animation
-       }
-       reset() {
-         if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
- ... (197 more removed lines; see GitHub link above)
+         return new hU(UU[oU], UU[oU + 1], UU[oU + 2], UU[oU + 3])
```

#### 134. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2026-L2590` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L547) · [Before (L2026-L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2026-L2590)

```diff
-     }
-     var Hr = tr(42683);
-     class Er {
-       get syncRoot() {
-         return this._syncRoot
-       }
-       get masterFrame() {
-         return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
-       }
-       get weight() {
-         return this._weight
-       }
-       set weight(rr) {
-         this._weight = -1 !== rr ? Math.min(Math.max(rr, 0), 1) : -1
-       }
-       get speedRatio() {
- ... (549 more removed lines; see GitHub link above)
+       static FromArrayToRef(UU) {
```

#### 135. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2769-L2770` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L550) · [Before (L2769-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2769-L2770)

```diff
-         const pr = Wr._TmpQuat;
-         this.getRotationQuaternionToRef(rr, Lr, pr), pr.toEulerAnglesToRef(tr)
+         yU.r = UU[oU], yU.g = UU[oU + 1], yU.b = UU[oU + 2], yU.a = UU[oU + 3]
```

#### 136. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2772-L2802` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L552-L564) · [Before (L2772-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2772-L2802)

```diff
-       getRotationQuaternion() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const tr = Kr.e.Identity();
-         return this.getRotationQuaternionToRef(rr, Lr, tr), tr
-       }
-       getRotationQuaternionToRef() {
-         let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Lr = arguments.length > 2 ? arguments[2] : void 0;
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Lr.gJ(this._localRotation);
-         else {
-           const tr = Wr._TmpMats[0],
-             pr = this.getAbsoluteMatrix();
-           rr ? pr.multiplyToRef(rr.getWorldMatrix(), tr) : tr.gJ(pr), tr.multiplyAtIndex(0, this._scalingDeterminant), tr.multiplyAtIndex(1, this._scalingDeterminant), tr.multiplyAtIndex(2, this._scalingDeterminant), tr.decompose(void 0, Lr, void 0)
-         }
-       }
- ... (15 more removed lines; see GitHub link above)
+       static FromInts(UU, oU, yU, qU) {
+         return new hU(UU / 255, oU / 255, yU / 255, qU / 255)
+       }
+       static CheckColors4(UU, oU) {
+         if (UU.length === 3 * oU) {
+           const oU = [];
+           for (let yU = 0; yU < UU.length; yU += 3) {
+             const qU = yU / 3 * 4;
+             oU[qU] = UU[yU], oU[qU + 1] = UU[yU + 1], oU[qU + 2] = UU[yU + 2], oU[qU + 3] = 1
+           }
+           return oU
+         }
+         return UU
```

#### 137. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2861-L2865` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L572-L587) · [Before (L2861-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2861-L2865)

```diff
-     function Gr(rr, Lr) {
-       const tr = Lr._colorGradients;
-       pr.g.GetCurrentGradient(Lr._ratio, tr, ((Lr, tr, pr) => {
-         Lr !== rr._properties.currentColorGradient && (rr._properties.currentColor1.gJ(rr._properties.currentColor2), tr.getColorToRef(rr._properties.currentColor2), rr._properties.currentColorGradient = Lr), Rr.f.LerpToRef(rr._properties.currentColor1, rr._properties.currentColo … [truncated]
-       }))
+     function mU() {
+       pU || (pU = !0, Object.defineProperties(TU.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(hU.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, VU.e)("BABYLON.Color3", TU), (0, VU.e)("BABYLON.Color4", hU))
```

#### 138. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2867-L2869` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L589-L603) · [Before (L2867-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2867-L2869)

```diff
- 
-     function Qr(rr, Lr) {
-       rr.colorStep.scaleToRef(Lr._scaledUpdateSpeed, Lr._scaledColorStep), rr.color.addInPlace(Lr._scaledColorStep), rr.color.a < 0 && (rr.color.a = 0)
+   },
+   39979: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       d: () => qU,
+       h: () => RU
+     });
+     const qU = 1 / 2.2,
+       RU = 2.2;
+     Math.sqrt(5);
+     let DU = .001
+   },
+   40012: (UU, oU, yU) => {
+     function qU(UU) {
+       return parseInt(UU.toString().replace(/\W/g, ""))
```

#### 139. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2873-L2875` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L607-L608) · [Before (L2873-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2873-L2875)

```diff
-       pr.g.GetCurrentGradient(Lr._ratio, Lr._angularSpeedGradients, ((Lr, tr, pr) => {
-         Lr !== rr._properties.currentAngularSpeedGradient && (rr._properties.currentAngularSpeed1 = rr._properties.currentAngularSpeed2, rr._properties.currentAngularSpeed2 = tr.getFactor(), rr._properties.currentAngularSpeedGradient = Lr), rr.angularSpeed = (0, qr.Lerp)(rr._prop … [truncated]
-       }))
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(UU - oU) <= yU
```

#### 140. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2878-L2879` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L611-L613) · [Before (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2878-L2879)

```diff
-     function zr(rr, Lr) {
-       rr.angle += rr.angularSpeed * Lr._scaledUpdateSpeed
+     function DU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return UU < oU - qU || UU > yU + qU
```

#### 141. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2883` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L617) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2883)

```diff
-       Lr.particleEmitterType.startDirectionFunction(Lr._emitterWorldMatrix, rr.direction, rr, Lr.isLocal, Lr._emitterInverseWorldMatrix)
+       return UU === oU ? UU : Math.random() * (oU - UU) + UU
```

#### 142. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2886-L2887` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L620-L621) · [Before (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2886-L2887)

```diff
-     function rL(rr, Lr) {
-       Lr.startDirectionFunction(Lr._emitterWorldMatrix, rr.direction, rr, Lr.isLocal)
+     function kU(UU, oU, yU) {
+       return UU + (oU - UU) * yU
```

#### 143. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2890-L2891` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L624-L626) · [Before (L2890-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2890-L2891)

```diff
-     function LL(rr, Lr) {
-       rr._properties.currentVelocityGradient = Lr._velocityGradients[0], rr._properties.currentVelocity1 = rr._properties.currentVelocityGradient.getFactor(), Lr._velocityGradients.length > 1 ? rr._properties.currentVelocity2 = Lr._velocityGradients[1].getFactor() : rr._propertie … [truncated]
+     function MU(UU, oU, yU) {
+       let qU = CU(oU - UU, 360);
+       return qU > 180 && (qU -= 360), UU + qU * hU(yU)
```

#### 144. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2894-L2895` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L629-L631) · [Before (L2894-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2894-L2895)

```diff
-     function tL(rr, Lr) {
-       rr._properties.currentLimitVelocityGradient = Lr._limitVelocityGradients[0], rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocityGradient.getFactor(), Lr._limitVelocityGradients.length > 1 ? rr._properties.currentLimitVelocity2 = Lr._limitVelocityGradi … [truncated]
+     function ZU(UU, oU, yU) {
+       let qU;
+       return qU = UU != oU ? hU((yU - UU) / (oU - UU)) : 0, qU
```

#### 145. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2898-L2901` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L634-L637) · [Before (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2898-L2901)

```diff
-     function pL(rr, Lr) {
-       pr.g.GetCurrentGradient(Lr._ratio, Lr._velocityGradients, ((Lr, tr, pr) => {
-         Lr !== rr._properties.currentVelocityGradient && (rr._properties.currentVelocity1 = rr._properties.currentVelocity2, rr._properties.currentVelocity2 = tr.getFactor(), rr._properties.currentVelocityGradient = Lr), rr._properties.directionScale *= (0, qr.Lerp)(rr._propertie … [truncated]
-       }))
+     function nU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU,
+         VU = RU * DU;
+       return UU * (2 * VU - 3 * DU + 1) + yU * (-2 * VU + 3 * DU) + oU * (VU - 2 * DU + RU) + qU * (VU - DU)
```

#### 146. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2904-L2909` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L640-L642) · [Before (L2904-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2904-L2909)

```diff
-     function sL(rr, Lr) {
-       pr.g.GetCurrentGradient(Lr._ratio, Lr._limitVelocityGradients, ((tr, pr, sr) => {
-         tr !== rr._properties.currentLimitVelocityGradient && (rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocity2, rr._properties.currentLimitVelocity2 = pr.getFactor(), rr._properties.currentLimitVelocityGradient = tr);
-         const Kr = (0, qr.Lerp)(rr._properties.currentLimitVelocity1, rr._properties.currentLimitVelocity2, sr);
-         rr.direction.length() > Kr && rr.direction.scaleInPlace(Lr.limitVelocityDamping)
-       }))
+     function TU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU;
+       return 6 * (DU - RU) * UU + (3 * DU - 4 * RU + 1) * oU + 6 * (-DU + RU) * yU + (3 * DU - 2 * RU) * qU
```

#### 147. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2913-L2941` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L646-L648) · [Before (L2913-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2913-L2941)

```diff
-       rr.direction.scaleToRef(rr._properties.directionScale, rr._properties.scaledDirection)
-     }
- 
-     function CL(rr, Lr) {
-       Lr.particleEmitterType.startPositionFunction(Lr._emitterWorldMatrix, rr.position, rr, Lr.isLocal)
-     }
- 
-     function bL(rr, Lr) {
-       Lr.startPositionFunction(Lr._emitterWorldMatrix, rr.position, rr, Lr.isLocal)
-     }
- 
-     function kL(rr, Lr) {
-       rr._properties.localPosition ? rr._properties.localPosition.gJ(rr.position) : rr._properties.localPosition = rr.position.clone(), Kr.r.TransformCoordinatesToRef(rr._properties.localPosition, Lr._emitterWorldMatrix, rr.position)
-     }
- 
-     function SL(rr, Lr) {
- ... (13 more removed lines; see GitHub link above)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(yU, Math.max(oU, UU))
```

#### 148. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2944-L2945` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L651-L652) · [Before (L2944-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2944-L2945)

```diff
-     function yL(rr, Lr) {
-       rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2 ? (rr._properties.randomNoiseCoordinates1.jtr(Math.random(), Math.random(), Math.random()), rr._properties.randomNoiseCoordinates2.jtr(Math.random(), Math.random(), Math.random())) : (rr._prope … [truncated]
+     function PU(UU) {
+       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
```

#### 149. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2948-L2958` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L655-L657) · [Before (L2948-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2948-L2958)

```diff
-     function qL(rr, Lr) {
-       const tr = Lr._noiseTextureData,
-         pr = Lr._noiseTextureSize;
-       if (tr && pr && rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2) {
-         const sr = Lr._fetchR(rr._properties.randomNoiseCoordinates1.x, rr._properties.randomNoiseCoordinates1.y, pr.width, pr.height, tr),
-           Cr = Lr._fetchR(rr._properties.randomNoiseCoordinates1.z, rr._properties.randomNoiseCoordinates2.x, pr.width, pr.height, tr),
-           br = Lr._fetchR(rr._properties.randomNoiseCoordinates2.y, rr._properties.randomNoiseCoordinates2.z, pr.width, pr.height, tr),
-           kr = Kr.k.ra[0],
-           Sr = Kr.k.ra[1];
-         kr.jtr((2 * sr - 1) * Lr.noiseStrength.x, (2 * Cr - 1) * Lr.noiseStrength.y, (2 * br - 1) * Lr.noiseStrength.z), kr.scaleToRef(Lr._tempScaledUpdateSpeed, Sr), rr.direction.addInPlace(Sr)
-       }
+     function pU(UU) {
+       const oU = UU.toString(16);
+       return UU <= 15 ? ("0" + oU).toUpperCase() : oU.toUpperCase()
```

#### 150. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2961-L2962` → after: `L660-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L660-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L660-L670) · [Before (L2961-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2961-L2962)

```diff
-     function BL(rr, Lr) {
-       Lr.gravity.scaleToRef(Lr._tempScaledUpdateSpeed, Lr._scaledGravity), rr.direction.addInPlace(Lr._scaledGravity)
+     function mU(UU) {
+       if (Math.log2) return Math.floor(Math.log2(UU));
+       if (UU < 0) return NaN;
+       if (0 === UU) return -1 / 0;
+       let oU = 0;
+       if (UU < 1) {
+         for (; UU < 1;) oU++, UU *= 2;
+         oU = -oU
+       } else if (UU > 1)
+         for (; UU > 1;) oU++, UU = Math.floor(UU / 2);
+       return oU
```

#### 151. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2966` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L674) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2966)

```diff
-       rr.size = (0, qr.RandomRange)(Lr.minSize, Lr.maxSize), rr.scale.jtr((0, qr.RandomRange)(Lr.minScaleX, Lr.maxScaleX), (0, qr.RandomRange)(Lr.minScaleY, Lr.maxScaleY))
+       return UU - Math.floor(UU / oU) * oU
```

#### 152. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2969-L2970` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L677-L678) · [Before (L2969-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2969-L2970)

```diff
-     function eL(rr, Lr) {
-       rr._properties.currentSizeGradient = Lr._sizeGradients[0], rr._properties.currentSize1 = rr._properties.currentSizeGradient.getFactor(), rr.size = rr._properties.currentSize1, Lr._sizeGradients.length > 1 ? rr._properties.currentSize2 = Lr._sizeGradients[1].getFactor() : rr … [truncated]
+     function wU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 153. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2973-L2979` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L681-L682) · [Before (L2973-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2973-L2979)

```diff
-     function ZL(rr, Lr) {
-       const tr = Lr._actualFrame / Lr.targetStopDuration;
-       pr.g.GetCurrentGradient(tr, Lr._startSizeGradients, ((tr, pr, sr) => {
-         tr !== Lr._currentStartSizeGradient && (Lr._currentStartSize1 = Lr._currentStartSize2, Lr._currentStartSize2 = pr.getFactor(), Lr._currentStartSizeGradient = tr);
-         const Kr = (0, qr.Lerp)(Lr._currentStartSize1, Lr._currentStartSize2, sr);
-         rr.scale.scaleInPlace(Kr)
-       }))
+     function KU(UU, oU, yU) {
+       return UU * (yU - oU) + oU
```

#### 154. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2983-L2985` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L686-L687) · [Before (L2983-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2983-L2985)

```diff
-       pr.g.GetCurrentGradient(Lr._ratio, Lr._sizeGradients, ((Lr, tr, pr) => {
-         Lr !== rr._properties.currentSizeGradient && (rr._properties.currentSize1 = rr._properties.currentSize2, rr._properties.currentSize2 = tr.getFactor(), rr._properties.currentSizeGradient = Lr), rr.size = (0, qr.Lerp)(rr._properties.currentSize1, rr._properties.currentSize2 … [truncated]
-       }))
+       let yU = CU(oU - UU, 360);
+       return yU > 180 && (yU -= 360), yU
```

#### 155. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2989` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L691-L692) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2989)

```diff
-       rr.remapData = new Kr.u(0, 1, 0, 1)
+       const yU = CU(UU, 2 * oU);
+       return oU - Math.abs(yU - oU)
```

#### 156. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2992-L3001` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L695-L697) · [Before (L2992-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L2992-L3001)

```diff
-     function xL(rr, Lr) {
-       Lr._colorRemapGradients && Lr._colorRemapGradients.length > 0 && pr.g.GetCurrentGradient(Lr._ratio, Lr._colorRemapGradients, ((Lr, tr, pr) => {
-         const sr = (0, qr.Lerp)(Lr.factor1, tr.factor1, pr),
-           Kr = (0, qr.Lerp)(Lr.factor2, tr.factor2, pr);
-         rr.remapData.x = sr, rr.remapData.y = Kr - sr
-       })), Lr._alphaRemapGradients && Lr._alphaRemapGradients.length > 0 && pr.g.GetCurrentGradient(Lr._ratio, Lr._alphaRemapGradients, ((Lr, tr, pr) => {
-         const sr = (0, qr.Lerp)(Lr.factor1, tr.factor1, pr),
-           Kr = (0, qr.Lerp)(Lr.factor2, tr.factor2, pr);
-         rr.remapData.z = sr, rr.remapData.w = Kr - sr
-       }))
+     function lU(UU, oU, yU) {
+       let qU = hU(yU);
+       return qU = -2 * qU * qU * qU + 3 * qU * qU, oU * qU + UU * (1 - qU)
```

#### 157. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3004-L3013` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L700-L702) · [Before (L3004-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3004-L3013)

```diff
-     function jL(rr, Lr) {
-       const tr = (0, qr.Clamp)(Lr._actualFrame / Lr.targetStopDuration);
-       pr.g.GetCurrentGradient(tr, Lr._lifeTimeGradients, ((Lr, pr) => {
-         const sr = Lr,
-           Kr = pr,
-           Cr = sr.getFactor(),
-           br = Kr.getFactor(),
-           kr = (tr - sr.gradient) / (Kr.gradient - sr.gradient);
-         rr.lifeTime = (0, qr.Lerp)(Cr, br, kr)
-       })), Lr._emitPower = (0, qr.RandomRange)(Lr.minEmitPower, Lr.maxEmitPower)
+     function sU(UU, oU, yU) {
+       let qU;
+       return qU = Math.abs(oU - UU) <= yU ? oU : UU + Math.sign(oU - UU) * yU, qU
```

#### 158. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3016-L3017` → after: `L705-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L705-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L705-L708) · [Before (L3016-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3016-L3017)

```diff
-     function gL(rr, Lr) {
-       rr.lifeTime = (0, qr.RandomRange)(Lr.minLifeTime, Lr.maxLifeTime), Lr._emitPower = (0, qr.RandomRange)(Lr.minEmitPower, Lr.maxEmitPower)
+     function rU(UU, oU, yU) {
+       const qU = FU(UU, oU);
+       let RU;
+       return RU = -yU < qU && qU < yU ? oU : sU(UU, oU = UU + qU, yU), RU
```

#### 159. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3020-L3021` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L711-L712) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3020-L3021)

```diff
-     function cL(rr, Lr) {
-       0 === Lr._emitPower ? (rr._properties.initialDirection ? rr._properties.initialDirection.gJ(rr.direction) : rr._properties.initialDirection = rr.direction.clone(), rr.direction.set(0, 0, 0)) : (rr._properties.initialDirection = null, rr.direction.scaleInPlace(Lr._emitPower) … [truncated]
+     function aU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 160. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3024-L3025` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L715-L716) · [Before (L3024-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3024-L3025)

```diff
-     function lL(rr, Lr) {
-       rr.angularSpeed = (0, qr.RandomRange)(Lr.minAngularSpeed, Lr.maxAngularSpeed), rr.angle = (0, qr.RandomRange)(Lr.minInitialRotation, Lr.maxInitialRotation)
+     function OU(UU, oU, yU) {
+       return (yU - oU) * UU + oU
```

#### 161. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3029` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L720-L721) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3029)

```diff
-       rr._properties.currentAngularSpeedGradient = Lr._angularSpeedGradients[0], rr.angularSpeed = rr._properties.currentAngularSpeedGradient.getFactor(), rr._properties.currentAngularSpeed1 = rr.angularSpeed, Lr._angularSpeedGradients.length > 1 ? rr._properties.currentAngularSp … [truncated]
+       const yU = UU % oU;
+       return 0 === yU ? oU : JU(oU, yU)
```

#### 162. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3031` → after: `L723-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L723-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L723-L750) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3031)

```diff
- 
+     yU.r(oU), yU.d(oU, {
+       Clamp: () => hU,
+       DeltaAngle: () => FU,
+       Denormalize: () => KU,
+       ExtractAsInt: () => qU,
+       Hermite: () => nU,
+       Hermite1stDerivative: () => TU,
+       HighestCommonFactor: () => JU,
+       ILog2: () => mU,
+       InverseLerp: () => ZU,
+       Lerp: () => kU,
+       LerpAngle: () => MU,
+       MoveTowards: () => sU,
+       MoveTowardsAngle: () => rU,
+       Normalize: () => wU,
+       NormalizeRadians: () => PU,
+ ... (12 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3033` → after: `L752-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L752-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L752-L754) · [Before (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3033)

```diff
-       rr._properties.initialStartSpriteCellId = Lr.startSpriteCellID, rr._properties.initialEndSpriteCellId = Lr.endSpriteCellID, rr._properties.initialSpriteCellLoop = Lr.spriteCellLoop
+       const yU = [];
+       for (let qU = 0; qU < UU; ++qU) yU.push(oU());
+       return yU
```

#### 164. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3037` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L758) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3037)

```diff
-       rr.previousItem = Lr.previousItem, rr.nextItem = Lr, Lr.previousItem && (Lr.previousItem.nextItem = rr), Lr.previousItem = rr
+       return qU(UU, oU)
```

#### 165. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L3041-L4213` → after: `L768-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L768-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L768-L774) · [Before (L3041-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L3041-L4213)

```diff
-       rr.previousItem = Lr, rr.nextItem = Lr.nextItem, Lr.nextItem && (Lr.nextItem.previousItem = rr), Lr.nextItem = rr
-     }
- 
-     function YL(rr) {
-       rr.previousItem && (rr.previousItem.nextItem = rr.nextItem), rr.nextItem && (rr.nextItem.previousItem = rr.previousItem)
-     }
-     var FL = tr(43163);
-     class iL extends gr {
-       get startDirectionFunction() {
-         return this._startDirectionFunction
-       }
-       set startDirectionFunction(rr) {
-         this._startDirectionFunction !== rr && (this._startDirectionFunction = rr, this._directionCreation.process = rr ? rL : Ur)
-       }
-       get startPositionFunction() {
-         return this._startPositionFunction
- ... (1157 more removed lines; see GitHub link above)
+       const yU = DU.map((yU => function(UU, oU, yU) {
+         const qU = UU[oU];
+         if ("function" !== typeof qU) return null;
+         const RU = function() {
+           const qU = UU.length,
+             DU = RU.previous.apply(UU, arguments);
+           return yU(oU, qU), DU
```

#### 166. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4215-L4221` → after: `L776-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L776-L780) · [Before (L4215-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4215-L4221)

```diff
-         let sr = null;
-         const Kr = this._engine;
-         if ((0, Jr.b)(Kr.createEffectForParticles) && null != this.customShader) {
-           sr = this.customShader;
-           const rr = sr.shaderOptions.defines.length > 0 ? sr.shaderOptions.defines.join("\n") : "",
-             Lr = Kr.createEffectForParticles(sr.shaderPath.fragmentElement, sr.shaderOptions.uniforms, sr.shaderOptions.samplers, rr);
-           pr[0] ? pr[0].effect = Lr : this.setCustomEffect(Lr, 0)
+         return qU.next = RU, RU.previous = qU, UU[oU] = RU, () => {
+           const yU = RU.previous;
+           if (!yU) return;
+           const qU = RU.next;
+           qU ? (yU.next = qU, qU.previous = yU) : (yU.next = void 0, UU[oU] = yU), RU.next = void 0, RU.previous = void 0
```

#### 167. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4223-L4227` → after: `L782-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L782-L784) · [Before (L4223-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4223-L4227)

```diff
-         const Cr = this.serialize(tr),
-           br = !1 === tr && this.particleTexture ? this.particleTexture.clone() : null;
-         br && (Cr.textureName = void 0);
-         const kr = ML.Parse(Cr, this._scene || this._engine, this._rootUrl);
-         return kr.name = rr, kr.customShader = sr, kr._customWrappers = pr, br && (kr.particleTexture = br), void 0 === Lr && (Lr = this.emitter), this.noiseTexture && (kr.noiseTexture = this.noiseTexture.clone()), kr.emitter = Lr, this.preventAutoStart || kr.start(), kr
+       }(UU, yU, oU)));
+       return () => {
+         for (const UU of yU) UU?.()
```

#### 168. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4234-L4237` → after: `L788-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L788-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L788-L791) · [Before (L4234-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4234-L4237)

```diff
-   54934: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       SkyMaterial: () => wr,
-       _MaxColorValueForRenderTarget: () => vr
+   40021: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       e: () => RU
```

#### 169. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4239-L4256` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L793-L796) · [Before (L4239-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4239-L4256)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(42797),
-       Cr = tr(39277),
-       br = tr(43068),
-       kr = tr(43131),
-       Sr = tr(54882),
-       Rr = tr(43761),
-       Nr = tr(42860),
-       yr = tr(39332),
-       qr = tr(43160),
-       Br = tr(43135),
-       ar = tr(43117),
-       er = tr(43108);
-     class Zr extends br.b {
-       constructor() {
- ... (2 more removed lines; see GitHub link above)
+     const qU = {};
+ 
+     function RU(UU, oU) {
+       qU[UU] = oU
```

#### 170. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4260-L4267` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/290.js#L800) · [Before (L4260-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/290.js#L4260-L4267)

```diff
-       switch (rr) {
-         case Sr.d.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case Sr.d.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
-       }
+       return qU[UU]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L296` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L4-L19) · [Before (L4-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L4-L296)

```diff
-   43691: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr,
-       f: () => Rr,
-       h: () => Sr
-     });
-     var pr, sr = tr(39319),
-       Kr = tr(39282);
-     ! function(rr) {
-       rr[rr.CW = 0] = "CW", rr[rr.CCW = 1] = "CCW"
-     }(pr || (pr = {}));
-     class Cr {
-       static Interpolate(rr, Lr, tr, pr, sr) {
-         if (0 === rr) return 0;
-         const Kr = 1 - 3 * pr + 3 * Lr,
-           Cr = 3 * pr - 6 * Lr,
- ... (277 more removed lines; see GitHub link above)
+   39996: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     var qU = yU(40003);
+     class RU {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
+   },
+   41678: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L300` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L23) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L300)

```diff
-     var pr = tr(41029);
+     var qU = yU(41680);
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L333` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L56) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L333)

```diff
-             pr.b.Warn(kr.message)
+             qU.d.Warn(MU.message)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L339-L341` → after: `L62-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L62-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L62-L75) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L339-L341)

```diff
-   41029: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
+   40832: (UU, oU, yU) => {
+     function qU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
+     }
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   41680: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L362` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L96) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L362)

```diff
-         const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
+         const oU = UU => UU < 10 ? "0" + UU : "" + UU,
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L377` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/291.js#L111) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/291.js#L377)

```diff
-         const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L214` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L4-L214)

```diff
-   41526: (rr, Lr, tr) => {
-     function pr(rr) {
-       return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
-     }
- 
-     function sr(rr) {
-       const Lr = rr.particles;
-       return {
-         opts: {
-           texture: Lr.texture,
-           Ky: Lr.Ky,
-           minLifeTime: Lr.minLifeTime,
-           maxLifeTime: Lr.maxLifeTime,
-           minSize: Lr.minSize,
-           maxSize: Lr.maxSize,
-           minEmitPower: Lr.minEmitPower,
- ... (195 more removed lines; see GitHub link above)
+   40052: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L217-L219` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L7-L8) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L217-L219)

```diff
-       g: () => Sr,
-       k: () => kr,
-       o: () => Nr
+       h: () => VU,
+       k: () => RU
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L221-L224` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L10-L12) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L221-L224)

```diff
-     var pr = tr(205),
-       sr = tr(3299),
-       Kr = tr(41520);
-     const Cr = ["hat", "head"];
+     const qU = 1024,
+       RU = 16,
+       DU = 36e4;
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L226-L233` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L14-L15) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L226-L233)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.De = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       constructor(UU) {
+         this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L235-L266` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L17-L25) · [Before (L235-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L235-L266)

```diff
-       step(rr) {
-         var Lr;
-         const {
-           feet: tr,
-           heading: pr,
-           tuning: sr
-         } = rr, Kr = Math.min(Math.max(rr.dt, 0), .1), {
-           pose: Cr,
-           De: br,
-           target: Sr
-         } = this;
-         if (this.started && Kr > 0) {
-           const rr = Math.hypot(tr[0] - this.lastFeet[0], tr[1] - this.lastFeet[1], tr[2] - this.lastFeet[2]);
-           this.speed += (rr / Kr - this.speed) * Math.min(Kr / .15, 1)
-         }
-         this.lastFeet[0] = tr[0], this.lastFeet[1] = tr[1], this.lastFeet[2] = tr[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Kr;
- ... (16 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let UU = 0; UU < this.boneCount; UU++)
+           if (0 !== this.touched[UU])
+             for (let oU = 3 * UU; oU < 3 * UU + 3; oU++) {
+               const UU = this.rotation[oU],
+                 yU = this.position[oU],
+                 VU = this.scale[oU];
+               UU >= -36e4 && UU <= DU || (this.rotation[oU] = MU(UU, DU)), yU >= -1024 && yU <= qU || (this.position[oU] = MU(yU, qU)), VU >= -RU && VU <= RU || (this.scale[oU] = MU(VU, RU, 1))
+             }
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L269-L272` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L28-L32) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L269-L272)

```diff
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
-       }
-       tC(rr) {
-         return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+         for (let UU = 0; UU < this.boneCount; UU++)
+           if (0 !== this.touched[UU]) {
+             this.touched[UU] = 0;
+             for (let oU = 3 * UU; oU < 3 * UU + 3; oU++) this.rotation[oU] = 0, this.position[oU] = 0, this.scale[oU] = 1
+           }
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L275-L286` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L35-L37) · [Before (L275-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L275-L286)

```diff
- 
-     function kr(rr, Lr) {
-       return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Lr)
-     }
- 
-     function Sr(rr, Lr) {
-       let tr = Kr.i;
-       for (const br of Cr) {
-         const Cr = rr[br];
-         if (void 0 === Cr) continue;
-         const kr = (0, pr.c)(Kr.e[br], Cr);
-         void 0 !== kr && kr > tr && !Rr((0, pr.c)(sr.e[br], Cr), Lr) && (tr = kr)
+     class kU {
+       constructor(UU) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Arra … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L288-L391` → after: `L39-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L39-L52) · [Before (L288-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L288-L391)

```diff
-       return (tr - Kr.i) / 64
-     }
- 
-     function Rr(rr, Lr) {
-       var tr;
-       const pr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== tr ? tr : [];
-       return pr.length > 0 && pr.every((rr => {
-         var tr, pr;
-         return null !== (tr = null === (pr = rr.hideOnArmourPartsEquip) || void 0 === pr ? void 0 : pr.some(Lr)) && void 0 !== tr && tr
-       }))
-     }
- 
-     function Nr(rr, Lr, tr, pr, sr) {
-       const [Kr, Cr, br] = tr;
-       rr[0] = Lr[0] + Kr * sr + br * pr, rr[1] = Lr[1] + Cr, rr[2] = Lr[2] - Kr * pr + br * sr
-     }
- ... (88 more removed lines; see GitHub link above)
+       touch(UU, oU, yU) {
+         0 === this.touched[UU] && (this.touched[UU] = 1, this.touchedBones[this.touchedCount++] = UU), this.boneWeight[UU] += oU, yU && (this.overrides[UU] = 1)
+       }
+       applyTo(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let RU = 0; RU < this.touchedCount; RU++) {
+           const DU = this.touchedBones[RU],
+             VU = this.boneWeight[DU];
+           if (yU || 1 === this.overrides[DU]) {
+             const yU = oU * Math.min(1, VU);
+             for (let oU = 3 * DU; oU < 3 * DU + 3; oU++) UU.rotation[oU] += (this.rotation[oU] / VU - UU.rotation[oU]) * yU, UU.position[oU] += (this.position[oU] / VU - UU.position[oU]) * yU, UU.scale[oU] += (1 + this.scaleDelta[oU] / VU - UU.scale[oU]) * yU
+           } else {
+             const yU = qU && VU > 1 ? oU / VU : oU;
+             for (let oU = 3 * DU; oU < 3 * DU + 3; oU++) UU.rotation[oU] += this.rotation[oU] * yU, UU.position[oU] += this.position[oU] * yU, UU.scale[oU] *= 1 + this.scaleDelta[oU] * yU
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L393-L404` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L54-L63) · [Before (L393-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L393-L404)

```diff
-         }(rr, Lr, "setting" === tr.source, tr.choice);
-         if ("lite" === tr.choice && Br.h.setItem(Zr.C, "string" === typeof br), "string" !== typeof br) return Sr.d.followGameGpu((0, qr.n)(), br.sampleCount > 1), (0, yr.setWebGpuFallbackReason)("none"), (0, Cr.p)(tr), (0, Kr.C)(br), {
-           lite: br
-         };
-         Rr = (0, Cr.d)(tr.choice, [br]), rr.replaceWith(rr.cloneNode(!1))
-       } else "lite" === tr.requested ? (0, yr.setWebGpuFallbackReason)("load_failed") : "default" === tr.source && Lr.webGpuDefaultOffReason ? (0, yr.setWebGpuFallbackReason)(Lr.webGpuDefaultOffReason) : (0, yr.setWebGpuFallbackReason)("not_requested");
-       return (0, Cr.p)({
-         ...tr,
-         choice: "webgl2",
-         fallbackReason: Rr
-       }), Sr.d.followGameGpu(null), {
-         lite: null
+           UU.touched[DU] = 1
+         }
+       }
+       clear() {
+         for (let UU = 0; UU < this.touchedCount; UU++) {
+           const oU = this.touchedBones[UU];
+           this.touched[oU] = 0, this.overrides[oU] = 0, this.boneWeight[oU] = 0;
+           for (let UU = 3 * oU; UU < 3 * oU + 3; UU++) this.rotation[UU] = 0, this.position[UU] = 0, this.scaleDelta[UU] = 0
+         }
+         this.touchedCount = 0
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L455-L458` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L68-L69) · [Before (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L455-L458)

```diff
-       if (rr.clientWidth <= 0 || rr.clientHeight <= 0 || sr.b.isHeld()) return null;
-       const tr = (0, Kr.k)(),
-         [Cr, br] = Lr.size(tr);
-       return (0, Kr.s)(Cr, br, tr, pr.d.get("clientEscMenuOptions").pixelScale)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(UU) ? yU : Math.min(oU, Math.max(-oU, UU))
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L461` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L72) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L461)

```diff
-   41218: (rr, Lr, tr) => {
+   40044: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L464-L482` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L75) · [Before (L464-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L464-L482)

```diff
-       i: () => sr
-     });
-     const pr = 2.2;
- 
-     function sr(rr) {
-       let Lr = 0;
-       return rr > 5 && (Lr = .12 * Math.min(rr - 5, 15), rr > 20 && (Lr += .01 * (rr - 20))), 1.4 + Lr
-     }
-   },
-   41209: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr,
-       d: () => br,
-       f: () => Kr,
-       j: () => qr,
-       n: () => kr,
- ... (3 more removed lines; see GitHub link above)
+       h: () => kU
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L484-L488` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L77-L80) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L484-L488)

```diff
-     var pr = tr(39277),
-       sr = tr(39578);
-     const Kr = 0,
-       Cr = 1,
-       br = 18;
+     var qU = yU(40036),
+       RU = yU(411),
+       DU = yU(2298),
+       VU = yU(40052);
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L491` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L83-L84) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L491)

```diff
-       return !1 !== rr && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+       if ("fU" in UU) return OU.createAnimationScript(UU);
+       return new nU(UU).createAnimationScript()
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L504-L590` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L88-L89) · [Before (L504-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L504-L590)

```diff
-       const Kr = rr.vY.Gpr(tr),
-         Cr = Kr.offset;
-       Cr[0] = Cr[1] = Cr[2] = 0;
-       const br = rr.vY.Gpr(Lr);
-       if (sr || !br || !Kr.mesh.isEnabled() || !Kr.mesh.isVisible) return 1;
-       const kr = rr.vY.A4(tr).Srr,
-         Sr = rr.camera.Rrr(),
-         Rr = rr.camera.jrr(),
-         yr = Sr[0] - kr[0],
-         qr = Sr[1] - kr[1],
-         Br = Sr[2] - kr[2];
-       if (-(Rr[0] * yr + Rr[1] * qr + Rr[2] * Br) <= 0 || Math.hypot(yr, qr, Br) < .1) return 1;
-       const ar = rr.PN.rM().getFrameId();
-       let er = Nr.get(br);
-       if (er || (er = {
-           frame: -1,
- ... (71 more removed lines; see GitHub link above)
+       const DU = UU.fU <= 0 ? 1 : oU + yU * Math.max(0, RU) / UU.fU;
+       return UU.Uo === qU.l.LoopOnLastFrame ? DU % 1 : UU.Uo === qU.l.NoLoop && DU >= 1 ? null : Math.min(1, DU)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L592-L597` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L91-L101) · [Before (L592-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L592-L597)

```diff
-     const Nr = {
-         x: 0,
-         y: 0,
-         z: 0,
-         aN(rr, Lr) {
-           return this.x = rr[Lr], this.y = rr[Lr + 1], this.z = rr[Lr + 2], this
+     class ZU {
+       createAnimationScript(UU) {
+         const {
+           fU: oU,
+           loop: yU,
+           oo: qU
+         } = UU;
+         return {
+           fU: Math.round(oU),
+           Uo: this.createLoopMode(null !== yU && void 0 !== yU && yU),
+           oo: this.createNodeSkeletonAnimationScript(null !== qU && void 0 !== qU ? qU : null)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L599-L630` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L103-L111) · [Before (L599-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L599-L630)

```diff
-       },
-       yr = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (rr, Lr) => ({
-           ...(0, pr.b)("CAPE"),
-           BLOXD_CAPE_BONES: `${rr}`,
-           BLOXD_CAPE_MAX_Y: (0, sr.tb)(Lr)
-         }),
-         getUniforms(rr) {
-           return (0, Kr.b)(function(rr) {
-             const Lr = [];
-             for (let tr = 0; tr < rr; tr++) Lr.push({
-               name: `skele${tr}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+       }
+       createLoopMode(UU) {
+         switch (UU) {
+           case !1:
+             return qU.l.NoLoop;
+           case !0:
+             return qU.l.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return qU.l.HoldOnLastFrame
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L632-L673` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L113-L120) · [Before (L632-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L632-L673)

```diff
-       };
-     (0, Cr.m)(yr)
-   },
-   41039: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Rr,
-       i: () => Nr
-     });
-     var pr = tr(39420),
-       sr = tr(39532),
-       Kr = tr(39423),
-       Cr = tr(39439);
-     const br = "bloxdTextLodBias",
-       kr = [{
-         name: br,
-         type: "float"
- ... (26 more removed lines; see GitHub link above)
+         throw new Error(`Invalid loop mode schema: ${UU}`)
+       }
+       createNodeSkeletonAnimationScript(UU) {
+         if (null === UU) return null;
+         const oU = {};
+         for (const yU in UU) {
+           const qU = UU[yU];
+           oU[yU] = this.createNodeAnimationScript(qU)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L675-L795` → after: `L122-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L122-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L122-L138) · [Before (L675-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L675-L795)

```diff
-       };
-     (0, Cr.m)(Nr)
-   },
-   41093: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Sr,
-       e: () => br,
-       h: () => kr
-     });
-     var pr = tr(39572),
-       sr = tr(39457);
-     const Kr = new Set;
-     let Cr = null;
- 
-     function br(rr) {
-       Cr = rr
- ... (105 more removed lines; see GitHub link above)
+         return oU
+       }
+       createNodeAnimationScript(UU) {
+         const {
+           timeline: oU
+         } = UU, yU = oU.filter((UU => Number.isFinite(UU.timeFraction)));
+         return yU.sort(((UU, oU) => UU.timeFraction - oU.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(yU, "rotation", PU),
+           position: this.createTimelineFromKeyframes(yU, "position", mU),
+           scale: this.createTimelineFromKeyframes(yU, "scale", mU, wU)
+         }
+       }
+       createTimelineFromKeyframes(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU;
+         const RU = [];
+         for (const ZU of UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L797-L811` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L140-L141) · [Before (L797-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L797-L811)

```diff
-             var Cr;
-             const pr = rr.style;
-             return [{
-               icon: (0, Fr.f)(tr),
-               style: {
-                 fontSize: null !== (Cr = null === pr || void 0 === pr ? void 0 : pr.fontSize) && void 0 !== Cr ? Cr : `${Lr}px`,
-                 opacity: null === pr || void 0 === pr ? void 0 : pr.opacity
-               }
-             }]
-           }
-           const pr = (0, Er.t)(rr.action, Yr.d.get("isTouchScreen")),
-             sr = (0, Er.q)(rr.action);
-           null === pr && null === sr && console.warn(`No key binding found for action: ${rr.action}`), rr = {
-             str: null !== pr && void 0 !== pr ? pr : (0, Er.m)(sr),
-             style: rr.style
+             const oU = this.createAnimationFrameWithoutPrecomputes(ZU.timeFraction, UU, qU);
+             TU(oU) && RU.push(oU)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L814-L844` → after: `L144-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L144-L156) · [Before (L814-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L814-L844)

```diff
-         let br;
-         return br = "string" !== typeof rr && "str" in rr ? rr : {
-             str: rr
-           }, null !== (tr = br.style) && void 0 !== tr && tr.fontSize ? br.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : br.style ? br.style.fontSize = `${Lr}px` : br.style = {
-             fontSize: `${Lr}px`
-           },
-           function(rr) {
-             if ("object" !== typeof rr.str || !("translationKey" in rr.str)) return [rr];
-             const Lr = sr.d.get().getCurrentLanguageCode(),
-               tr = (0, pr.n)(rr.str.params, fr.e.shown),
-               Kr = (0, pr.t)(Lr, rr.str.translationKey, tr);
-             if (Kr.every((rr => "string" === typeof rr))) return [rr];
-             return Kr.map((Lr => "string" === typeof Lr ? {
-               str: Lr,
-               style: rr.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+         const DU = [];
+         for (let ZU = 0; ZU < RU.length; ZU++) {
+           var VU, kU, MU;
+           const UU = RU[ZU],
+             oU = null !== (VU = RU[ZU - 1]) && void 0 !== VU ? VU : UU,
+             qU = null !== (kU = RU[ZU + 1]) && void 0 !== kU ? kU : UU,
+             nU = null !== (MU = RU[ZU + 2]) && void 0 !== MU ? MU : qU;
+           DU.push({
+             ...UU,
+             ...yU(oU.post, oU.timeFraction, UU.post, UU.timeFraction, qU.pre, qU.timeFraction, nU.pre, nU.timeFraction)
+           })
+         }
+         return DU
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L846-L882` → after: `L158-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L158-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L158-L174) · [Before (L846-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L846-L882)

```diff
-     }
- 
-     function mr(rr) {
-       return rr && void 0 !== rr.str
-     }
- 
-     function Gr(rr) {
-       return rr && "object" === typeof rr && "icon" in rr && !("mainRGB" in rr)
-     }
- 
-     function Qr(rr) {
-       return rr && "object" === typeof rr && "mainRGB" in rr
-     }
- 
-     function Vr(rr) {
-       var Lr, tr;
- ... (21 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(UU, oU, yU) {
+         let qU, RU, DU = null;
+         var VU;
+         if ("object" === typeof oU && "point" in oU) DU = null !== (VU = oU.Ro) && void 0 !== VU ? VU : null, qU = oU.point, RU = oU.point;
+         else if ("object" === typeof oU && "pre" in oU) {
+           var kU;
+           DU = null !== (kU = oU.Ro) && void 0 !== kU ? kU : null, qU = oU.pre, RU = oU.post
+         } else qU = oU, RU = oU;
+         return {
+           timeFraction: UU,
+           Ro: this.createLerpMode(DU),
+           pre: yU(qU),
+           post: yU(RU)
+         }
+       }
+       createLerpMode(UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L886-L896` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L177-L183) · [Before (L886-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L886-L896)

```diff
- 
-     function LL(rr, Lr) {
-       if ((0, cr.R)(rr) || 0 === rr.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let tr = 0;
-       for (const Cr of rr) {
-         const rr = yL(Cr);
-         tr = Math.max(tr, rr)
+     ZU.LERP_MODE_SCHEMA_MAPPING = {
+       linear: qU.h.Linear,
+       "catmull-rom-spline": qU.h.CatmullRomSpline
+     };
+     class nU {
+       constructor(UU) {
+         this.animationSchema = UU
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L898-L908` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L185-L195) · [Before (L898-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L898-L908)

```diff
-       const pr = tr + Ar.VERTICAL_PADDING,
-         sr = [];
-       let Kr = 0;
-       Kr += sL(void 0, rr[0]);
-       for (let Cr = 0; Cr < rr.length; Cr++) {
-         const tr = rr[Cr],
-           pr = {
-             x: Kr,
-             width: 0
-           };
-         Kr += tL(tr, Lr), Kr += sL(tr, rr[Cr + 1]), pr.width = Kr - pr.x, sr.push(pr)
+       createAnimationScript() {
+         const {
+           animation_length: UU,
+           loop: oU,
+           bones: yU
+         } = this.animationSchema;
+         return {
+           fU: Math.round(1e3 * UU),
+           Uo: this.createLoopMode(null !== oU && void 0 !== oU && oU),
+           oo: this.createNodeSkeletonAnimationScript(null !== yU && void 0 !== yU ? yU : null)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L910-L913` → after: `L197-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L197-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L197-L284) · [Before (L910-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L910-L913)

```diff
-       return {
-         width: Kr,
-         height: pr,
-         sizeCache: sr
+       createLoopMode(UU) {
+         switch (UU) {
+           case !1:
+             return qU.l.NoLoop;
+           case !0:
+             return qU.l.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return qU.l.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${UU}`)
+       }
+       createNodeSkeletonAnimationScript(UU) {
+         if (null === UU) return null;
+         const oU = {};
+         for (const yU in UU) {
+           const qU = UU[yU];
+ ... (72 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L932-L943` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L289) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L932-L943)

```diff
-       return mr(rr) || Gr(rr)
-     }
- 
-     function sL(rr, Lr) {
-       const tr = pL(rr),
-         pr = pL(Lr);
-       return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * Ar.HORIZONTAL_PADDING : 0
-     }
-     let KL;
- 
-     function CL() {
-       return KL ??= document.createElement("canvas").getContext("2d"), KL
+       return Number.isFinite(UU.timeFraction) && hU(UU.pre) && hU(UU.post)
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L947-L954` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L292-L293) · [Before (L947-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L947-L954)

```diff
-     function kL(rr, Lr, tr, pr, sr) {
-       let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
-       Lr += sL(void 0, rr[0]);
-       for (let Cr = 0; Cr < rr.length; Cr++) {
-         const br = rr[Cr],
-           kr = SL(br, Lr, tr, pr, sr, void 0, Kr);
-         Lr += 0 === kr ? 0 : kr + sL(br, rr[Cr + 1])
-       }
+     function hU(UU) {
+       return Number.isFinite(UU[0]) && Number.isFinite(UU[1]) && Number.isFinite(UU[2])
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L957-L1074` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L296-L304) · [Before (L957-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L957-L1074)

```diff
-     function SL(rr, Lr, tr, pr, sr, kr) {
-       var qr;
-       let Br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bL;
-       if (Gr(rr)) {
-         const pr = yL(rr);
-         return function(rr, Lr, tr, pr, sr) {
-           var Cr;
-           let br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
-           const kr = (0, yr.g)(sr);
-           tr += Ar.VERTICAL_PADDING / 2;
-           const qr = br(),
-             Br = (0, Fr.m)(rr.icon),
-             ar = (0, Wr.f)(rr.icon);
-           if (ar) {
-             var er;
-             const sr = null !== (er = (0, Kr.Tb)(rr.style)) && void 0 !== er ? er : "white";
- ... (102 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       const MU = DU - oU,
+         ZU = DU - qU,
+         nU = kU - qU,
+         TU = [null, null, null];
+       for (let hU = 0; hU < TU.length; hU++) TU[hU] = pU(UU[hU], yU[hU], RU[hU], VU[hU], MU, nU);
+       return {
+         Vo: ZU,
+         ko: TU
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1093-L1101` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L309-L312) · [Before (L1093-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1093-L1101)

```diff
-       rr.font = sr, rr.fillStyle = Kr, rr.fillText(Lr, tr, pr)
-     }
-     const NL = ["Gun"];
- 
-     function yL(rr) {
-       if (mr(rr) || Gr(rr)) {
-         var Lr, tr;
-         const pr = null !== (Lr = null === (tr = rr.style) || void 0 === tr ? void 0 : tr.fontSize) && void 0 !== Lr ? Lr : `${Ar.DEFAULT_FONT_SIZE}px`;
-         return Number(pr.replace("px", "")) || Ar.DEFAULT_FONT_SIZE
+       return {
+         Zo: RU.d.computeShortestRotation(UU, yU) / DU,
+         ho: RU.d.computeShortestRotation(oU, qU) / VU,
+         delta: RU.d.computeShortestRotation(oU, yU)
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1106-L1153` → after: `L316-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L316-L328) · [Before (L1106-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1106-L1153)

```diff
-     function qL(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Cr = rr.PN.rM(),
-         br = (0, xr.d)(rr, `${tr}Tex`, pr, sr, {
-           mipped: qr.h.nearestLinearMipLinear,
-           unmipped: qr.h.nearestLinearMipNearest
-         }),
-         kr = (0, Br.q)(rr.PN, tr, (0, ar.e)({
-           width: 1,
-           height: 1
-         }));
-       kr.metadata = new rr.PN.qe, kr.metadata[er.C] = !0, kr.billboardMode = Zr.d.BILLBOARDMODE_ALL, kr.renderingGroupId = vr.c;
-       const Sr = rr.vY.add([0, 0, 0], 1, 1, kr, [0, 0, 0]);
-       let Rr;
- ... (32 more removed lines; see GitHub link above)
+     function mU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       const MU = DU - oU,
+         ZU = DU - qU,
+         nU = kU - qU,
+         TU = [null, null, null];
+       for (let hU = 0; hU < TU.length; hU++) TU[hU] = {
+         Zo: (RU[hU] - UU[hU]) / MU,
+         ho: (VU[hU] - yU[hU]) / nU,
+         delta: RU[hU] - yU[hU]
+       };
+       return {
+         Vo: ZU,
+         ko: TU
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1157-L1161` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L332-L333) · [Before (L1157-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1157-L1161)

```diff
-     function BL(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const sr = (0, vr.n)(Lr, tr, pr);
-       return rr.renderingGroupId = sr ? vr.c : vr.f, sr
+     function CU(UU) {
+       return wU("number" === typeof UU ? [UU, UU, UU] : UU)
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1175-L1186` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L336-L337) · [Before (L1175-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1175-L1186)

```diff
-     function Cr(rr, Lr, tr, sr, Kr) {
-       const Cr = function(rr) {
-           return !rr.PN.engine.needPOTTextures
-         }(rr),
-         br = Cr ? Kr.mipped : Kr.unmipped;
-       return (0, pr.j)(rr.PN.rM(), Lr, {
-         width: tr,
-         height: sr,
-         mipmaps: Cr,
-         samplingMode: br,
-         hasAlpha: !0
-       })
+     function wU(UU) {
+       return [KU(UU[0]), KU(UU[1]), KU(UU[2])]
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1190` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L341) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1190)

```diff
-       (0, pr.M)(rr, !0, !rr.sampler.noMipmap)
+       return Number.isFinite(UU) ? Math.min(VU.k, Math.max(-VU.k, UU)) : UU
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1194-L1201` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L345-L346) · [Before (L1194-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1194-L1201)

```diff
-       return {
-         diffuseTexture: rr,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: sr.t.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: sr.d.premultiplied,
-         forceDepthWrite: !0
-       }
+       const [oU, yU, qU] = UU, VU = -(0, DU.m)(oU), kU = -(0, DU.m)(yU), MU = (0, DU.m)(qU), ZU = RU.d.quaternionFromEulerZYX(VU, kU, MU);
+       return RU.d.eulerYXZFromQuaternion(ZU)
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1204-L1214` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L354-L355) · [Before (L1204-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1204-L1214)

```diff
-     function Sr(rr, Lr) {
-       rr.diffuseTexture.sampler.noMipmap || (0, sr.x)(rr, Kr.i, {
-         lodBias: Kr.e[Lr]
-       })
-     }
-   },
-   41099: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       return "object" === typeof rr && null !== rr ? Object.assign(rr, {
-         startStep: Lr
-       }) : rr
+     function lU(UU) {
+       return [-UU[0] * eU, UU[1] * eU, UU[2] * eU]
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1218` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L359-L360) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1218)

```diff
-       return "object" === typeof rr && null !== rr && "startStep" in rr ? rr.startStep : null
+       const [oU, yU, qU] = UU;
+       return [oU >= 0 ? Math.PI - oU : -Math.PI - oU, rU(yU + Math.PI), rU(qU + Math.PI)]
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1241-L1242` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L364) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1241-L1242)

```diff
-       var Lr = Kr(rr);
-       return tr(Lr)
+       return RU.d.mod(UU + Math.PI, 2 * Math.PI) - Math.PI
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1245-L1250` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L367-L368) · [Before (L1245-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1245-L1250)

```diff
-     function Kr(rr) {
-       if (!tr.o(pr, rr)) {
-         var Lr = new Error("Cannot find module '" + rr + "'");
-         throw Lr.code = "MODULE_NOT_FOUND", Lr
-       }
-       return pr[rr]
+     function aU(UU, oU) {
+       return Math.abs(RU.d.computeShortestRotation(UU[0], oU[0])) + Math.abs(RU.d.computeShortestRotation(UU[1], oU[1])) + Math.abs(RU.d.computeShortestRotation(UU[2], oU[2]))
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1252-L1254` → after: `L370-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L370-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/292.js#L370-L390) · [Before (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/292.js#L1252-L1254)

```diff
-     sr.keys = function() {
-       return Object.keys(pr)
-     }, sr.resolve = Kr, rr.exports = sr, sr.id = 41146
+     const OU = new ZU
+   },
+   40036: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU,
+       f: () => DU,
+       h: () => qU,
+       l: () => RU
+     });
+     let qU = function(UU) {
+         return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
+       }({}),
+       RU = function(UU) {
+         return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
+       }({}),
+       DU = function(UU) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   43643: (rr, Lr, tr) => {
+   40080: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       e: () => Kr,
-       i: () => Cr
+       Color3: () => qU.d,
+       c: () => qU.e
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L711` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/293.js#L9-L10) · [Before (L9-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/293.js#L9-L711)

```diff
-     var pr = tr(2252);
-     let sr = !1;
- 
-     function Kr() {
-       sr = !0
-     }
- 
-     function Cr() {
-       sr && (sr = !1, (0, pr.e)())
-     }
-   },
-   43493: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       B: () => Tr,
-       D: () => Dr,
-       F: () => Qr,
- ... (687 more removed lines; see GitHub link above)
+     var qU = yU(40088);
+     (0, qU.g)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L4-L7) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L4-L18)

```diff
-   41681: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr
-     });
-     const pr = 1e3;
- 
-     function sr(rr, Lr) {
-       const tr = performance.now() + rr;
-       return 0 !== Lr && Math.abs(tr - Lr) < pr ? Lr : tr
-     }
-   },
-   41675: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr,
-       i: () => Cr
+   66781: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       DEVTOOLS_SHADERS: () => DU,
+       registerDevtoolsShader: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L20-L32` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L9-L18) · [Before (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L20-L32)

```diff
-     var pr = tr(33),
-       sr = tr(1627);
-     class Kr {
-       constructor(rr, Lr) {
-         this.sliceEvent = rr, this.slices = Lr, this.seq = 0
-       }
-       get(rr) {
-         return this.slices[rr]
-       }
-       set(rr, Lr) {
-         this.slices[rr] = Lr, pr.l.qN(this.sliceEvent(rr), Lr, !0)
-       }
-       entry(rr) {
+     var qU = yU(43243),
+       RU = yU(40100);
+     const DU = {
+       devtoolsNormal: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.f)(UU,"normal","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,RU.Gb)(UU,"world","mat4")}\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,RU.F)(UU,"vec3","normalColor",`abs(${(0,RU.V)(UU,"vNormal")})`)}\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(UU) {
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L34-L36` → after: `L20-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L20-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L20-L27) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L34-L36)

```diff
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: rr
+           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${(0,RU.m)(UU)} = ${(0,RU.Hb)(UU,"worldViewProjection")} * ${(0,RU.p)(UU,"vec4",(0,RU.Ob)(UU,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,RU.Gb)(UU,"world","mat4")}\n\t\t\t${(0,RU.Gb)(UU,"cameraPosition","vec3")}\n\t\t\t${(0,RU.Kb)(UU,"vDepth","float","mediump")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\ … [truncated]
+           fragment: `\n\t\t\t${(0,RU.Kb)(UU,"vDepth","float","mediump")}\n\t\t\t${(0,RU.Gb)(UU,"maxDepth","float")}\n\t\t\t${(0,RU.Gb)(UU,"minDepth","float")}\n\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,RU.F)(UU,"float","normalizedDepth",`clamp((${(0,RU.V)(UU,"vDepth")} - ${ … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L39` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L30) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L39)

```diff
-     }
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L42` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L33-L37) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L42)

```diff
-       return (0, sr.c)(rr.sliceEvent(Lr), (() => rr.get(Lr)))
+       const {
+         vertex: yU,
+         fragment: RU
+       } = DU[UU](oU), VU = qU.c.GetShadersStore(oU);
+       VU[`${UU}VertexShader`] = yU, VU[`${UU}FragmentShader`] = RU
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L45-L47` → after: `L40-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L40-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L40-L78) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L45-L47)

```diff
-   42115: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => IL
+   40100: (UU, oU, yU) => {
+     yU.d(oU, {
+       C: () => PU,
+       Cb: () => ZU,
+       E: () => TU,
+       F: () => nU,
+       Gb: () => wU,
+       Hb: () => QU,
+       I: () => aU,
+       J: () => HU,
+       K: () => DU,
+       Kb: () => CU,
+       Mb: () => FU,
+       N: () => NU,
+       Ob: () => JU,
+       P: () => xU,
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L80-L96` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L81-L82) · [Before (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L80-L96)

```diff
-         Red: `${vr}teamRed`,
-         Blue: `${vr}teamBlue`
-       },
-       gr = {
-         diamonds: `${vr}mutation_diamonds`,
-         explosives: `${vr}mutation_explosives`,
-         gungame: `${vr}mutation_gungame`
-       };
- 
-     function cr(rr) {
-       return Object.hasOwn(Kr, rr)
-     }
-     const lr = {
-       normal: "streak",
-       explosives: "streak",
-       diamonds: "diamonds",
- ... (1 more removed lines; see GitHub link above)
+       GLSL: 0,
+       WGSL: 1
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L100` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L86) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L100)

```diff
-       return lr[rr]
+       return UU === qU.WGSL
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L111-L157` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L89-L90) · [Before (L111-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L111-L157)

```diff
-     function Fr(rr) {
-       var Lr;
-       let {
-         store: tr,
-         variation: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Br.z)(), Kr = (0, ur.i)(tr, "leaderboard"), Cr = (0, ur.i)(tr, "hud"), [, br = "lobby", , kr = "normal", , , Sr = "", , , Rr = null] = null !== (Lr = Cr.wire) && void 0 !== Lr ? Lr : [], Zr = (0, qr.h)("match" === br ? Cr.endsAt : 0), wr = (0, er.h)(), xr = "tdm" == … [truncated]
-       return (0, Hr.jsxs)(ar.i, {
-         titleId: "shootingBoardTitle",
-         title: sr(xr ? `${vr}teamDeathmatch` : `${vr}freeForAll`),
-         className: Nr()({
-           ShootingBoardFfa: !xr
-         }),
-         meta: (0, Hr.jsxs)(Hr.Fragment, {
- ... (31 more removed lines; see GitHub link above)
+     function DU(UU, oU, yU) {
+       return RU(UU) ? yU : oU
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L160-L592` → after: `L103-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L103-L107) · [Before (L160-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L160-L592)

```diff
-     function ir(rr) {
-       let {
-         title: Lr,
-         team: tr,
-         rows: pr,
-         localId: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = (0, er.k)(), br = [{
-         key: "name",
-         header: (0, Hr.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, Hr.jsxs)("span", {
-             children: [Lr, (null === tr || void 0 === tr ? void 0 : tr.mine) && (0, Hr.jsxs)("span", {
-               className: "MatchBoardYou",
- ... (417 more removed lines; see GitHub link above)
+     function kU(UU, oU) {
+       if (!RU(UU)) return oU;
+       const yU = VU.get(oU);
+       if (!yU) throw new Error(`No WGSL name for shader type "${oU}"`);
+       return yU
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L595-L609` → after: `L110-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L110-L112) · [Before (L595-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L595-L609)

```diff
-     function zr(rr) {
-       let {
-         score: Lr,
-         target: tr
-       } = rr;
-       return (0, Hr.jsx)("div", {
-         className: Nr()("CubeWarfareStrip", {
-           Progress: tr > 0
-         }),
-         children: tr > 0 && (0, Hr.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,Lr/tr)})`
-           }
-         })
-       })
+     function MU(UU, oU) {
+       for (var yU = arguments.length, qU = new Array(yU > 2 ? yU - 2 : 0), RU = 2; RU < yU; RU++) qU[RU - 2] = arguments[RU];
+       return `${kU(UU,oU)}(${qU.join(", ")})`
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L633-L691` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L115-L116) · [Before (L633-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L633-L691)

```diff
-     function LL(rr) {
-       let {
-         wire: Lr,
-         touch: tr = !1
-       } = rr;
-       const {
-         t: pr
-       } = (0, Br.z)(), sr = Lr[11], Kr = Lr[12], Cr = Kr.findIndex((rr => {
-         let [, Lr] = rr;
-         return sr < Lr
-       }));
-       return (0, Hr.jsxs)("div", {
-         className: "CubeWarfarePerkColumn",
-         children: [(0, Hr.jsxs)("div", {
-           className: "CubeWarfarePerkPoints SmallTextBold",
-           children: [(0, Hr.jsx)(yr.d, {
- ... (43 more removed lines; see GitHub link above)
+     function ZU(UU, oU) {
+       return MU(UU, "int", oU)
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L696-L707` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L119-L120) · [Before (L696-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L696-L707)

```diff
-     function sL(rr) {
-       let {
-         store: Lr
-       } = rr;
-       const tr = kL((0, ur.i)(Lr, "kill"), 2500),
-         pr = (0, er.k)();
-       return tr ? (0, Hr.jsx)(CL, {
-         victimName: pr(tr.wire[2]),
-         headshot: tr.wire[4],
-         killsThisLife: tr.wire[5],
-         gold: tr.wire[6]
-       }, tr.seq) : null
+     function nU(UU, oU, yU, qU, DU) {
+       return RU(UU) ? `var ${yU}: ${kU(UU,oU)} = ${qU};` : `${pU(UU,DU)}${oU} ${yU} = ${qU};`
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L710-L719` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L123-L124) · [Before (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L710-L719)

```diff
-     function KL(rr) {
-       let {
-         store: Lr
-       } = rr;
-       const tr = kL((0, ur.i)(Lr, "tier"), 3500);
-       return tr ? (0, Hr.jsx)(bL, {
-         tier: tr.wire[1],
-         perk: tr.wire[2],
-         icon: tr.wire[3]
-       }, tr.seq) : null
+     function TU(UU, oU, yU) {
+       return RU(UU) ? `var ${yU}: ${kU(UU,oU)};` : `${oU} ${yU};`
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L722-L761` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L127-L128) · [Before (L722-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L722-L761)

```diff
-     function CL(rr) {
-       let {
-         victimName: Lr,
-         headshot: tr,
-         killsThisLife: pr,
-         gold: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = pL[Math.min(pr, pL.length - 1)];
-       return (0, Hr.jsxs)("div", {
-         className: "CubeWarfareKillPop",
-         children: [Cr && (0, Hr.jsx)("div", {
-           className: "CubeWarfareMultiKill SmallTextBold",
-           children: Kr(Cr)
-         }), (0, Hr.jsxs)("div", {
- ... (24 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU, qU) {
+       return RU(UU) ? `const ${yU}: ${kU(UU,oU)} = ${qU};` : `const ${oU} ${yU} = ${qU};`
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L764-L793` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L131-L135) · [Before (L764-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L764-L793)

```diff
-     function bL(rr) {
-       let {
-         tier: Lr,
-         perk: tr,
-         icon: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Br.z)();
-       return (0, Hr.jsxs)("div", {
-         className: "CubeWarfareTierBanner",
-         children: [(0, Hr.jsx)("div", {
-           className: "CubeWarfareTierIcon",
-           children: (0, Hr.jsx)(yr.d, {
-             name: pr || "crosshairs"
-           })
- ... (14 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU, qU, DU) {
+       if (RU(UU)) {
+         return `fn ${yU}(${qU.map((oU=>`${oU.name}: ${kU(UU,oU.type)}`)).join(", ")}) -> ${kU(UU,oU)} {${DU}}`
+       }
+       return `${oU} ${yU}(${qU.map((UU=>`${UU.type} ${UU.name}`)).join(", ")}) {${DU}}`
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L797-L828` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L139) · [Before (L797-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L797-L828)

```diff
-       return (0, tL.b)(rr ? rr.at + Lr : 0), rr && performance.now() - rr.at < Lr ? rr : null
-     }
-     var SL = tr(3644);
- 
-     function RL() {
-       var rr, Lr;
-       const tr = null === (rr = (0, SL.g)("currencyAmounts")) || void 0 === rr || null === (Lr = rr.gold) || void 0 === Lr ? void 0 : Lr.amount,
-         [sr, Kr] = (0, pr.useState)(0),
-         Cr = (0, pr.useRef)(tr);
-       return (0, pr.useEffect)((() => {
-         void 0 !== tr && void 0 !== Cr.current && tr > Cr.current && Kr((rr => rr + 1)), Cr.current = tr
-       }), [tr]), void 0 === tr ? null : (0, Hr.jsx)(Ur.g, {
-         placement: "statBars",
-         children: (0, Hr.jsxs)("div", {
-           className: Nr()("CubeWarfareWallet SmallTextBold", {
-             Bump: sr > 0
- ... (16 more removed lines; see GitHub link above)
+       return !oU || RU(UU) ? "" : `${oU} `
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L831-L837` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L142-L143) · [Before (L831-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L831-L837)

```diff
-     function yL(rr) {
-       let {
-         endsAt: Lr
-       } = rr;
-       return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsx)("div", {
-         className: "CubeWarfareProtectionEdge"
-       })
+     function mU(UU, oU, yU, qU) {
+       return RU(UU) ? `attribute ${oU}: ${kU(UU,yU)};` : `attribute ${pU(UU,qU)}${yU} ${oU};`
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L840-L863` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L146-L147) · [Before (L840-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L840-L863)

```diff
-     function qL(rr) {
-       let {
-         endsAt: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Br.z)(), [sr] = (0, pr.useState)((() => Math.max(0, Lr - performance.now())));
-       return (0, tL.b)(Lr), Lr <= performance.now() ? null : (0, Hr.jsxs)("div", {
-         className: "CubeWarfareProtection",
-         children: [(0, Hr.jsx)(yr.d, {
-           name: "shield-halved",
-           className: "CubeWarfareProtectionIcon"
-         }), (0, Hr.jsxs)("div", {
-           className: "CubeWarfareProtectionText SmallTextBold",
-           children: [tr("cubeWarfareHud:spawnProtected"), (0, Hr.jsx)("small", {
-             children: tr("cubeWarfareHud:spawnProtectedHint")
- ... (8 more removed lines; see GitHub link above)
+     function CU(UU, oU, yU, qU) {
+       return RU(UU) ? `varying ${oU}: ${kU(UU,yU)};` : `varying ${pU(UU,qU)}${yU} ${oU};`
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L877-L948` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L150-L151) · [Before (L877-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L877-L948)

```diff
-     function ZL(rr) {
-       let {
-         item: Lr,
-         shotsLeft: tr,
-         clipSize: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = function(rr, Lr, tr) {
-         const [sr, Kr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(rr), br = (0, pr.useRef)(0);
-         return (0, dr.d)("middleScreenBarInitiate", (rr => {
-           let {
-             duration: tr
-           } = rr;
-           tr >= 400 && Cr.current < Lr && Kr({
-             key: ++br.current,
- ... (56 more removed lines; see GitHub link above)
+     function wU(UU, oU, yU) {
+       return RU(UU) ? `uniform ${oU}: ${kU(UU,yU)};` : `uniform ${yU} ${oU};`
```
