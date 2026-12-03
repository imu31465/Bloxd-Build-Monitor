# Changed — Bundle Modifications Report (Part 014 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `14 / 87` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L17` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L26-L27) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L17)

```diff
-       RU !== UU && (RU = UU, qU.m.MT("replayViewer|videoExportChanged"))
+       UU.unfreezeWorldMatrix();
+       for (const uU of UU.getChildren()) NU(uU)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L19-L49` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L29-L40) · [Before (L19-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L19-L49)

```diff
-   },
-   39205: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       g: () => kU,
-       k: () => ZU,
-       o: () => MU,
-       p: () => FU
-     });
-     var qU = yU(741),
-       RU = yU(2111),
-       DU = yU(6298);
-     class VU {
-       constructor(UU, oU) {
-         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
-       }
- ... (15 more removed lines; see GitHub link above)
+     async function dU(UU, uU, FU, tU) {
+       let {
+         keepTransforms: aU,
+         backFaceCulling: pU
+       } = tU;
+       const nU = await (0, gU.k)(uU, UU),
+         dU = (0, gU.f)(null !== FU && void 0 !== FU ? FU : uU, UU, void 0, pU);
+       (0, gU.l)(nU, dU, {
+         keepTransforms: aU,
+         backFaceCulling: pU,
+         onProcessedMesh: uU => {
+           UU.npU(uU, !1), uU.isVisible = !1
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L51-L55` → after: `L42-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L42-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L42-L48) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L51-L55)

```diff
-         return yU
-       }
-       lines() {
-         return this.rows().map((UU => UU.join(",")))
-       }
+       });
+       for (const gU of nU.rootNodes) NU(gU);
+       return nU
+     }
+ 
+     function AU(UU, uU) {
+       for (const FU of [UU, ...UU.getChildMeshes()]) "isVisible" in FU && (FU.isVisible = uU)
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L93` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L52-L54) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L93)

```diff
-       return "js" === UU ? nU.jsClient : nU.wasmClient
+       const uU = new Map;
+       for (const FU of UU.getNodes()) uU.set(FU.name, FU);
+       return uU
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L95-L98` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L56-L58) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L95-L98)

```diff
-     class KU {
-       constructor() {
-         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
-       }
+ 
+     function WU(UU, uU, FU, tU) {
+       AU(UU, !0), (0, gU.p)(UU, uU.overlayColour), FU.attachTransformNode(UU, tU, FU.getNamedNode(tU, uU.destNode))
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L100-L114` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L60-L62) · [Before (L100-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L100-L114)

```diff
-     const FU = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(PU.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(UU, oU) {
-         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wU(UU)) : oU && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(nU.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new KU, null !== this.startedClient && this.changeAt(this.startedAtMs, wU(this.startedClient), 1))
+     class KU {
+       constructor(UU, uU, FU) {
+         this.de = UU, this.thinInstMgr = uU, this.rY = FU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L116-L118` → after: `L64-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L64-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L64-L83) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L116-L118)

```diff
-       step(UU, oU) {
-         var yU;
-         UU[oU + 6] !== MU.bC && (null === (yU = this.rings) || void 0 === yU || yU.steps.push(UU, oU))
+       loadModel(UU, uU, FU) {
+         const tU = (0, gU.g)(UU, uU);
+         return tU in this.modelCache || (this.modelCache[tU] = (async () => {
+           try {
+             const tU = oU(await dU(this.de, UU, uU, {
+                 keepTransforms: void 0 !== FU,
+                 backFaceCulling: !1
+               })),
+               aU = void 0 === FU ? null : (0, pU.l)(FU, (UU => {
+                 const uU = tU.get(UU);
+                 return uU ? (0, pU.h)(uU) : null
+               }));
+             return {
+               nodesByName: tU,
+               bones: null === aU ? null : new nU(aU, tU)
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L120-L151` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L85) · [Before (L120-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L120-L151)

```diff
-       cameraSet(UU, oU) {
-         var yU;
-         null === (yU = this.rings) || void 0 === yU || yU.cameraSets.push(UU, oU)
-       }
-       mouseMove(UU, oU) {
-         const yU = this.rings;
-         if (null === yU) return;
-         const qU = this.sample;
-         qU[0] = UU.timeStamp, qU[1] = performance.now(), qU[2] = UU.movementX, qU[3] = UU.movementY, qU[4] = oU ? 1 : 0, yU.events.push(qU)
-       }
-       frame(UU, oU, yU, qU) {
-         const RU = this.rings;
-         if (null === RU || qU === ZU.none) return;
-         const DU = this.sample;
-         DU[0] = performance.now(), DU[1] = UU, DU[2] = oU, DU[3] = yU, DU[4] = qU, RU.frames.push(DU)
-       }
- ... (16 more removed lines; see GitHub link above)
+       async update(UU, uU) {
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L153-L162` → after: `L87-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L87-L97) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L153-L162)

```diff
-         const RU = UU - 6e4,
-           DU = this.rings,
-           VU = function(UU, oU) {
-             var yU;
-             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const DU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.rows(qU, RU)) && void 0 !== yU ? yU : [];
-             return {
-               columns: oU,
-               fromMs: 0 === DU.length ? null : DU[0][qU],
-               rows: DU
+         const {
+           thinInstMgr: gU,
+           rY: pU
+         } = this;
+         this.cosmeticNames[UU] = uU;
+         const nU = this.attachmentsByType[UU];
+         if (nU)
+           for (const {
+               mesh: aU,
+               destNode: dU,
+               bones: oU
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L164-L189` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L99-L121) · [Before (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L164-L189)

```diff
-           };
-         return {
-           version: qU.d,
-           client: null !== (yU = this.startedClient) && void 0 !== yU ? yU : "not started",
-           savedAt: (new Date).toISOString(),
-           savedAtMs: UU,
-           keptMs: 6e4,
-           page: window.location.href,
-           userAgent: navigator.userAgent,
-           devicePixelRatio: window.devicePixelRatio,
-           screen: {
-             width: window.screen.width,
-             height: window.screen.height
-           },
-           Cw: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
- ... (10 more removed lines; see GitHub link above)
+             of nU) {
+             null !== oU && (0, tU.pb)(this.shownBones, oU), AU(aU, !1);
+             const UU = gU.getNamedNode(pU, dU);
+             gU.detachTransformNodeIfFound(aU, pU, UU)
+           }
+         this.attachmentsByType[UU] = [];
+         const NU = (0, aU.i)(UU, uU);
+         if (null !== NU && void 0 !== NU && null !== (FU = NU.attachments) && void 0 !== FU && FU.length)
+           for (const tU of NU.attachments) {
+             let FU;
+             try {
+               FU = await this.loadModel(tU.modelGlb, tU.texture, tU.animation)
+             } catch {
+               continue
+             }
+             if (this.cosmeticNames[UU] !== uU) return;
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L191-L195` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L123-L124) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L191-L195)

```diff
-       save(UU) {
-         const oU = JSON.stringify(this.toJson(performance.now(), UU));
-         (0, RU.d)(new Blob([oU], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+       writePoses(UU) {
+         for (const uU of this.shownBones) uU.write(UU)
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L199` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L128) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L199)

```diff
-   39198: (UU, oU, yU) => {
+   44853: (UU, uU, FU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L201-L205` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L130-L132) · [Before (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L201-L205)

```diff
-       LOOK_DEBUG_HEADER: () => nU,
-       endLookDebugTake: () => wU,
-       noteLookDroppedCopy: () => KU,
-       saveLookCapture: () => FU,
-       startLookDebug: () => CU
+       openMobLineupPreview: () => TU,
+       openMobPreview: () => OU,
+       openPetPreview: () => HU
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L207-L213` → after: `L134-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L134-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L134-L215) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L207-L213)

```diff
-     var qU = yU(6298),
-       RU = yU(4308),
-       DU = yU(2298);
-     const VU = new Map(Object.entries(qU.k).map((UU => {
-       let [oU, yU] = UU;
-       return [yU, oU]
-     })));
+     var tU = FU(43605),
+       aU = FU(43845),
+       gU = FU(44862),
+       pU = FU(40512),
+       nU = FU(40392),
+       NU = FU(44014),
+       dU = FU(44877),
+       AU = FU(41784),
+       oU = FU(40475),
+       WU = FU(40453),
+       KU = FU(40387),
+       xU = FU(41695),
+       LU = FU(41691),
+       eU = FU(41442),
+       bU = FU(40484),
+       qU = FU(2841),
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L216` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L218-L220) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L216)

```diff
-       return (0, DU.D)(UU).toFixed(1)
+       return jU[UU] ??= (0, eU.x)(UU, rU().de, !0).catch((uU => {
+         throw delete jU[UU], uU
+       })), jU[UU]
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L219-L220` → after: `L223-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L223-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L223-L231) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L219-L220)

```diff
-     function MU(UU, oU) {
-       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
+     function kU(UU) {
+       let uU = QU.get(UU);
+       return uU || (uU = hU.u[UU].loadModel(rU().de, !1).then((UU => (UU.QG(!1), UU)), (uU => {
+         throw QU.delete(UU), uU
+       })), QU.set(UU, uU)), uU
+     }
+ 
+     function BU() {
+       return 2 * yU * Math.tan(rU().camera.fov / 2)
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L226` → after: `L235-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L235-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L235-L313) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L226)

```diff
-       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
+       var uU, FU, tU;
+       let {
+         mobType: aU,
+         variation: gU,
+         animation: pU
+       } = UU, NU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, vU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const iU = null !== (uU = null === NU || void 0 === NU ? void 0 : NU.size) && void 0 !== uU ? uU : 1,
+         yU = null !== (FU = null === NU || void 0 === NU ? void 0 : NU.cosmetics) && void 0 !== FU ? FU : [],
+         JU = null !== (tU = null === NU || void 0 === NU ? void 0 : NU.Fy) && void 0 !== tU ? tU : null;
+       let SU = !1,
+         ZU = null,
+         jU = null;
+       const {
+         engine: QU,
+         de: MU
+       } = rU(), XU = MU.onBeforeRenderObservable.add((() => {
+ ... (63 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L230` → after: `L317-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L317-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L317-L343) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L230)

```diff
-       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
+       let {
+         mobType: uU,
+         variation: FU,
+         metaInfo: tU,
+         tamed: aU
+       } = UU, gU = !1, pU = null, nU = 0;
+       const NU = (0, qU.i)(),
+         dU = NU.Io.ZY,
+         AU = UU => {
+           nU += SU * (UU / 1e3) % (2 * Math.PI), dU.setRotationEulerY(pU, nU)
+         };
+       return IU(uU).then((UU => {
+         if (gU) return;
+         pU = (0, eU.j)(uU, JU, !0, !0), dU.setPosition(pU, 0, -JU, 0), UU.meshApi.updateVariation(pU, uU, FU);
+         const nU = {
+           wool: "Sheared" !== tU,
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L233-L237` → after: `L346-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L346-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L346-L355) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L233-L237)

```diff
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
+       constructor(UU, uU) {
+         this.place = uU, this.remove = null;
+         const {
+           engine: FU,
+           de: tU,
+           canvas: aU
+         } = rU();
+         UU.appendChild(aU), FU.resize(), FU.runRenderLoop((() => {
+           tU.render()
+         }))
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L239-L240` → after: `L357-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L357-L359) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L239-L240)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       show(UU) {
+         var uU;
+         null === (uU = this.remove) || void 0 === uU || uU.call(this), this.remove = this.place(UU)
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L242-L243` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L361-L366) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L242-L243)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       resize(UU, uU) {
+         const {
+           engine: FU,
+           canvas: tU
+         } = rU();
+         tU.width = UU, tU.height = uU, FU.resize()
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L245-L246` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L368-L370) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L245-L246)

```diff
-       hasEvent() {
-         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       close() {
+         var UU;
+         rU().engine.stopRenderLoop(), null === (UU = this.remove) || void 0 === UU || UU.call(this), this.remove = null
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L250-L340` → after: `L374-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L374-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L374-L378) · [Before (L250-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L250-L340)

```diff
-       constructor() {
-         var UU = this;
-         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (ZU.p.step(oU, yU), !UU.topicOn) return;
-           const qU = oU[yU],
-             RU = oU[yU + 1],
-             DU = oU[yU + 2],
-             VU = oU[yU + 3],
-             kU = oU[yU + 4],
-             MU = oU[yU + 5],
-             nU = oU[yU + 6],
-             PU = oU[yU + 7],
-             pU = oU[yU + 8],
-             mU = oU[yU + 9],
-             CU = UU.tally;
- ... (75 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.preview = void 0, this.view = {
+           figures: [],
+           shown: []
+         }, this.aspect = 1, this.placed = [], this.preview = new fU(UU, (() => () => {}))
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L342-L344` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L380-L381) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L342-L344)

```diff
-       eventOutlier(UU) {
-         const oU = this.tally;
-         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
+       show(UU) {
+         UU.figures !== this.view.figures && this.preload(UU.figures), this.view = UU, this.place()
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L346-L357` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L383-L384) · [Before (L346-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L346-L357)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const UU = this.takes.look();
-         if (UU.length >= nU) {
-           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
-           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
-         }
-         const oU = this.takes.cameraSets();
-         if (oU.length >= qU.e) {
-           this.counted(ZU.c.cameraSetsLost, oU[0]);
-           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
-         }
+       resize(UU, uU) {
+         this.preview.resize(UU, uU), this.aspect = UU / uU, this.place()
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L359-L360` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L386-L389) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L359-L360)

```diff
-       droppedCopy() {
-         this.counted(ZU.c.droppedCopies, 1)
+       close() {
+         this.preview.close();
+         for (const UU of this.placed) null === UU || void 0 === UU || UU.remove();
+         this.placed = []
```

#### 30. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L362-L366` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L391-L398) · [Before (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L362-L366)

```diff
-       counted(UU, oU) {
-         if (0 === oU) return;
-         if (ZU.p.change(UU, oU), !this.topicOn) return;
-         const yU = this.tally;
-         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
+       preload(UU) {
+         const uU = () => {};
+         IU("NPC").catch(uU);
+         for (const {
+             Fy: FU,
+             cosmetics: tU
+           }
+           of UU) null !== FU && kU(FU).catch(uU), sU(rU().de, tU).catch(uU)
```

#### 31. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L368-L369` → after: `L400-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L400-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L400-L417) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L368-L369)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       place() {
+         const {
+           figures: UU,
+           shown: uU
+         } = this.view, FU = UU.map(((FU, tU) => {
+           var aU;
+           const gU = null !== (aU = this.placed[tU]) && void 0 !== aU ? aU : null;
+           if (!uU[tU]) return null === gU || void 0 === gU || gU.remove(), null;
+           const pU = (nU = (tU + .5) / UU.length, NU = this.aspect, (.5 - nU) * BU() * NU);
+           var nU, NU;
+           return null !== gU && gU.figure === FU && gU.x === pU ? gU : (null === gU || void 0 === gU || gU.remove(), {
+             figure: FU,
+             x: pU,
+             remove: XU(FU, pU)
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L375-L376` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L422) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L375-L376)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return mU ??= new pU, mU.start(UU, oU), mU.record
+       return new fU(UU, MU)
```

#### 33. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L379-L381` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L425-L426) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L379-L381)

```diff
-     function wU() {
-       var UU;
-       null === (UU = mU) || void 0 === UU || UU.endTake()
+     function TU(UU) {
+       return new lU(UU)
```

#### 34. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L384-L398` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L429-L430) · [Before (L384-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L384-L398)

```diff
-     function KU() {
-       var UU;
-       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
-     }
-     async function FU(UU) {
-       var oU;
-       null === (oU = mU) || void 0 === oU || oU.takeRecords();
-       const {
-         clientHintsRead: qU,
-         debugDeviceLines: RU
-       } = await yU.e(38).then((() => yU(36204)));
-       await qU, ZU.p.save({
-         ...UU,
-         device: RU()
-       })
+     function HU(UU) {
+       return new fU(UU, RU)
```

#### 35. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L401` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L433) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L401)

```diff
-   42031: (UU, oU, yU) => {
+   42171: (UU, uU, FU) => {
```

#### 36. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L403` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L435) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L403)

```diff
-       b: () => kU
+       e: () => WU
```

#### 37. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L405-L464` → after: `L437-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L437-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L437-L454) · [Before (L405-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L405-L464)

```diff
-     var qU = yU(28),
-       RU = yU(1560),
-       DU = yU(2880);
-     const VU = "Reconnecting";
-     class kU {
-       constructor(UU) {
-         this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
-           "visible" === document.visibilityState && this.controller.retryNow()
-         }, this.onPageHide = UU => {
-           UU.persisted || this.leave()
-         }, this.controller = new DU.h((oU => UU.reconnect(oU)), {
-           isSessionLive: () => !this.ended && UU.isLive(),
-           onPhaseChanged: UU => {
-             this.onPhaseChanged(UU)
-           },
-           onReconnected: oU => {
- ... (44 more removed lines; see GitHub link above)
+     var tU = FU(40523),
+       aU = FU(40642),
+       gU = FU(40632),
+       pU = FU(40546),
+       nU = FU(40530);
+ 
+     function NU(UU) {
+       return `\n\t\t\t\t${(0,nU.w)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, nU.o)(UU, "mat2", "c", "s", "-s", "c")
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L466-L489` → after: `L456-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L456-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L456-L465) · [Before (L466-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L466-L489)

```diff
-   },
-   42035: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => RU
-     });
-     var qU = yU(40595);
-     class RU {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.onSilent = UU, this.now = oU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
-           var UU;
-           const oU = this.now(),
-             yU = oU - this.lastCheckAt <= 2e3;
-           this.lastCheckAt = oU;
-           const RU = "visible" === document.visibilityState;
-           !RU || yU && this.wasVisible || (this.resumedAt = oU), this.wasVisible = RU, RU && null !== (UU = qU.c.serverSilenceExcused) && void 0 !== UU && UU.call(qU.c) ? this.lastHeardAt = oU : RU && oU - this.lastHeardAt > 12e3 && oU - this.resumedAt > 2e3 && this.onSilent()
- ... (8 more removed lines; see GitHub link above)
+ 
+     function dU(UU, uU) {
+       let FU = (0, nU.zb)(UU, "skele" + (uU - 1));
+       for (let aU = uU - 2; aU >= 0; aU--) FU = (0, nU.rb)(UU, `boneIdx == ${aU}`, (0, nU.zb)(UU, `skele${aU}`), FU);
+       const tU = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,nU.A)(UU,"int","boneIdx",(0,nU.ub)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,nU.A)(UU,"vec3","bone",FU)}\n\t\t\t\t${(0,nU.A)(UU,"vec2","pivot",(0,nU.o)(UU,"vec2","0.0",`${(0,nU.Fb)(UU,"position")}.z`))}\n\t\t\t\t${(0,nU.$)(UU)?`positi … [truncated]
+     }
+ 
+     function AU(UU) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,nU.o)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 39. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L492` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L510) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L492)

```diff
-   42049: (UU, oU, yU) => {
+   42059: (UU, uU, FU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L497-L519` → after: `L515-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L515-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L515-L547) · [Before (L497-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L497-L519)

```diff
-     var qU = yU(2078),
-       RU = yU(224),
-       DU = yU(2046),
-       VU = yU(2198),
-       kU = yU(1449),
-       MU = yU(142),
-       ZU = yU(1377);
-     async function nU(UU, oU) {
-       const {
-         "3PSIDMCPP": yU
-       } = await (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/app-attestation`, oU, {
-         retries: 0
-       }, UU.getMetricsCookies());
-       UU.setAppAttestedAuthJwt(yU)
-     }
-     async function TU(UU) {
- ... (7 more removed lines; see GitHub link above)
+     var tU = FU(40523),
+       aU = FU(40632),
+       gU = FU(40530),
+       pU = FU(40546);
+     const nU = "bloxdTextLodBias",
+       NU = [{
+         name: nU,
+         type: "float"
+       }],
+       dU = "bloxdTextSample",
+       AU = {
+         planes: -.5,
+         boards: -.5
+       },
+       oU = {
+         name: "TextSampler",
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L521-L547` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L549-L551) · [Before (L521-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L521-L547)

```diff
-         }(UU)) return !0;
-       try {
-         const {
-           token: oU
-         } = await (0, VU.b)();
-         return await nU(UU, {
-           appCheckToken: oU
-         }), !0
-       } catch (oU) {
-         return oU instanceof qU.b && "failed" === oU.code ? (console.warn("The app couldn't get an App Check token:", oU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", oU), !1
-       }
-     }
-     async function hU(UU, oU) {
-       return function(UU) {
-         return "object" === typeof UU && null !== UU && UU.code === RU.d.VpnIp.code
-       }(oU) && function(UU) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       };
+     (0, pU.k)(oU)
```

#### 42. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L549-L552` → after: `L553-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L553-L558) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L549-L552)

```diff
-   42042: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => hU,
-       f: () => nU
+   44887: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       CapeMaterialPlugin: () => vU,
+       HueTintMaterialPlugin: () => iU,
+       LifeformMaterialPlugin: () => sU,
+       OverlayMaterialPlugin: () => GU
```

#### 43. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L554-L579` → after: `L560-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L560-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L560-L572) · [Before (L554-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L554-L579)

```diff
-     var qU = yU(224),
-       RU = yU(2222),
-       DU = yU(1460),
-       VU = yU(10710);
-     const kU = [250, 500, 1e3, 2e3, 1250],
-       MU = 406;
- 
-     function ZU(UU) {
-       if ("object" !== typeof UU || null === UU) return !1;
-       const {
-         code: oU,
-         message: yU
-       } = UU, RU = qU.d.duplicateLobbyNameError;
-       return (oU === RU.code || oU === MU) && (yU === RU.text || yU === RU.text + qU.k)
-     }
-     async function nU(UU, oU) {
- ... (10 more removed lines; see GitHub link above)
+     var tU = FU(44891),
+       aU = FU(41355);
+     class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
+     var pU = FU(40637);
+     class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
+     var NU = FU(41168);
+     class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
+     var AU = FU(40655),
+       oU = FU(44034),
+       WU = FU(40652);
+     class KU extends((0, tU.e)(WU.g)) {
+       constructor(UU, uU, FU) {
+         super(UU, uU, FU), (0, AU.f)(UU)
```

#### 44. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L581-L588` → after: `L574-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L574-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L574-L590) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L581-L588)

```diff
-     }
-     const TU = new Set([qU.d.duplicateLobbyNameError.code, qU.d.lobbyCantBeCreated.code, qU.d.roomDisposedEarlyError.code, qU.d.roomDisposedLateError.code, qU.d.serverRoomLimitReached.code]);
- 
-     function hU(UU) {
-       if (ZU(UU)) return !0;
-       const oU = (0, VU.e)(UU);
-       return "number" === typeof oU && TU.has(oU)
-     }
+       dispose(UU) {
+         (0, AU.i)(this._material), super.dispose(UU)
+       }
+     }(0, tU.g)(WU.g, KU), (0, WU.k)({
+       disableUnusedSpecularTerm: tU.d,
+       isLightingDisabled: UU => UU instanceof oU.StandardMaterial && UU.disableLighting
+     });
+     var xU = FU(42059);
+     class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
+     var eU = FU(42171),
+       bU = FU(40520),
+       qU = FU(41471),
+       CU = FU(40646);
+     class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
+     class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
+     class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L590` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L592) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L590)

```diff
-   10700: (UU, oU, yU) => {
+   10871: (UU, uU, FU) => {
```

#### 46. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L593` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L595-L597) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L593)

```diff
-       h: () => MU
+       h: () => pU,
+       k: () => nU,
+       l: () => NU
```

#### 47. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L595` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L599-L601) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L595)

```diff
-     var qU = yU(411);
+     var tU = FU(25);
+     const aU = "touchSprintChanged";
+     let gU = !0;
```

#### 48. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L597-L617` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L603-L604) · [Before (L597-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L597-L617)

```diff
-     function RU(UU) {
-       if (!UU.startsWith("{")) return UU;
-       let oU;
-       try {
-         oU = JSON.parse(UU)
-       } catch {
-         return UU
-       }
-       return function(UU) {
-         if (null === (0, qU.Xe)(UU)) return !1;
-         const {
-           params: oU
-         } = UU;
-         return void 0 === oU || "object" === typeof oU && null !== oU && Object.values(oU).every((UU => "string" === typeof UU))
-       }(oU) ? oU : UU
-     }
- ... (5 more removed lines; see GitHub link above)
+     function pU() {
+       return gU
```

#### 49. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L621-L622` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L608) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L621-L622)

```diff
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU(oU)
+       UU !== gU && (gU = UU, tU.h.ao(aU, UU))
```

#### 50. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L625-L632` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L611-L612) · [Before (L625-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L625-L632)

```diff
-     function ZU(UU) {
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: kU(oU)
-         }
-       })
+     function NU(UU, uU) {
+       return null !== UU && null !== uU && UU > uU
```

#### 51. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L635` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L615) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L635)

```diff
-   39394: (UU, oU, yU) => {
+   44891: (UU, uU, FU) => {
```

#### 52. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L638-L640` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L618-L619) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L638-L640)

```diff
-       h: () => nU,
-       i: () => PU,
-       m: () => TU
+       e: () => CU,
+       g: () => wU
```

#### 53. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L642-L652` → after: `L621-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L621-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L621-L635) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L642-L652)

```diff
-     var qU = yU(411),
-       RU = yU(785),
-       DU = yU(799),
-       VU = yU(38);
-     const kU = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       MU = "playSessionGameNameWithVariation",
-       ZU = "wasMatchmakePlayer";
+     var tU = FU(44034),
+       aU = FU(44893),
+       gU = FU(44929),
+       pU = FU(44895),
+       nU = FU(41143),
+       NU = FU(41146),
+       dU = FU(41151),
+       AU = FU(41154),
+       oU = FU(40618),
+       WU = FU(40574),
+       KU = FU(40577),
+       xU = FU(44897),
+       LU = FU(40546),
+       eU = FU(40563),
+       bU = FU(40530);
```

#### 54. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L654-L656` → after: `L637-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L637-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L637-L642) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L654-L656)

```diff
-     function nU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n;
-       (0, DU.k)(UU, kU)
+     function qU(UU, uU) {
+       return Object.assign((function(UU, FU, tU, aU) {
+         return uU(this.featureState, UU, FU, tU, aU)
+       }), {
+         eo: UU
+       })
```

#### 55. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L659-L660` → after: `L645-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L645-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L645-L672) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L659-L660)

```diff
-     function TU() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n).setItem(ZU, !0)
+     function CU(UU) {
+       const uU = class extends xU.b {
+           constructor(uU, FU) {
+             const tU = (0, eU.jb)(uU),
+               aU = tU && (0, eU.y)(tU, UU.name);
+             for (var gU = arguments.length, pU = new Array(gU > 2 ? gU - 2 : 0), nU = 2; nU < gU; nU++) pU[nU - 2] = arguments[nU];
+             super(uU, UU.name, UU.priority, aU ? aU.defines : UU.defines(...pU), !1), this.featureState = void 0, this.featureState = FU, this._pluginManager._addPlugin(this), this._enable(!0), (0, eU.B)(this._material, UU, this.featureState, this._pluginDefineNames)
+           }
+           getClassName() {
+             return UU.className
+           }
+           isCompatible(UU) {
+             return UU === bU.c.GLSL || UU === bU.c.WGSL
+           }
+         },
+         FU = (0, LU.f)(UU);
+ ... (12 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L663-L665` → after: `L679-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L679-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L679-L708) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L663-L665)

```diff
-     function hU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n;
-       return (0, DU.d)(UU, kU)
+     function PU(UU, uU, FU) {
+       return (0, GU.d)(FU, uU.urls, (() => async function(UU, uU, FU) {
+         const {
+           width: tU
+         } = UU[0].getSize(), aU = UU.map(((UU, FU) => {
+           var aU;
+           const gU = Math.round(UU.getSize().height / tU),
+             pU = null === uU || void 0 === uU ? void 0 : uU[FU];
+           return {
+             pixels: pU && pU.byteLength === tU * tU * gU * 4 ? pU : null !== (aU = hU.get(UU.getInternalTexture())) && void 0 !== aU ? aU : UU._readPixelsSync(),
+             layers: gU
+           }
+         })), gU = Math.min(FU.uL().getCaps().texture2DArrayMaxLayerCount, 256), nU = (0, GU.c)(aU, tU, gU).map((UU => {
+           let {
+             pixels: uU,
+             layers: aU
+ ... (14 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L667-L688` → after: `L710-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L710-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L710-L781) · [Before (L667-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L667-L688)

```diff
- 
-     function PU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU.n;
-       const yU = (0, DU.d)(oU, kU),
-         nU = function(UU) {
-           const oU = UU.getItem(MU);
-           return "string" !== typeof oU ? null : oU
-         }(oU),
-         TU = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n).getItem(ZU)
-         }(oU);
-       let hU;
-       return hU = null !== yU && null !== nU && (0, DU.h)(oU, kU) && function(UU, oU, yU) {
-           const RU = (0, qU.uc)(UU),
-             DU = (0, qU.uc)(oU),
-             VU = (0, qU.pc)(UU),
- ... (6 more removed lines; see GitHub link above)
+     const hU = new WeakMap;
+     var EU = FU(41163);
+     class yU extends(CU(NU.j)) {
+       constructor(UU, uU) {
+         super(UU, uU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = uU.textures.map((UU => UU.mirror)), uU.useWebGL2 && !uU.imagesPerAtlas.length && uU.textureAtlases.splice(0, uU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU … [truncated]
+           UU.onLoadObservable.add((UU => {
+             this.setTextureArrayData(UU, uU).catch((UU => {
+               console.error(`Failed to build the texture arrays, at atlas ${uU}`, UU)
+             }))
+           }))
+         })), (0, EU.n)(uU, UU.shaderLanguage)
+       }
+       async setTextureArrayData(UU, uU) {
+         const FU = this.featureState,
+           {
+             width: tU,
+ ... (56 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L716-L718` → after: `L784-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L784-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L784-L830) · [Before (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L716-L718)

```diff
-     function sU() {
-       var UU, oU;
-       return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (oU = navigator.language) && void 0 !== oU ? oU : "none"], "en-Gb"]
+     function RU(UU, uU) {
+       if (!(uU instanceof tU.StandardMaterial) || uU.specularTexture) return;
+       const {
+         r: FU,
+         g: aU,
+         b: gU
+       } = uU.specularColor;
+       0 === FU && 0 === aU && 0 === gU && (UU.SPECULARTERM = !1)
+     }(0, AU.e)({
+       disableUnusedSpecularTerm: RU
+     });
+     var fU = FU(40584),
+       lU = FU(40830);
+     const OU = new RegExp(`^#define ${dU.c}\\s*$`, "m");
+     class TU extends(CU(dU.h)) {
+       constructor(UU, uU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L721-L755` → after: `L835-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L835-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L835-L882) · [Before (L721-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L721-L755)

```diff
-     function rU(UU, oU, yU, rU, aU) {
-       const OU = (0, qU.m)(oU) ? (0, qU.q)(oU) : null,
-         JU = UU.isLoggedIn() && void 0 !== (0, RU.e)(DU.q, pU.siteUsed) ? (0, eU.i)() : null,
-         GU = {
-           cookies: (0, mU.getAllCookiesForGameNameWithVariation)(oU),
-           isMobile: (0, PU.isMobile)(),
-           isUsingCustomGameTexturePack: null !== OU && aU(OU),
-           generalCookies: {
-             joinDiscord: !!KU.k.getItem("DiscordPressed"),
-             newGo: hU.c,
-             ...UU.getMetricsCookies(),
-             trafficCode: rU,
-             compliance: PU.compliance
-           },
-           browserInfo: {
-             ua: window.navigator.userAgent,
- ... (19 more removed lines; see GitHub link above)
+     function wU(UU, uU) {
+       mU.set(UU, uU)
+     }
+     wU(nU.c, vU), wU(NU.j, yU), wU(dU.h, TU), wU(AU.f, XU), wU(oU.c, HU), (0, WU.b)({
+       create: (UU, uU) => {
+         const FU = new tU.StandardMaterial(UU.name, uU);
+         return (0, fU.n)(UU, FU), FU.detailMap._pluginDefineNames
+       },
+       write: (UU, uU, FU) => {
+         (0, fU.O)(UU.mirror, uU, FU)
+       },
+       addFeature: (UU, uU, FU) => {
+         const tU = mU.get(uU.feature);
+         if (!tU) throw new Error(`${uU.feature.name} has no plugin class (registerPluginClass)`);
+         new tU(UU.mirror, uU.state, ...FU)
+       },
+ ... (32 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L757-L766` → after: `L884-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L884-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L884-L918) · [Before (L757-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L757-L766)

```diff
-           ...null !== JU && {
-             webGpuLoss: JU
-           }
-         };
-       return null !== OU && (0, MU.od)(OU) ? (GU.lobbyName = (0, qU.j)(OU, (0, qU.p)(oU), yU), {
-         roomName: `classic_${ZU.f}`,
-         joinOptions: GU
-       }) : {
-         roomName: oU,
-         joinOptions: GU
+           bU = new pU.b(null, uU, eU);
+         fU.o.set(bU, oU), Object.assign(bU, dU), bU.updateURL(tU, xU);
+         const qU = bU.getInternalTexture();
+         qU && (qU.label = LU), UU.uvSet = bU.coordinatesIndex, UU.matrix.set((0, fU.L)(bU)), (0, KU.N)(UU, bU)
+       },
+       cube: (UU, uU, FU) => {
+         let {
+           rootUrl: tU,
+           files: gU,
+           noMipmap: nU,
+           luminance: NU
+         } = FU;
+         const {
+           samplingMode: dU
+         } = UU.sampler, AU = dU === (0, KU.D)(nU) ? null : () => {
+           (0, fU.I)(oU, dU)
+ ... (19 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L768` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L920) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L768)

```diff
-     }
+     })
```

#### 62. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L770` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L922) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L770)

```diff
-   42060: (UU, oU, yU) => {
+   44923: (UU, uU, FU) => {
```

#### 63. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L772-L773` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L924-L926) · [Before (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L772-L773)

```diff
-       b: () => PU,
-       f: () => hU
+       e: () => AU,
+       f: () => oU,
+       i: () => WU
```

#### 64. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L775-L780` → after: `L928-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L928-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L928-L1028) · [Before (L775-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L775-L780)

```diff
-     const qU = "ue:",
-       RU = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       DU = "[A-Za-z0-9]{1,24}",
-       VU = 15,
-       kU = new RegExp(`^${DU}$`);
-     new RegExp(`^${qU}(${[...RU,"other"].join("|")}):(?:n|k(${DU})|b(0|[1-9][0-9]?)):([01])([01])$`);
+     var tU = FU(44914),
+       aU = FU(43825),
+       gU = FU(44078),
+       pU = FU(44194),
+       nU = FU(44921),
+       NU = FU(44188),
+       dU = FU(40704);
+     class AU extends pU.b {
+       constructor() {
+         super(...arguments), this.model = null, this.onGeometryUpdated = (UU, uU) => {
+           this.releaseUnlessInstanced(uU)
+         }, this.onLinked = null
+       }
+       link(UU) {
+         var uU;
+         (0, dU.m)(UU), this.model = UU, null === (uU = this.onLinked) || void 0 === uU || uU.call(this, UU)
+ ... (85 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L782-L785` → after: `L1030-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L1030-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L1030-L1048) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L782-L785)

```diff
-     function MU(UU, oU, yU, DU, MU) {
-       const ZU = "string" === typeof UU && RU.includes(UU) ? UU : "other";
-       let nU = "n";
-       return "string" === typeof oU ? nU = kU.test(oU) ? `k${oU}` : "n" : "number" === typeof yU && Number.isInteger(yU) && yU >= 0 && yU <= VU && (nU = `b${yU}`), `${qU}${ZU}:${nU}:${DU?1:0}${MU?1:0}`
+     function oU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nU.b(UU, FU);
+       const aU = (0, dU.l)(uU),
+         {
+           positions: gU,
+           normals: oU,
+           uvs: WU,
+           indices: KU,
+           named: xU = {}
+         } = uU,
+         LU = new NU.e;
+       LU.positions = gU, LU.normals = null !== oU && void 0 !== oU ? oU : null, LU.uvs = null !== WU && void 0 !== WU ? WU : null, LU.indices = KU;
+       const eU = new AU(pU.b.RandomId(), FU, LU, !1, tU);
+       for (const {
+           kind: pU,
+           components: nU
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L791-L795` → after: `L1051-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L1051-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L1051-L1089) · [Before (L791-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L791-L795)

```diff
-     function hU(UU) {
-       const oU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, ZU.s)(UU) && !UU.closest("#root");
-       return {
-         editable: (0, nU.b)(UU),
-         outsideView: oU
+     function WU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const aU = new nU.b(UU, FU),
+         {
+           positions: gU,
+           normals: pU,
+           uvs: dU,
+           indices: AU
+         } = uU;
+       return Object.assign(new NU.e, {
+         positions: gU,
+         normals: pU,
+         uvs: dU,
+         indices: AU
+       }).applyToMesh(aU, tU), aU
+     }
+ ... (23 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L799-L810` → after: `L1099-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L1099-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/186.js#L1099-L1113) · [Before (L799-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/186.js#L799-L810)

```diff
-     function PU(UU) {
-       return TU ??= function(UU) {
-         try {
-           const {
-             editable: oU,
-             outsideView: yU
-           } = hU(UU.target), qU = UU;
-           return MU(UU.type, qU.code, qU.button, oU, yU)
-         } catch {
-           return MU(null, null, null, !1, !1)
-         }
-       }(UU), TU
+     function gU(UU, uU, FU) {
+       var tU, gU;
+       const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
+       aU.set(UU, pU);
+       const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
+       pU.set(uU[0], nU);
+       const NU = nU.find((UU => UU.urls.length === uU.length && UU.urls.every(((UU, FU) => UU === uU[FU]))));
+       if (NU) return NU.built;
+       const dU = {
+         urls: [...uU],
+         built: FU()
+       };
+       return nU.push(dU), dU.built.catch((() => {
+         nU.splice(nU.indexOf(dU), 1)
+       })), dU.built
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L2)

```diff
- export const ids = [187];
+ export const ids = [187, 250];
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4-L3882` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4-L3882)

```diff
-   42080: (UU, oU, yU) => {
-     function qU(UU) {
-       return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
-     }
-     yU.d(oU, {
-       e: () => qU
-     })
-   },
-   42027: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU
-     });
-     var qU = yU(28),
-       RU = yU(2367);
- 
-     function DU(UU) {
- ... (3863 more removed lines; see GitHub link above)
+   39525: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L3885` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L8) · [Before (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L3885)

```diff
-       g: () => VU
+       f: () => LU
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L3887-L3892` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L10-L18) · [Before (L3887-L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L3887-L3892)

```diff
-     var qU = yU(41369);
-     let RU = !1;
- 
-     function DU() {
-       return RU
-     }
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(39566),
+       pU = FU(39564),
+       nU = FU(39582),
+       NU = FU(1424),
+       dU = FU(39533),
+       AU = FU(39573),
+       oU = FU(1548);
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L3895-L4050` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L21-L39) · [Before (L3895-L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L3895-L4050)

```diff
-       RU = UU, UU ? qU.h.setMultiplierType("emoteWheel", 0) : qU.h.removeMultiplier("emoteWheel")
-     }
-   },
-   42078: (UU, oU, yU) => {
-     function qU(UU) {
-       return Boolean(UU.MJ.useInventory && UU.MJ.useFullInventory && UU.YG.uRU(UU.zW))
-     }
-     yU.d(oU, {
-       b: () => qU
-     })
-   },
-   41990: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU,
-       d: () => RU
-     });
- ... (140 more removed lines; see GitHub link above)
+       let {
+         achievementKey: uU,
+         unlockedAt: FU
+       } = UU;
+       const {
+         t: tU,
+         selectedLanguage: aU
+       } = (0, NU.C)(), nU = (0, gU.i)(uU), WU = pU.h.getDefinition(uU);
+       if (!nU || !WU) return null;
+       const KU = null === FU ? WU.title : `${WU.title}\n${tU("achievements:unlockedOn",{date:(0,AU.e)(aU.code,FU)})}`;
+       return (0, oU.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: KU,
+         children: (0, oU.jsx)(dU.c, {
+           scope: nU.scope,
+           id: nU.name,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4055-L4072` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L47-L58) · [Before (L4055-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4055-L4072)

```diff
-         added: oU,
-         removed: yU,
-         settingChanges: qU
-       } = ZU.apply(UU);
-       for (const {
-           playerId: RU,
-           name: DU
-         }
-         of yU) void 0 === DU || CU(RU) || VU.c.delete(DU);
-       for (const {
-           playerId: DU,
-           settings: VU
-         }
-         of qU)
-         if (CU(DU)) mU(DU, VU);
-         else
- ... (2 more removed lines; see GitHub link above)
+         t: FU
+       } = (0, NU.C)();
+       return null !== uU.achKey ? (0, oU.jsx)(WU, {
+         achievementKey: uU.achKey,
+         unlockedAt: uU.achUnlockedAt
+       }) : (0, oU.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: FU("achievements:secretTitle"),
+         children: (0, oU.jsx)(xU, {
+           scope: uU.achScope
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4076-L4080` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L62-L70) · [Before (L4076-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4076-L4080)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZU.getSettings(UU);
-       if (oU) {
-         (0, RU.d)(UU);
-         for (const yU in oU)(0, RU.c)(UU, yU, oU[yU])
-       }
+       let {
+         scope: uU
+       } = UU;
+       return (0, oU.jsx)(dU.c, {
+         scope: uU,
+         id: "",
+         locked: !1,
+         hidden: !0
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4084-L4166` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L74) · [Before (L4084-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4084-L4166)

```diff
-       return UU === (0, MU.g)().FW || (0, MU.d)().client.hasEntity(UU)
-     }(0, DU.onGameReset)(TU)
-   },
-   41025: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => JU,
-       f: () => sU,
-       i: () => aU,
-       k: () => OU,
-       n: () => GU
-     });
-     var qU = yU(39972),
-       RU = yU(41034),
-       DU = yU(422),
-       VU = yU.n(DU),
-       kU = yU(5253);
- ... (67 more removed lines; see GitHub link above)
+       return pU.h.getKnownKeys(UU)
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4170-L4190` → after: `L78-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L78-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L78-L106) · [Before (L4170-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4170-L4190)

```diff
-       var oU, yU;
-       return 1 / (null !== (oU = null === (yU = UU.bT.RVU()) || void 0 === yU ? void 0 : yU.projectionMatrix[0]) && void 0 !== oU ? oU : UU.bT.iW().activeCamera.getProjectionMatrix().m[0])
-     }
- 
-     function GU(UU, oU, yU) {
-       const qU = UU.bT.RVU(),
-         RU = qU ? qU.worldMatrix : UU.bT.iW().activeCamera.getWorldMatrix().m,
-         DU = UU.RP;
-       for (let VU = 0; VU < 3; VU++) oU[VU] = RU[12 + VU] + DU[VU], yU[VU] = RU[8 + VU];
-       VU().normalize(yU, yU)
-     }
- 
-     function YU(UU, oU) {
-       const yU = UU.RP,
-         qU = UU.bT.RVU(),
-         RU = qU ? eU.KqU(qU.eye[0], qU.eye[1], qU.eye[2]) : UU.bT.camera.globalPosition;
- ... (5 more removed lines; see GitHub link above)
+       let {
+         showcase: uU,
+         compact: FU = !1,
+         showsEmptySlots: tU = !1
+       } = UU;
+       const gU = LU(uU);
+       return (0, oU.jsx)("div", {
+         className: aU()("AchievementShowcaseBanner", {
+           Compact: FU
+         }),
+         children: Array.from({
+           length: tU ? nU.e : gU.length
+         }, ((UU, uU) => {
+           const tU = uU < gU.length ? gU[uU] : null,
+             nU = null === tU ? null : pU.h.getDefinition(tU);
+           return (0, oU.jsxs)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4193-L4260` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L109-L112) · [Before (L4193-L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4193-L4260)

```diff
-   41974: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => hU
-     });
-     var qU = yU(224),
-       RU = yU(422),
-       DU = yU.n(RU),
-       VU = yU(39235),
-       kU = yU(39243),
-       MU = yU(2794);
-     const ZU = qU.f.lw * qU.f.playerEyeToHeightRatio,
-       nU = 250,
-       TU = 1.1,
-       hU = new class {
-         constructor() {
-           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
- ... (52 more removed lines; see GitHub link above)
+   54477: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       PlayerProfileAchievements: () => PU,
+       default: () => GU
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4262-L4274` → after: `L114-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L114-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L114-L125) · [Before (L4262-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4262-L4274)

```diff
-     var qU = yU(10710),
-       RU = yU(7961),
-       DU = yU(38979);
-     const VU = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       kU = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
-         socket: "socket_closed"
-       };
+     FU(39516);
+     var tU = FU(55),
+       aU = FU(39610),
+       gU = FU(1424),
+       pU = FU(44793),
+       nU = FU(44809),
+       NU = FU(44801),
+       dU = FU(1667),
+       AU = FU(44732),
+       oU = FU(44735),
+       WU = FU(39595),
+       KU = FU(1548);
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4276-L4289` → after: `L127-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L127-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L127-L140) · [Before (L4276-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4276-L4289)

```diff
-     function MU(UU, oU) {
-       if (UU instanceof RU.f) return {
-         at: VU[oU],
-         code: 0
-       };
-       const yU = (0, qU.e)(UU),
-         MU = "number" === typeof yU ? yU : 0;
-       return null !== (0, DU.g)(MU).name ? {
-         at: "refused",
-         code: MU
-       } : {
-         at: kU[oU],
-         code: MU
-       }
+     function xU(UU) {
+       let {
+         player: uU,
+         own: FU
+       } = UU;
+       const tU = (0, WU.h)({
+         ...(0, WU.e)(uU),
+         achAll: !0
+       });
+       return (0, KU.jsx)(LU, {
+         name: uU.name,
+         state: tU,
+         own: FU
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4304` → after: `L144-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L144-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L144-L180) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4304)

```diff
-       return VU(UU) === qU.d.gameOrPluginOnPlayerAuthRejected.code
+       let {
+         name: uU,
+         state: FU,
+         own: tU = null
+       } = UU;
+       const {
+         t: aU
+       } = (0, gU.C)(), nU = (0, AU.d)(), dU = "loaded" === FU.status ? FU.response : null, WU = (0, NU.e)(dU, tU), {
+         snapshot: xU
+       } = WU, LU = {
+         claims: WU.claims,
+         saveShowcase: WU.saveShowcase,
+         rarities: nU,
+         friends: null
+       };
+       return (0, KU.jsxs)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4308` → after: `L190-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L190-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L190-L226) · [Before (L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4308)

```diff
-       return "object" === typeof UU && null !== UU ? UU.code : void 0
+       let {
+         claim: uU,
+         onClaim: FU
+       } = UU;
+       const {
+         t: tU,
+         selectedLanguage: aU
+       } = (0, gU.C)(), pU = aU.code, nU = (0, iU.f)(uU.keys.join()), NU = uU.keys.length, dU = NU > 0, AU = (0, qU.E)(tU, pU, uU.xp);
+       let oU = null;
+       if (uU.inGames > 0) {
+         const UU = {
+           count: uU.inGames.toLocaleString(pU)
+         };
+         oU = null === uU.inGameScope ? tU(dU ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", UU) : tU(dU ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...UU,
+           game: (0, qU.l)(tU, uU.inGameScope)
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4312-L4313` → after: `L230-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L230-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L230-L250) · [Before (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4312-L4313)

```diff
-       var oU;
-       return null !== (oU = Object.keys(RU.e).find((oU => RU.e[oU] === UU))) && void 0 !== oU ? oU : null
+       let {
+         player: uU,
+         isOwnProfile: FU
+       } = UU;
+       const tU = (0, WU.h)((0, WU.e)(uU));
+       return (0, KU.jsx)(PU, {
+         state: tU,
+         isOwnProfile: FU,
+         onClaim: nU.e,
+         onSeeAll: () => {
+           ! function(UU, uU) {
+             dU.NotificationProvider.showCustomPopup({
+               body: (0, KU.jsx)(xU, {
+                 player: UU,
+                 own: uU
+               }),
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4317-L4323` → after: `L254-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L254-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L254-L286) · [Before (L4317-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4317-L4323)

```diff
-       return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const ZU = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       var uU;
+       let {
+         state: FU,
+         isOwnProfile: tU,
+         onClaim: aU,
+         onSeeAll: pU
+       } = UU;
+       const {
+         t: nU
+       } = (0, gU.C)(), NU = "loaded" === FU.status ? FU.response.achView : void 0;
+       if (null === NU || NU && !(0, CU.p)(NU, tU)) return null;
+       const dU = "loaded" === FU.status && tU ? FU.response.achOwnClaimable : null;
+       return (0, KU.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, KU.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4340-L4341` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L292-L296) · [Before (L4340-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4340-L4341)

```diff
-         cR: oU,
-         iR: yU
+         view: FU,
+         isOwnProfile: nU,
+         claim: NU,
+         onClaim: dU,
+         onSeeAll: AU
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4343-L4346` → after: `L298-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L298-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L298-L359) · [Before (L4343-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4343-L4346)

```diff
-       const nU = null !== oU && void 0 !== oU ? oU : (0, kU.d)().gameNameWithVariation;
-       (0, qU.A)(nU) && ((0, ZU.m)(), (0, VU.cb)((() => {
-         console.log("Received matchmaking order from game server to game", oU), (0, DU.m)("inGameReplay"), (0, MU.navigatePreserveSearch)((0, RU.d)(nU, null !== yU && void 0 !== yU ? yU : void 0))
-       }), "video_start"))
+       const {
+         t: oU,
+         selectedLanguage: WU
+       } = (0, gU.C)(), [xU, LU] = (0, tU.useState)(!1), vU = (0, bU.f)(FU.achShowcase), iU = (0, CU.k)(FU), GU = (0, CU.g)(iU.length), PU = (0, CU.d)(FU);
+       return (0, KU.jsxs)("div", {
+         className: "PlayerProfileAchievementsBody",
+         children: [aU.b && (0, KU.jsx)(pU.e, {
+           level: (0, aU.e)(null !== (uU = FU.achXp) && void 0 !== uU ? uU : 0),
+           totalXp: nU ? FU.achXp : void 0
+         }), NU && (0, KU.jsx)(sU, {
+           claim: NU,
+           onClaim: dU
+         }), (vU.length > 0 || nU) && (0, KU.jsxs)("div", {
+           className: "PlayerProfileAchievementsPennant",
+           children: [(0, KU.jsx)(bU.b, {
+             showcase: vU,
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4349` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L362) · [Before (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4349)

```diff
-   42010: (UU, oU, yU) => {
+   39601: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4354` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L368-L369) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4354)

```diff
-       m: () => TU
+       m: () => pU,
+       p: () => nU
```

#### 21. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4356-L4367` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L371-L373) · [Before (L4356-L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4356-L4367)

```diff
-     var qU = yU(2335),
-       RU = yU(28),
-       DU = yU(1687),
-       VU = yU(1517);
-     const kU = new Map;
- 
-     function MU(UU, oU) {
-       RU.m.MT("newUiRequest", {
-         id: UU,
-         clientParameters: oU
-       }, !0)
-     }
+     var tU = FU(39564),
+       aU = FU(39540),
+       gU = FU(39566);
```

#### 22. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4370-L4378` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L376) · [Before (L4370-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4370-L4378)

```diff
-       RU.m.MT("removeUiRequest", UU, !0);
-       const oU = kU.get(UU);
-       oU && (oU.tearDownNotification(), kU.delete(UU))
-     }
- 
-     function nU() {
-       RU.m.MT("clearUiRequests");
-       for (const UU of kU.values()) UU.tearDownNotification();
-       kU.clear()
+       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
```

#### 23. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4381-L4397` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L379-L381) · [Before (L4381-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4381-L4397)

```diff
-     function TU(UU, oU, yU, RU) {
-       const MU = "string" === typeof oU ? {
-           translationKey: oU
-         } : oU,
-         ZU = DU.NotificationProvider.showPromptPopup({
-           title: MU.translationKey,
-           textOpts: {
-             title: (0, VU.i)(MU.params, qU.gameBridge.latest("hiddenPlayerNames"))
-           },
-           confirmText: "general:yes",
-           cancelText: "general:no",
-           destructive: yU,
-           unlockPointerKey: "uiRequestPopup"
-         });
-       kU.set(UU, ZU), ZU.getResult().then((oU => {
-         kU.delete(UU), "notificationTornDown" !== oU && RU(oU)
- ... (1 more removed lines; see GitHub link above)
+     function nU(UU, uU) {
+       var FU;
+       return uU || (null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0) > 0 || pU(UU)
```

#### 24. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4410` → after: `L385-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L385-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L385-L394) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4410)

```diff
-       const oU = UU.endsWith(qU.k);
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.h;
+       const FU = [],
+         pU = [];
+       let nU = 0;
+       for (const tU of UU) {
+         const UU = uU.getDefinition(tU);
+         UU && (uU.isClaimableIn(tU, []) ? (FU.push(tU), nU += (0, aU.U)(UU)) : pU.push((0, gU.i)(tU).scope))
+       }
+       if (0 === FU.length && 0 === pU.length) return null;
+       const NU = new Set(pU);
```

#### 25. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4412-L4413` → after: `L396-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L396-L399) · [Before (L4412-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4412-L4413)

```diff
-         text: (oU ? UU.slice(0, -qU.k.length) : UU) || null,
-         dropsCache: oU
+         keys: FU,
+         xp: nU,
+         inGames: pU.length,
+         inGameScope: 1 === NU.size ? [...NU][0] : null
```

#### 26. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4418-L4420` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L403-L404) · [Before (L4418-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4418-L4420)

```diff
-     function VU(UU, oU) {
-       const yU = MU(UU);
-       return null !== yU.name && "" === qU.d[yU.name].text && null !== oU ? oU : yU.reason
+     function dU(UU) {
+       return UU.achSets.filter((UU => UU.achScope !== aU.ab && UU.achUnlocked > 0)).sort(((UU, uU) => uU.achUnlocked - UU.achUnlocked || uU.achUnlocked / uU.achTotal - UU.achUnlocked / UU.achTotal))
```

#### 27. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4422` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L406) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4422)

```diff
-     const kU = "You were removed from the game.";
+     const AU = 4;
```

#### 28. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4425-L4447` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L409-L413) · [Before (L4425-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4425-L4447)

```diff
-       var oU;
-       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const RU = null !== (oU = Object.keys(qU.d).find((oU => qU.d[oU].code === UU))) && void 0 !== oU ? oU : null;
-       if (null === RU) return {
-         code: UU,
-         name: RU,
-         reason: null !== yU && void 0 !== yU ? yU : `${DU}\nCode: ${UU}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: VU,
-         canReconnect: MU = !1
-       } = qU.d[RU], ZU = UU === qU.d.outdatedVersion.code || UU === qU.d.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       return UU > AU + 1 ? AU : UU
+     }
+ 
+     function WU(UU) {
+       return UU.achRecent.filter((uU => null === uU.achKey || !UU.achShowcase.includes(uU.achKey)))
```

#### 29. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4450` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L416) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4450)

```diff
-   42001: (UU, oU, yU) => {
+   10877: (UU, uU, FU) => {
```

#### 30. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4452` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L418-L419) · [Before (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4452)

```diff
-       e: () => qU
+       d: () => nU,
+       g: () => NU
```

#### 31. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4454-L4497` → after: `L421-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L421-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L421-L468) · [Before (L4454-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4454-L4497)

```diff
-     class qU {
-       constructor() {
-         this.members = new Map
-       }
-       apply(UU) {
-         const oU = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const qU of UU.UU) {
-           let UU = this.members.get(qU.oU);
-           if (UU || (UU = {
-               name: null,
-               settings: {}
-             }, this.members.set(qU.oU, UU), oU.added.push(qU.oU)), null !== qU.yU && (UU.name = qU.yU), null !== qU.qU || qU.RU.length > 0) {
- ... (28 more removed lines; see GitHub link above)
+     var tU = FU(22),
+       aU = FU(1646),
+       gU = FU(101);
+     const pU = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4499-L4501` → after: `L470-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L470-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L470-L477) · [Before (L4499-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4499-L4501)

```diff
-       getSettings(UU) {
-         var oU;
-         return null === (oU = this.members.get(UU)) || void 0 === oU ? void 0 : oU.settings
+     };
+ 
+     function nU() {
+       return (0, gU.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const NU = new class {
+       constructor(UU) {
+         this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 33. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4503` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L479) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4503)

```diff
-       getSetting(UU, oU) {
+       play(UU, uU) {
```

#### 34. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4505-L4510` → after: `L481-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L481-L494) · [Before (L4505-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4505-L4510)

```diff
-         return null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.settings[oU]
-       }
-       clear() {
-         this.members.clear()
-       }
-     }
+         if (!this.deps.enabled()) return;
+         const tU = pU[UU],
+           aU = null !== uU && void 0 !== uU ? uU : tU.pattern;
+         if (null === aU) return void console.warn("No vibration pattern for", UU);
+         const gU = this.deps.now();
+         gU - this.lastAnyAt < 40 && tU.priority < this.playingPriority || gU - (null !== (FU = this.lastAt.get(UU)) && void 0 !== FU ? FU : -1 / 0) < tU.minGapMs || gU < this.playingUntil && tU.priority < this.playingPriority || (this.lastAt.set(UU, gU), this.lastAnyAt = gU, this … [truncated]
+       }
+     }({
+       vibrate: UU => {
+         navigator.vibrate([...UU])
+       },
+       now: () => performance.now(),
+       enabled: () => nU() && tU.d.get("isTouchScreen") && tU.d.get("clientEscMenuOptions").vibration && !(0, aU.g)()
+     })
```

#### 35. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4512` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L496) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4512)

```diff
-   42029: (UU, oU, yU) => {
+   36838: (UU, uU, FU) => {
```

#### 36. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4514-L4515` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L498) · [Before (L4514-L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4514-L4515)

```diff
-       c: () => qU,
-       g: () => RU
+       c: () => tU
```

#### 37. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4517-L4525` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/187.js#L500) · [Before (L4517-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/187.js#L4517-L4525)

```diff
-     const qU = ["description", "label"];
- 
-     function RU(UU) {
-       const oU = UU.type;
-       return {
-         type: oU,
-         params: UU[oU]
-       }
-     }
+     const tU = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   36557: (UU, oU, yU) => {
+   42438: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L7-L9)

```diff
-       f: () => zU,
-       h: () => tU,
-       i: () => vU
+       e: () => pU
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L11-L61` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L9-L10) · [Before (L11-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L11-L61)

```diff
-     var qU = yU(68),
-       RU = yU(390),
-       DU = yU(3761),
-       VU = yU(1799),
-       kU = yU(1721),
-       MU = yU(1440),
-       ZU = yU(21),
-       nU = yU(2385),
-       TU = yU(5533),
-       hU = yU(36565),
-       PU = yU(36594);
-     const pU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function mU(UU, oU) {
-       const yU = 0 === UU.kills ? null : oU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : pU[Math.min(UU.kills, pU.length - 1)]);
-       if (0 === UU.beds) return null !== yU && void 0 !== yU ? yU : "";
- ... (35 more removed lines; see GitHub link above)
+     var tU = FU(25);
+     let aU = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L63-L103` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L12-L13) · [Before (L63-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L63-L103)

```diff
-         function VU() {
-           var UU;
-           const oU = function() {
-               const UU = DU(aU),
-                 oU = [...UU, ...DU(OU)];
-               for (const yU of oU) RU.includes(yU) || qU.observe(yU);
-               for (const yU of RU) oU.includes(yU) || qU.unobserve(yU);
-               return RU = oU, UU
-             }(),
-             VU = yU.offsetParent;
-           if (yU.style.removeProperty(sU), yU.removeAttribute(JU), null === VU) return;
-           const kU = yU.getBoundingClientRect(),
-             MU = VU.getBoundingClientRect(),
-             ZU = function(UU, oU, yU) {
-               const qU = oU.filter((oU => oU.height > 0 && oU.left < UU.right && oU.right > UU.left));
-               let RU = UU.top,
- ... (25 more removed lines; see GitHub link above)
+     function gU() {
+       return aU
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L111-L112` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L17) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L111-L112)

```diff
-       QU = UU;
-       for (const oU of AU) oU()
+       aU !== UU && (aU = UU, tU.h.ao("replayViewer|videoExportChanged"))
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L114-L134` → after: `L19-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L19-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L19-L55) · [Before (L114-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L114-L134)

```diff
- 
-     function bU() {
-       const UU = vU(),
-         oU = function() {
-           const [UU, oU] = (0, qU.useState)(QU);
-           return (0, qU.useEffect)((() => {
-             const UU = () => {
-               oU(QU)
-             };
-             return AU.add(UU), UU(), () => {
-               AU.delete(UU)
-             }
-           }), []), UU
-         }(),
-         yU = (0, CU.h)(),
-         RU = (0, TU.l)(),
- ... (5 more removed lines; see GitHub link above)
+   },
+   39620: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       d: () => nU,
+       e: () => dU,
+       g: () => NU,
+       k: () => CU
+     });
+     var tU = FU(726),
+       aU = FU(2170),
+       gU = FU(6434);
+     class pU {
+       constructor(UU, uU) {
+         this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L137-L176` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L92-L93) · [Before (L137-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L137-L176)

```diff
-     function xU() {
-       const {
-         isTouchScreen: UU,
-         openEverythingMenuName: oU
-       } = (0, ZU.q)(["isTouchScreen", "openEverythingMenuName"]);
-       return !UU && null !== oU && oU !== RU.p.SHOP
-     }
-     const NU = (0, qU.memo)((function() {
-       const UU = bU(),
-         oU = xU(),
-         yU = null !== UU && !oU,
-         RU = (0, qU.useRef)(null);
-       return GU(RU, yU), yU ? (0, YU.jsx)("div", {
-         ref: RU,
-         className: "MatchReplayCardStandalone",
-         children: (0, YU.jsx)(tU, {
- ... (24 more removed lines; see GitHub link above)
+     function bU(UU) {
+       return "js" === UU ? AU.jsClient : AU.wasmClient
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L178-L181` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L95-L98) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L178-L181)

```diff
- 
-     function vU() {
-       const UU = (0, DU.g)("matchReplay");
-       return null !== UU && (0, hU.b)(UU.key) ? null : UU
+     class qU {
+       constructor() {
+         this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L183-L214` → after: `L100-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L100-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L100-L176) · [Before (L183-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L183-L214)

```diff
- 
-     function tU(UU) {
-       let {
-         offer: oU,
-         close: yU,
-         escHint: qU = !1
-       } = UU;
-       const {
-         t: RU
-       } = (0, MU.J)(), DU = (0, wU.l)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: nU
-       } = (0, ZU.q)(["isTouchScreen"]);
-       return (0, YU.jsxs)("div", {
-         className: "MatchReplayCard",
-         children: [null !== oU.play && (0, YU.jsxs)("div", {
-           className: "MatchReplayCardText",
- ... (16 more removed lines; see GitHub link above)
+     const CU = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(UU, uU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
+       }
+       lockGained() {
+         this.allocate(), this.change(AU.lockGained)
+       }
+       allocate() {
+         null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
+       }
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L216-L228` → after: `L178-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L178-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L178-L196) · [Before (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L216-L228)

```diff
-           touchPressOn: "pointerup",
-           children: [qU && DU && !nU && (0, YU.jsx)("div", {
-             className: "KeyboardButtonRepresentation MatchReplayCardKey",
-             children: "Esc"
-           }), (0, YU.jsx)(kU.c, {
-             name: "play"
-           }), " ", null !== oU.play ? RU("postMatch:watch") : RU("postMatch:watchMatch")]
-         }), void 0 !== yU && (0, YU.jsx)(VU.i, {
-           className: "MatchReplayCardClose",
-           onClick: yU,
-           touchPressOn: "pointerup"
-         })]
-       })
+           ib: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+           ...uU,
+           outcomes: NU,
+           frameKinds: dU,
+           changes: AU,
+           lookSteps: pU(null === gU || void 0 === gU ? void 0 : gU.steps, WU),
+           mouseMoves: pU(null === gU || void 0 === gU ? void 0 : gU.events, KU, 1),
+           frames: pU(null === gU || void 0 === gU ? void 0 : gU.frames, xU),
+           cameraSets: pU(null === gU || void 0 === gU ? void 0 : gU.cameraSets, LU),
+           pageChanges: pU(null === gU || void 0 === gU ? void 0 : gU.changes, eU)
+         }
+       }
+       save(UU) {
+         const uU = JSON.stringify(this.toJson(performance.now(), UU));
+         (0, aU.e)(new Blob([uU], {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L231-L237` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L199-L205) · [Before (L231-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L231-L237)

```diff
-   36603: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => pU,
-       e: () => mU,
-       h: () => MU,
-       k: () => nU,
-       m: () => PU
+   39618: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       LOOK_DEBUG_HEADER: () => AU,
+       endLookDebugTake: () => bU,
+       noteLookDroppedCopy: () => qU,
+       saveLookCapture: () => CU,
+       startLookDebug: () => eU
```

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L239-L243` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L207-L213) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L239-L243)

```diff
-     var qU = yU(68),
-       RU = yU(1567),
-       DU = yU(21);
-     let VU = !1;
-     const kU = new RU.c;
+     var tU = FU(6434),
+       aU = FU(4437),
+       gU = FU(2358);
+     const pU = new Map(Object.entries(tU.p).map((UU => {
+       let [uU, FU] = UU;
+       return [FU, uU]
+     })));
```

#### 13. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L245-L247` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L215-L216) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L245-L247)

```diff
-     function MU() {
-       const [UU, oU] = (0, qU.useState)(VU);
-       return (0, qU.useEffect)((() => (oU(VU), kU.add(oU))), []), UU
+     function nU(UU) {
+       return (0, gU.E)(UU).toFixed(1)
```

#### 14. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L251-L264` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L219-L220) · [Before (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L251-L264)

```diff
-     function nU(UU) {
-       return function(UU) {
-         const [oU, yU] = (0, qU.useState)((() => performance.now() >= UU));
-         return (0, qU.useEffect)((() => {
-           const oU = UU - performance.now();
-           if (oU <= 0) return void yU(!0);
-           const qU = window.setTimeout((() => {
-             yU(!0)
-           }), oU);
-           return () => {
-             window.clearTimeout(qU)
-           }
-         }), [UU]), oU
-       }(UU + ZU)
+     function NU(UU, uU) {
+       return `camera set by ${pU.get(UU[uU+1])}: heading ${`${nU(UU[uU+2])} -> ${nU(UU[uU+4])}`} deg, pitch ${`${nU(UU[uU+3])} -> ${nU(UU[uU+5])}`} deg, at ${UU[uU].toFixed(1)} ms`
```

#### 15. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L266-L267` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L222-L223) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L266-L267)

```diff
-     let TU = 0,
-       hU = 0;
+     var dU = FU(39620);
+     const AU = 2;
```

#### 16. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L270-L274` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L226) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L270-L274)

```diff
-       (0, qU.useEffect)((() => {
-         if (UU) return CU(TU + 1, hU), () => {
-           CU(TU - 1, hU)
-         }
-       }), [UU])
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L278-L284` → after: `L230-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L230-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L230-L356) · [Before (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L278-L284)

```diff
-       (0, qU.useEffect)((() => {
-         if (UU) return DU.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           DU.e.set({
-             isChatFoldedByPostMatch: !1
-           })
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
+     }
+     class KU {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Iw = 0, this.pastLimit = 0, this.lockSkips = 0, this.fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Iw > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+ ... (111 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L286` → after: `L358-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L358-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L358-L370) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L286)

```diff
-       }), [UU])
+       }
+       droppedCopy() {
+         this.counted(dU.c.droppedCopies, 1)
+       }
+       counted(UU, uU) {
+         if (0 === uU) return;
+         if (dU.k.change(UU, uU), !this.topicOn) return;
+         const FU = this.tally;
+         UU === dU.c.droppedCopies ? FU.dropped += uU : UU === dU.c.stepsLost ? FU.lost += uU : FU.cameraSetsLost += uU
+       }
+       endTake() {
+         this.takeRecords(), this.takes = null
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L290-L294` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L375-L376) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L290-L294)

```diff
-       (0, qU.useEffect)((() => {
-         if (UU) return CU(TU, hU + 1), () => {
-           CU(TU, hU - 1)
-         }
-       }), [UU])
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return LU ??= new xU, LU.start(UU, uU), LU.record
```

#### 20. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L297-L319` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L379-L381) · [Before (L297-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L297-L319)

```diff
-     function CU(UU, oU) {
-       TU = UU, hU = oU, DU.e.set({
-         isUiHiddenByPostMatch: UU > 0
-       });
-       const yU = UU + oU > 0;
-       yU !== VU && (VU = yU, kU.forEach((UU => {
-         UU(yU)
-       })))
-     }
-   },
-   36587: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU
-     });
-     var qU = yU(2335),
-       RU = yU(1687);
- ... (7 more removed lines; see GitHub link above)
+     function bU() {
+       var UU;
+       null === (UU = LU) || void 0 === UU || UU.endTake()
```

#### 21. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L332` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L384) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L332)

```diff
-     function VU(UU, oU, yU) {
+     function qU() {
```

#### 22. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L334-L338` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L386) · [Before (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L334-L338)

```diff
-       console.error(oU), qU.NotificationProvider.showAlertPopup({
-         title: UU,
-         subtitle: null !== (DU = (0, RU.l)(oU)) && void 0 !== DU ? DU : yU,
-         confirmText: "OK"
-       })
+       null === (UU = LU) || void 0 === UU || UU.droppedCopy()
```

#### 23. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L340-L342` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L388-L398) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L340-L342)

```diff
- 
-     function kU(UU) {
-       VU(DU, UU, RU.d.cantOpen.text)
+     async function CU(UU) {
+       var uU;
+       null === (uU = LU) || void 0 === uU || uU.takeRecords();
+       const {
+         clientHintsRead: tU,
+         debugDeviceLines: aU
+       } = await FU.e(38).then((() => FU(36495)));
+       await tU, dU.k.save({
+         ...UU,
+         device: aU()
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L345` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L401) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L345)

```diff
-   36573: (UU, oU, yU) => {
+   42409: (UU, uU, FU) => {
```

#### 25. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L347-L349` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L403) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L347-L349)

```diff
-       c: () => hU,
-       e: () => TU,
-       g: () => PU
+       e: () => nU
```

#### 26. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L351-L355` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L405-L408) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L351-L355)

```diff
-     var qU = yU(68),
-       RU = yU(2335),
-       DU = yU(36580),
-       VU = yU(411);
-     const kU = "Someone";
+     var tU = FU(25),
+       aU = FU(1565),
+       gU = FU(2922);
+     const pU = "Reconnecting";
```

#### 27. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L357-L358` → after: `L410-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L410-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L410-L426) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L357-L358)

```diff
-       constructor(UU, oU) {
-         this.found = UU, this.scope = oU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === oU ? UU.me : null
+       constructor(UU) {
+         this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
+           "visible" === document.visibilityState && this.controller.retryNow()
+         }, this.onPageHide = UU => {
+           UU.persisted || this.leave()
+         }, this.controller = new gU.k((uU => UU.reconnect(uU)), {
+           isSessionLive: () => !this.ended && UU.isLive(),
+           onPhaseChanged: UU => {
+             this.onPhaseChanged(UU)
+           },
+           onReconnected: uU => {
+             UU.onReconnected(uU)
+           },
+           onGaveUp: uU => {
+             !this.ended && UU.isLive() && UU.onGaveUp(this.sessionBased, uU)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L360-L378` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L428-L429) · [Before (L360-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L360-L378)

```diff
-       shows(UU) {
-         const {
-           me: oU,
-           myTeam: yU
-         } = this, qU = "me" === this.scope;
-         switch (UU.kind) {
-           case "kill":
-             return !qU || UU.killer === oU || UU.victim === oU;
-           case "death":
-             return !qU || UU.victim === oU;
-           case "bed":
-             return !qU || UU.breaker === oU || UU.team === yU;
-           case "feed":
-             return !qU || UU.actor === oU || UU.targetId === oU;
-           case "armour":
-             return !qU && !this.found.ownRecording || UU.player === oU;
- ... (3 more removed lines; see GitHub link above)
+       onInitialInfo(UU, uU) {
+         this.graceMs = UU, this.sessionBased = uU
```

#### 29. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L380-L442` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L431-L432) · [Before (L380-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L380-L442)

```diff
-       marker(UU) {
-         const {
-           subject: oU
-         } = this, yU = null === oU ? void 0 : this.myTeam;
-         switch (UU.kind) {
-           case "kill": {
-             const yU = UU.streak > 0 ? ` \xb7 ${UU.streak} kill streak` : "",
-               qU = `${UU.finalKill?"Final kill: ":""}${this.name(UU.killer)} eliminated ${this.name(UU.victim,"you")}${yU}`;
-             if (UU.victim === oU) return {
-               NT: UU.NT,
-               icon: "skull",
-               tone: "bad",
-               label: qU
-             };
-             const RU = UU.finalKill ? "star" : UU.streak > 0 ? "fire" : "swords";
-             return {
- ... (47 more removed lines; see GitHub link above)
+       canHoldSeat() {
+         return this.graceMs > 0 && !this.ended
```

#### 30. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L444-L446` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L434-L435) · [Before (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L444-L446)

```diff
-       name(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
-         return UU === this.me && this.found.ownRecording ? oU : this.found.names.get(UU) || kU
+       isResuming() {
+         return "connected" !== this.controller.phase
```

#### 31. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L448-L452` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L437-L438) · [Before (L448-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L448-L452)

```diff
-     }
-     var ZU = yU(1567);
-     const nU = new class {
-       constructor(UU, oU, yU) {
-         this.scan = UU, this.replayId = oU, this.playbackMark = yU, this.listeners = new ZU.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+       onConnectionLost(UU) {
+         this.ended || this.controller.onConnectionLost(UU, this.graceMs)
```

#### 32. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L454-L491` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L440-L441) · [Before (L454-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L454-L491)

```diff
-       async open(UU, oU) {
-         var yU, qU;
-         const RU = ++this.opens;
-         this.opening.add(RU), this.crop = null;
-         const DU = this.startScan(UU, RU);
-         try {
-           await oU()
-         } catch (ZU) {
-           var VU;
-           throw this.opening.delete(RU), null === (VU = this.scanning.get(RU)) || void 0 === VU || VU.abort(), this.showSettled(), ZU
-         }
-         this.opening.delete(RU);
-         const kU = this.replayId(),
-           MU = this.playbackMark();
-         null !== kU && RU > (null !== (yU = null === (qU = this.settled) || void 0 === qU ? void 0 : qU.open) && void 0 !== yU ? yU : this.shownOpen) && (this.settled = {
-           open: RU,
- ... (22 more removed lines; see GitHub link above)
+       onResuming() {
+         this.ended || this.controller.onResuming()
```

#### 33. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L493-L494` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L443-L444) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L493-L494)

```diff
-       momentsFor(UU) {
-         return null !== this.shown && this.shown.replayId === UU ? this.shown.moments : null
+       onResumed() {
+         this.controller.stop()
```

#### 34. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L496-L497` → after: `L446-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L446-L449) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L496-L497)

```diff
-       scopeFor(UU) {
-         return null !== this.shown && this.shown.replayId === UU ? this.shown.scan.scope : null
+       leave() {
+         const UU = this.isResuming() && !this.controller.awaitingResumeOnRoom,
+           uU = this.controller.heldToken;
+         this.end(), UU && "" !== uU && this.hooks.releaseSeat(uU)
```

#### 35. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L499-L500` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L451-L452) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L499-L500)

```diff
-       openedMarkFor(UU) {
-         return null !== this.shown && this.shown.replayId === UU ? this.shown.openedMark : null
+       end() {
+         this.ended = !0, this.controller.stop()
```

#### 36. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L502-L504` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L454-L460) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L502-L504)

```diff
-       chooseScope(UU, oU) {
-         var yU;
-         (null === (yU = this.shown) || void 0 === yU ? void 0 : yU.replayId) === UU && (this.shown.scan.scope = oU, this.changed())
+       onPhaseChanged(UU) {
+         const uU = (0, gU.v)(UU);
+         uU !== this.stopped && (this.stopped = uU, this.hooks.freeze(uU));
+         const FU = "frozen" === UU || "resuming" === UU && this.frozen;
+         FU && !this.frozen ? (0, aU.y)(pU, {
+           overridesPause: !0
+         }) : !FU && this.frozen && (0, aU.w)(pU), this.frozen = FU, this.setListening("connected" !== UU), tU.h.ao(gU.t, FU ? "frozen" : UU)
```

#### 37. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L506-L507` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L462-L463) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L506-L507)

```diff
-       subscribe(UU) {
-         return this.listeners.add(UU)
+       setListening(UU) {
+         UU !== this.listening && (this.listening = UU, UU ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L509-L515` → after: `L465-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L465-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L465-L475) · [Before (L509-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L509-L515)

```diff
-       startScan(UU, oU) {
-         const yU = {
-             found: null,
-             scope: null
-           },
-           qU = new AbortController;
-         return this.scanning.set(oU, qU), this.scan(UU, qU.signal).then((UU => {
+     }
+   },
+   42413: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(41010);
+     class aU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.onSilent = UU, this.now = uU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
```

#### 39. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L517-L531` → after: `L477-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L477-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L477-L485) · [Before (L517-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L517-L531)

```diff
-           yU.found = UU, (null === (oU = this.shown) || void 0 === oU ? void 0 : oU.scan) === yU && this.show(this.shown.replayId, yU, this.shown.crops, this.shown.openedMark)
-         }), (UU => {
-           console.error(UU)
-         })).finally((() => {
-           this.scanning.delete(oU)
-         })), yU
-       }
-       showSettled() {
-         const {
-           settled: UU
-         } = this;
-         if (null !== UU && ![...this.opening].some((oU => oU > UU.open)) && (this.settled = null, this.replayId() === UU.replayId)) {
-           for (const [oU, yU] of this.scanning) oU < UU.open && yU.abort();
-           this.shownOpen = UU.open, this.show(UU.replayId, UU.scan, [], UU.openedMark)
-         }
+           const uU = this.now(),
+             FU = uU - this.lastCheckAt <= 2e3;
+           this.lastCheckAt = uU;
+           const aU = "visible" === document.visibilityState;
+           !aU || FU && this.wasVisible || (this.resumedAt = uU), this.wasVisible = aU, aU && null !== (UU = tU.c.serverSilenceExcused) && void 0 !== UU && UU.call(tU.c) ? this.lastHeardAt = uU : aU && uU - this.lastHeardAt > 12e3 && uU - this.resumedAt > 2e3 && this.onSilent()
+         }, this.lastHeardAt = uU(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
+       }
+       heard() {
+         this.lastHeardAt = this.now()
```

#### 40. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L533-L541` → after: `L487-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L487-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L487-L519) · [Before (L533-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L533-L541)

```diff
-       show(UU, oU, yU, qU) {
-         const RU = oU.found && yU.reduce(((UU, oU) => function(UU, oU, yU) {
-           const qU = UU.moments.filter((UU => UU.NT >= oU && UU.NT <= yU)).map((UU => ({
-             ...UU,
-             NT: UU.NT - oU
-           })));
-           return {
-             ...UU,
-             moments: qU
+       dispose() {
+         clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
+       }
+     }
+   },
+   42417: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => WU,
+       f: () => KU
+     });
+     var tU = FU(2123),
+       aU = FU(221),
+       gU = FU(2085),
+       pU = FU(2242),
+       nU = FU(1437),
+       NU = FU(147),
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L543-L582` → after: `L521-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L521-L531) · [Before (L543-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L543-L582)

```diff
-         }(UU, oU.start, oU.end)), oU.found);
-         this.shown = {
-           replayId: UU,
-           scan: oU,
-           crops: yU,
-           moments: RU,
-           openedMark: qU
-         }, this.changed()
-       }
-       changed() {
-         this.listeners.forEach((UU => {
-           UU()
-         }))
-       }
-     }((async function(UU, oU) {
-       var qU;
- ... (24 more removed lines; see GitHub link above)
+         }(UU)) return !0;
+       try {
+         const {
+           token: uU
+         } = await (0, pU.c)();
+         return await AU(UU, {
+           appCheckToken: uU
+         }), !0
+       } catch (uU) {
+         return uU instanceof tU.e && "failed" === uU.code ? (console.warn("The app couldn't get an App Check token:", uU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", uU), !1
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L584-L586` → after: `L533-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L533-L538) · [Before (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L584-L586)

```diff
- 
-     function hU(UU, oU, yU) {
-       nU.noteCrop(UU, oU, yU)
+     async function WU(UU, uU) {
+       return function(UU) {
+         return "object" === typeof UU && null !== UU && UU.code === aU.d.VpnIp.code
+       }(uU) && function(UU) {
+         return gU.appBridge.supports("appCheck") && UU.isLoggedIn() && !UU.hasTriedAppAttestation()
+       }(UU) && await oU(UU)
```

#### 43. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L588-L616` → after: `L540-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L540-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L540-L546) · [Before (L588-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L588-L616)

```diff
- 
-     function PU(UU) {
-       const [, oU] = (0, qU.useReducer)((UU => UU + 1), 0);
-       (0, qU.useEffect)((() => (oU(), nU.subscribe(oU))), []), (0, qU.useEffect)((() => {
-         nU.noteReplayId(UU)
-       }), [UU]);
-       const yU = nU.momentsFor(UU),
-         RU = nU.openedMarkFor(UU),
-         DU = nU.scopeFor(UU),
-         VU = null === yU || null === yU.me ? "all" : null !== DU && void 0 !== DU ? DU : yU.ownRecording ? "me" : "all",
-         ZU = (0, qU.useMemo)((() => null === yU ? [] : function(UU, oU) {
-           const yU = new MU(UU, null === UU.me ? "all" : oU);
-           return UU.moments.filter((UU => yU.shows(UU))).map((UU => yU.marker(UU)))
-         }(yU, VU)), [yU, VU]),
-         TU = (0, qU.useCallback)((oU => {
-           null !== UU && nU.chooseScope(UU, oU)
- ... (13 more removed lines; see GitHub link above)
+     async function KU(UU, uU) {
+       try {
+         return await uU()
+       } catch (FU) {
+         if (!await WU(UU, FU)) throw FU
+       }
+       return uU()
```

#### 44. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L619` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L549) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L619)

```diff
-   36565: (UU, oU, yU) => {
+   42415: (UU, uU, FU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L625-L635` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L554-L559) · [Before (L625-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L625-L635)

```diff
-     var qU = yU(2335),
-       RU = yU(2367),
-       DU = yU(10718),
-       VU = yU(10724),
-       kU = yU(5533),
-       MU = yU(36573),
-       ZU = yU(36587),
-       nU = yU(36592),
-       TU = yU(1980);
-     let hU = !1;
-     const PU = new Set;
+     var tU = FU(221),
+       aU = FU(2273),
+       gU = FU(1448),
+       pU = FU(10951);
+     const nU = [250, 500, 1e3, 2e3, 1250],
+       NU = 406;
```

#### 46. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L638-L641` → after: `L562-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L562-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L562-L567) · [Before (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L638-L641)

```diff
-       return PU.has(UU)
-     }
-     async function mU(UU) {
-       await FU(await (0, DU.d)(UU))
+       if ("object" !== typeof UU || null === UU) return !1;
+       const {
+         code: uU,
+         message: FU
+       } = UU, aU = tU.d.duplicateLobbyNameError;
+       return (uU === aU.code || uU === NU) && (FU === aU.text || FU === aU.text + tU.j)
```

#### 47. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L643-L645` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L569-L573) · [Before (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L643-L645)

```diff
-     async function CU(UU) {
-       if (!hU && wU(UU)) {
-         hU = !0;
+     async function AU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.e;
+       for (let aU = 0;; aU++) {
+         let pU;
+         (0, gU.r)(uU);
```

#### 48. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L647-L668` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L575-L577) · [Before (L647-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L647-L668)

```diff
-           if (!await (0, ZU.c)() || !wU(UU)) return;
-           const yU = await (0, DU.d)(UU).catch((oU => {
-             var yU;
-             oU instanceof Error && oU.message === VU.d.matchNotKept.text && (PU.add(UU), (null === (yU = RU.d.values.matchReplay) || void 0 === yU ? void 0 : yU.key) === UU && RU.d.apply({
-               matchReplay: null
-             }));
-             throw oU
-           }));
-           if (!wU(UU)) return;
-           (0, TU.d)();
-           const {
-             pathname: qU,
-             search: kU
-           } = window.location;
-           qU.startsWith("/play/") && (0, nU.g)(qU + kU);
-           try {
- ... (6 more removed lines; see GitHub link above)
+           return await UU()
+         } catch (tU) {
+           if (pU = nU[aU], void 0 === pU || !dU(tU)) throw tU
```

#### 49. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L674-L686` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L585-L587) · [Before (L674-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L674-L686)

```diff
-       var oU;
-       return (null === (oU = RU.d.values.matchReplay) || void 0 === oU ? void 0 : oU.key) === UU && KU() && !(0, kU.g)()
-     }
- 
-     function KU() {
-       const {
-         websocketUrl: UU,
-         replay: oU
-       } = qU.gameBridge.latest("connectedGame");
-       return null !== UU && !oU
-     }
-     async function FU(UU) {
-       (0, kU.j)(!0), await (0, MU.e)(UU.bytes, UU.source), qU.gameBridge.send("setReplayPlaying", !0)
+       if (dU(UU)) return !0;
+       const uU = (0, pU.g)(UU);
+       return "number" === typeof uU && oU.has(uU)
```

#### 50. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L689` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L590) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L689)

```diff
-   36417: (UU, oU, yU) => {
+   10942: (UU, uU, FU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L691` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L592-L593) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L691)

```diff
-       b: () => DU
+       e: () => dU,
+       i: () => NU
```

#### 52. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L693-L694` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L595) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L693-L694)

```diff
-     var qU = yU(5905),
-       RU = yU(5910);
+     var tU = FU(384);
```

#### 53. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L697-L705` → after: `L598-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L598-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L598-L611) · [Before (L697-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L697-L705)

```diff
-       let {
-         children: oU,
-         showing: yU,
-         globallyUniqueKey: DU,
-         alwaysMountChildren: VU = !1,
-         doGameplayStartStopOnShow: kU = !0,
-         keepsMovement: MU = !1
-       } = UU;
-       return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
+       if (!UU.startsWith("{")) return UU;
+       let uU;
+       try {
+         uU = JSON.parse(UU)
+       } catch {
+         return UU
+       }
+       return function(UU) {
+         if (null === (0, tU.Le)(UU)) return !1;
+         const {
+           params: uU
+         } = UU;
+         return void 0 === uU || "object" === typeof uU && null !== uU && Object.values(uU).every((UU => "string" === typeof UU))
+       }(uU) ? uU : UU
```

#### 54. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L707-L722` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L613-L614) · [Before (L707-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L707-L722)

```diff
-   },
-   36608: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => kU,
-       e: () => MU,
-       h: () => ZU,
-       l: () => nU,
-       n: () => pU
-     });
-     var qU = yU(68),
-       RU = yU(4929),
-       DU = yU(3884),
-       VU = yU(28);
-     const kU = 8,
-       MU = "InGameHeaderContainer",
-       ZU = "TopRightElements";
+     var gU = FU(1424),
+       pU = FU(1498);
```

#### 55. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L725-L743` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L617) · [Before (L725-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L725-L743)

```diff
-       const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
-       return (0, qU.useLayoutEffect)((() => {
-         if (!UU) return;
-         const oU = document.querySelector(`.${MU}`),
-           yU = document.querySelector(`.${ZU}`),
-           qU = () => {
-             const qU = UU.getBoundingClientRect(),
-               RU = oU ? oU.getBoundingClientRect().right : 0,
-               VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
-               MU = qU.left < RU + kU,
-               ZU = qU.right > VU - kU;
-             DU(MU || ZU)
-           };
-         qU();
-         const RU = new ResizeObserver(qU);
-         return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
- ... (3 more removed lines; see GitHub link above)
+       return (0, gU.x)(pU.h.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
```

#### 56. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L750-L759` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L621-L623) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L750-L759)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
-         yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const [RU, MU] = (0, qU.useState)(null);
-       return (0, qU.useLayoutEffect)((() => {
-         if (!UU) return;
-         const qU = new ResizeObserver((() => {
-           ZU()
-         }));
-         qU.observe(UU), oU && oU !== UU && qU.observe(oU);
-         let RU = [];
+       const uU = aU(UU);
+       return "string" === typeof uU ? uU : nU(uU)
+     }
```

#### 57. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L761-L784` → after: `L625-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L625-L630) · [Before (L761-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L761-L784)

```diff
-         function ZU() {
-           var DU, VU, ZU;
-           const nU = UU.getBoundingClientRect(),
-             PU = function() {
-               const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
-               for (const oU of UU) RU.includes(oU) || qU.observe(oU);
-               for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
-               return RU = UU, UU
-             }(),
-             pU = PU.filter((UU => {
-               const oU = UU.getBoundingClientRect();
-               return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
-             }));
-           if (0 === pU.length && !yU) return void MU(null);
-           const mU = PU.find((UU => UU.matches(TU))),
-             CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
- ... (8 more removed lines; see GitHub link above)
+     function dU(UU) {
+       const uU = aU(UU);
+       return "string" === typeof uU ? uU : nU({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: nU(uU)
```

#### 58. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L786` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L632) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L786)

```diff
-       }), [UU, oU, yU]), RU
+       })
```

#### 59. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L789` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L635) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L789)

```diff
-   10718: (UU, oU, yU) => {
+   39794: (UU, uU, FU) => {
```

#### 60. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L791` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L637) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L791)

```diff
-       d: () => mU,
+       c: () => WU,
```

#### 61. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L793-L794` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L639-L640) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L793-L794)

```diff
-       i: () => PU,
-       l: () => hU
+       k: () => KU,
+       o: () => oU
```

#### 62. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L797-L806` → after: `L647-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L647-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L647-L657) · [Before (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L797-L806)

```diff
-       reason: "matchNotKept"
-     };
-     const RU = "replays/m/",
-       DU = "A-Za-z0-9_",
-       VU = new RegExp(`^${RU.replace(/\//g,"\\/")}\\d{8}\\/[${DU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var kU = yU(183),
-       MU = yU(1860),
-       ZU = yU(116),
-       nU = yU(1377),
-       TU = yU(10724);
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       NU = "playSessionGameNameWithVariation",
+       dU = "wasMatchmakePlayer";
+ 
+     function AU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       (0, gU.g)(UU, nU)
+     }
```

#### 63. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L809-L812` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L660) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L809-L812)

```diff
-       const UU = ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM);
-       return null === UU ? null : (ZU.currentUrl.removeSearchParam(ZU.MATCH_REPLAY_PARAM), function(UU) {
-         return "string" === typeof UU && VU.test(UU)
-       }(UU) ? UU : null)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
```

#### 64. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L816` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L664-L665) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L816)

```diff
-       return ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM)
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       return (0, gU.d)(UU, nU)
```

#### 65. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L820-L823` → after: `L669-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L669-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L669-L688) · [Before (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L820-L823)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PU();
-       if (null === oU) return UU;
-       const yU = new URL(UU, window.location.origin);
-       return yU.searchParams.set(ZU.MATCH_REPLAY_PARAM, oU), yU.pathname + yU.search + yU.hash
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
+       const FU = (0, gU.d)(uU, nU),
+         AU = function(UU) {
+           const uU = UU.getItem(NU);
+           return "string" !== typeof uU ? null : uU
+         }(uU),
+         oU = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
+         }(uU);
+       let WU;
+       return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
+           const aU = (0, tU.Yb)(UU),
+             gU = (0, tU.Yb)(uU),
+             pU = (0, tU.Ub)(UU),
+             nU = (0, tU.Ub)(uU);
+           return !(aU !== gU || !FU) || aU === gU && pU === nU
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L825-L831` → after: `L690-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L690-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L690-L758) · [Before (L825-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L825-L831)

```diff
-     async function mU(UU) {
-       (0, TU.j)(TU.d.matchDownloading);
-       try {
-         return {
-           bytes: await MU.b.getMatchReplay(await nU.userContextManager.getCurrentUserContext(), UU),
-           source: {
-             fileName: UU.slice(UU.lastIndexOf("/") + 1)
+   },
+   39786: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => sU,
+       c: () => GU
+     });
+     var tU = FU(1299),
+       aU = FU(229),
+       gU = FU(380),
+       pU = FU(726),
+       nU = FU(3409),
+       NU = FU(384),
+       dU = FU(1307),
+       AU = FU(755),
+       oU = FU(781),
+       WU = FU(6039),
+ ... (53 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L833-L840` → after: `L760-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L760-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L760-L766) · [Before (L833-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L833-L840)

```diff
-         }
-       } catch (yU) {
-         const UU = yU instanceof kU.b && 435 === yU.httpCode && ("object" === typeof(oU = yU.responseBody) && null !== oU && oU.reason === qU.reason) ? TU.d.matchNotKept : TU.d.matchDownloadFailed;
-         throw new Error(UU.text, {
-           cause: yU
-         })
-       } finally {
-         (0, TU.f)(TU.d.matchDownloading)
+         };
+       return null !== hU && (0, NU.Nc)(hU) ? (yU.lobbyName = (0, tU.f)(hU, (0, tU.k)(uU), FU), {
+         roomName: `classic_${dU.f}`,
+         joinOptions: yU
+       }) : {
+         roomName: uU,
+         joinOptions: yU
```

#### 68. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L845` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L770) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L845)

```diff
-   36592: (UU, oU, yU) => {
+   42430: (UU, uU, FU) => {
```

#### 69. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L849` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L773) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L849)

```diff
-       g: () => RU
+       e: () => WU
```

#### 70. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L851` → after: `L775-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L775-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L775-L789) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L851)

```diff
-     let qU = "/";
+     const tU = "ue:",
+       aU = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
+       gU = "[A-Za-z0-9]{1,24}",
+       pU = 15,
+       nU = new RegExp(`^${gU}$`);
+     new RegExp(`^${tU}(${[...aU,"other"].join("|")}):(?:n|k(${gU})|b(0|[1-9][0-9]?)):([01])([01])$`);
+ 
+     function NU(UU, uU, FU, gU, NU) {
+       const dU = "string" === typeof UU && aU.includes(UU) ? UU : "other";
+       let AU = "n";
+       return "string" === typeof uU ? AU = nU.test(uU) ? `k${uU}` : "n" : "number" === typeof FU && Number.isInteger(FU) && FU >= 0 && FU <= pU && (AU = `b${FU}`), `${tU}${dU}:${AU}:${gU?1:0}${NU?1:0}`
+     }
+     var dU = FU(2060),
+       AU = FU(2163);
+     let oU = null;
```

#### 71. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L854` → after: `L792-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L792-L796) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L854)

```diff
-       qU = UU
+       const uU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, dU.o)(UU) && !UU.closest("#root");
+       return {
+         editable: (0, AU.e)(UU),
+         outsideView: uU
+       }
```

#### 72. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L857-L863` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L799-L800) · [Before (L857-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L857-L863)

```diff
-     function DU() {
-       return qU
-     }
-     let VU = !1;
-     async function kU(UU, oU) {
-       if (!VU) {
-         VU = !0;
+     function KU(UU) {
+       return oU ??= function(UU) {
```

#### 73. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L865-L879` → after: `L802-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L802-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L802-L808) · [Before (L865-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L865-L879)

```diff
-           const [{
-             reloadBloxd: qU
-           }, {
-             NotificationProvider: RU
-           }] = await Promise.all([Promise.resolve().then((() => yU(2105))), Promise.resolve().then((() => yU(1687)))]);
-           if (!UU || !0 === await RU.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
-               unlockPointerKey: "replayExitUnsavedChanges"
-             }).getResult()) return void qU(oU)
-         } catch (qU) {
-           console.error("Leaving the replay failed", qU)
+           const {
+             editable: uU,
+             outsideView: FU
+           } = WU(UU.target), tU = UU;
+           return NU(UU.type, tU.code, tU.button, uU, FU)
+         } catch {
+           return NU(null, null, null, !1, !1)
```

#### 74. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L881-L882` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/188.js#L810) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/188.js#L881-L882)

```diff
-         VU = !1
-       }
+       }(UU), oU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4-L2710) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   36401: (UU, oU, yU) => {
+   42462: (UU, uU, FU) => {
+     function tU(UU) {
+       return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
+     }
+     FU.d(uU, {
+       d: () => tU
+     })
+   },
+   42397: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU
+     });
+     var tU = FU(25),
+       aU = FU(2430);
+ 
+     function gU(UU) {
+ ... (2691 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6-L7` → after: `L2712-L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L2712-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L2712-L2746) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L6-L7)

```diff
-       d: () => DU,
-       g: () => VU,
+       b: () => gU,
+       c: () => pU
+     });
+     var tU = FU(721),
+       aU = FU(41039);
+     const gU = 4e4;
+     class pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
+         this.now = UU, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
+       }
+       noteEdit(UU, uU, FU) {
+         const gU = (0, tU.Z)(UU),
+           pU = (0, tU.Z)(uU),
+           nU = (0, tU.Z)(FU),
+           NU = this.now();
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L10` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L2748) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L9-L10)

```diff
-       j: () => ZU,
-       k: () => kU
+       i: () => lu
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L12-L15` → after: `L2750-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L2750-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L2750-L3558) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L12-L15)

```diff
-     var qU = yU(99),
-       RU = yU(2111);
-     const DU = ".bloxdreplay",
-       VU = "application/octet-stream";
+     var tU = FU(2823),
+       aU = FU(10777),
+       gU = FU(40011),
+       pU = FU(40018),
+       nU = FU(1772),
+       NU = FU(39648),
+       dU = FU(42350),
+       AU = FU(42342),
+       oU = FU(2944),
+       WU = FU(41196),
+       KU = FU(42430),
+       xU = FU(1487),
+       LU = FU(371),
+       eU = FU(25),
+       bU = FU(2430),
+       qU = FU(101),
+ ... (793 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L17-L19` → after: `L3560-L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3560-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3560-L3562) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L17-L19)

```diff
-     function kU() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${DU}`
-     }
+             function eU(...UU) {
+               return UU[yu[13]] = yu[2], dU(UU[yu[1]], yu[110]) ^ dU(UU[yu[1]], yu[73]) ^ AU(UU[yu[1]], yu[72])
+             }
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L21-L23` → after: `L3564-L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3564-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3564-L3571) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L21-L23)

```diff
-     function MU() {
-       return !(0, qU.isMobileApp)()
-     }
+             function bU(uU, FU) {
+               var tU, aU, gU, pU, nU, NU, dU, AU, bU, CU, vU, iU, sU, GU = new Array(yu[180], -yu[181], yu[182], -yu[183], yu[184], -yu[185], yu[186], yu[187]);
+               for (tU = new Array(yu[74]), Zu(uU[FU >> yu[8]] |= yu[66] << yu[71] - FU % yu[69], uU[(FU + yu[74] >> yu[41] << yu[10]) + yu[57]] = FU), CU = yu[1]; CU < uU.length; CU += yu[48]) {
+                 for (Zu(aU = GU[yu[1]], gU = GU[yu[2]], pU = GU[yu[21]], nU = GU[yu[15]], NU = GU[yu[10]], dU = GU[yu[8]], AU = GU[yu[9]], bU = GU[yu[25]]), vU = yu[1]; vU < yu[74]; vU++) Zu(tU[vU] = vU < yu[48] ? uU[vU + CU] : qU(qU(qU(eU(tU[vU - yu[21]]), tU[vU - yu[25]]), LU(t … [truncated]
+                 Zu(GU[yu[1]] = qU(aU, GU[yu[1]]), GU[yu[2]] = qU(gU, GU[yu[2]]), GU[yu[21]] = qU(pU, GU[yu[21]]), GU[yu[15]] = qU(nU, GU[yu[15]]), GU[yu[10]] = qU(NU, GU[yu[10]]), GU[yu[8]] = qU(dU, GU[yu[8]]), GU[yu[9]] = qU(AU, GU[yu[9]]), GU[yu[25]] = qU(bU, GU[yu[25]]))
+               }
+               return GU
+             }
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L25-L46` → after: `L3573-L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3573-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3573-L3615) · [Before (L25-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L25-L46)

```diff
-     function ZU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU();
-       return (0, RU.d)(new Blob([UU], {
-         type: VU
-       }), oU), oU
-     }
-   },
-   36580: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       e: () => DU
-     });
-     var qU = yU(10724);
-     let RU = {
-       open: async () => {
-         throw new Error(qU.d.viewerLoadFailed.text)
- ... (6 more removed lines; see GitHub link above)
+             function qU(...UU) {
+               return Zu(UU[yu[13]] = yu[21], UU[yu[21]] = (UU[yu[1]] & yu[76]) + (UU[yu[2]] & yu[76]), UU[-yu[59]] = (UU[yu[1]] >> yu[48]) + (UU[yu[2]] >> yu[48]) + (UU[yu[21]] >> yu[48])), UU[-yu[59]] << yu[48] | UU[yu[21]] & yu[76]
+             }
+             return Zu(UU[yu[13]] = yu[1], UU[-yu[92]] = yu[1], UU[yu[2]] = ""), UU[yu[188]] = new Array(yu[116], yu[117], -yu[118], -yu[119], yu[120], yu[121], -yu[122], -yu[123], -yu[124], yu[125], yu[126], yu[127], yu[128], -yu[129], -yu[130], -yu[131], -yu[132], -yu[133], yu[1 … [truncated]
+               hex: function(UU) {
+                 return aU(function(...UU) {
+                   return UU[yu[13]] = yu[2], NU(bU(nU(UU[yu[1]]), UU[yu[1]].length * yu[11]))
+                 }(pU(UU)))
+               },
+               b64: uU,
+               any: FU,
+               hex_hmac: function(...UU) {
+                 return UU[yu[13]] = yu[21], aU(tU(pU(UU[yu[1]]), pU(UU[yu[2]])))
+               },
+               b64_hmac: uU,
+               any_hmac: FU
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L48-L50` → after: `L3617-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3617-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3617-L3619) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L48-L50)

```diff
-     function DU(UU) {
-       RU = UU
-     }
+           function aU(...UU) {
+             return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = tU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L52-L172` → after: `L3621-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3621-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3621-L3813) · [Before (L52-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L52-L172)

```diff
-     function VU() {
-       return RU
-     }
-   },
-   10724: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       f: () => ZU,
-       j: () => nU,
-       l: () => MU
-     });
-     var qU = yU(28);
-     const RU = 1500,
-       DU = 1e3,
-       VU = {
-         recordingStarted: {
- ... (105 more removed lines; see GitHub link above)
+           function gU(...UU) {
+             UU[yu[13]] = yu[1],
+               function(...UU) {
+                 function uU(...UU) {
+                   for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = [], UU[yu[0]] = yu[1], UU[yu[14]] = UU[yu[1]].length, UU[-yu[194]] = yu[18], UU[yu[8]] = yu[18]); UU[yu[0]] < UU[yu[14]];) Zu(UU[-yu[194]] = UU[yu[1]].charCodeAt(UU[yu[0]]++), UU[-yu[194]] >= yu[100] && UU[-yu[194]] <= yu[ … [truncated]
+                   return UU[yu[2]]
+                 }
+ 
+                 function FU(...UU) {
+                   if (UU[yu[13]] = yu[2], UU[yu[1]] >= yu[100] && UU[yu[1]] <= yu[103]) {
+                     function uU(...UU) {
+                       for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = 'x"u7z5#>={%_,:8mL|Ud9i*.@06]YCSB&a3voPJQ^1s$fpt[l/()TqyA<FWnZHVM2rwhO4NX+!~Dc`IGjg;eEK?b}kR', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[21]].length, UU[-yu[67]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[ … [truncated]
+                         if (UU[yu[41]] = UU[yu[2]].indexOf(UU[yu[21]][UU[-yu[196]]]), UU[yu[41]] !== -yu[2])
+                           if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[41]];
+                           else {
+                             Zu(UU[yu[7]] += UU[yu[41]] * yu[32], UU[yu[33]] |= UU[yu[7]] << UU[yu[34]], UU[yu[34]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
+ ... (177 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L174-L175` → after: `L3815-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3815-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3815-L3835) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L174-L175)

```diff
-       },
-       kU = new Set(Object.values(VU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));
+       }
+     }), Lu = function(UU) {
+       function uU(...UU) {
+         return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
+           for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = '7z}*?.6:P"uGbVcaNZ]Ynvj=wti!TUX5lL<g#,3KE{IS/q&1RsJ@|[f8)xHWd2OoFpym4~QhDk;$>_^CrB9+M`%(A0e', UU[yu[206]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[206]].length, UU[yu[10]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[2 … [truncated]
+             if (UU[yu[6]] = UU[yu[2]].indexOf(UU[yu[206]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
+               if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[6]];
+               else {
+                 Zu(UU[yu[25]] += UU[yu[6]] * yu[32], UU[yu[33]] |= UU[yu[25]] << UU[yu[34]], UU[yu[34]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
+                 do {
+                   Zu(UU[yu[10]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
+                 } while (UU[yu[34]] > yu[25]);
+                 UU[yu[25]] = -yu[2]
+               } return UU[yu[25]] > -yu[2] && UU[yu[10]].push((UU[yu[33]] | UU[yu[25]] << UU[yu[34]]) & yu[12]), zu(UU[yu[10]])
+         }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L177-L179` → after: `L3837-L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L3837-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L3837-L4205) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L177-L179)

```diff
-     function MU(UU) {
-       return UU instanceof Error && kU.has(UU.message) ? UU.message : void 0
-     }
+             function tU(...UU) {
+               return UU[yu[13]] = yu[21], NU(nU(oU(UU[yu[1]]), oU(UU[yu[2]])))
+             }
+ 
+             function aU(UU, uU) {
+               return dU(nU(oU(UU), oU(uU)))
+             }
+ 
+             function gU(...UU) {
+               return UU[yu[13]] = yu[15], AU(nU(oU(UU[yu[1]]), oU(UU[yu[2]])), UU[yu[21]])
+             }
+ 
+             function pU(UU) {
+               return KU(sU(WU(UU), UU.length * yu[11]))
+             }
+ 
+ ... (353 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L182` → after: `L4208-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4208-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4208-L4210) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L182)

```diff
-       qU.m.MT("hideBottomMessage", UU.text)
+       eU.h.ao("QTEMouseState", {
+         isDown: UU
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L186-L192` → after: `L4214-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4214-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4214-L4252) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L186-L192)

```diff
-       var oU;
-       const yU = null !== (oU = UU.timeoutMs) && void 0 !== oU ? oU : "Error" === UU.type ? RU : DU;
-       qU.m.MT("showBottomMessage", {
-         message: UU.text,
-         timeoutLength: yU,
-         type: UU.type
-       })
+       var uU, FU, aU, gU, pU, nU, NU, dU;
+       const AU = (0, cU.i)();
+       AU.qtU = null !== (uU = function(UU, uU) {
+         var FU, tU;
+         if (!Wu) return null;
+         const aU = UU.bloxd;
+         Nu ??= aU.getMetaInfo("Board").rootId;
+         const gU = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.vuU) && void 0 !== FU ? FU : null;
+         if (!gU || aU.getMetaInfo(gU).rootId !== Nu) return null;
+         const pU = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.position) && void 0 !== tU ? tU : null;
+         if (aU.playerCanChangePos(UU.pY, pU[0], pU[1], pU[2])) return null;
+         const nU = (UU, uU, FU) => {
+           const tU = aU.blockDataOwner.getBlockData(UU, uU, FU),
+             gU = null === tU || void 0 === tU ? void 0 : tU.persisted.shared.text.split("\n")[0].toLowerCase().trim();
+           return jU.singleLineBoardActions.has(gU)
+         };
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L195` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4263) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L195)

```diff
-   39415: (UU, oU, yU) => {
+   42447: (UU, uU, FU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L197-L198` → after: `L4265-L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4265-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4265-L4266) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L197-L198)

```diff
-       c: () => RU,
-       d: () => DU
+       b: () => gU,
+       c: () => pU
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L207` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4276) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L207)

```diff
-       return qU !== UU && (qU = UU, !0)
+       aU = UU, UU ? tU.f.setMultiplierType("emoteWheel", 0) : tU.f.removeMultiplier("emoteWheel")
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L210` → after: `L4279-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4279-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4279-L4282) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L210)

```diff
-   39671: (UU, oU, yU) => {
+   42453: (UU, uU, FU) => {
+     function tU(UU) {
+       return Boolean(UU.xG.useInventory && UU.xG.useFullInventory && UU.Gy.CaU(UU.pY))
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L212-L221` → after: `L4284-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4284-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4284-L4285) · [Before (L212-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L212-L221)

```diff
-       e: () => RU,
-       h: () => qU
-     });
-     const qU = 3,
-       RU = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
+       c: () => tU
+     })
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L223` → after: `L4287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4287) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L223)

```diff
-   39682: (UU, oU, yU) => {
+   42363: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L225-L236` → after: `L4289-L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4289-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4289-L4290) · [Before (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L225-L236)

```diff
-       C: () => aU,
-       D: () => rU,
-       F: () => OU,
-       c: () => ZU,
-       f: () => mU,
-       i: () => eU,
-       m: () => FU,
-       o: () => sU,
-       r: () => lU,
-       v: () => CU,
-       x: () => pU,
-       z: () => KU
+       b: () => gU,
+       e: () => aU
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L238-L298` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4292) · [Before (L238-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L238-L298)

```diff
-     var qU = yU(1747),
-       RU = yU(39684),
-       DU = yU(28);
-     const VU = "clientGameCraftableMarksChanged",
-       kU = "clientGameCraftableLocksChanged",
-       MU = "clientGameCraftableOrderChanged",
-       ZU = "selectCraftable";
-     let nU = new Set,
-       TU = new Map,
-       hU = new Map;
- 
-     function PU() {
-       return nU
-     }
- 
-     function pU(UU) {
- ... (45 more removed lines; see GitHub link above)
+     var tU = FU(40453);
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L301-L317` → after: `L4295-L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4295-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4295-L4298) · [Before (L301-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L301-L317)

```diff
-       const yU = {
-         variation: UU,
-         itemName: oU
-       };
-       DU.m.MT(ZU, yU)
-     }
- 
-     function sU() {
-       pU([]), CU(new Map), KU([])
-     }
- 
-     function rU() {
-       return (0, qU.d)(VU, PU)
-     }
- 
-     function aU() {
- ... (1 more removed lines; see GitHub link above)
+       return {
+         replayedClipName: UU,
+         replayedClipAgeSeconds: uU
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L320-L321` → after: `L4301-L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4301-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4301-L4318) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L320-L321)

```diff
-     function OU() {
-       return (0, qU.d)(MU, wU)
+     function gU(UU, uU, FU, aU, gU) {
+       const pU = function(UU) {
+           if ("object" !== typeof UU || null === UU) return null;
+           const {
+             replayedClipName: uU,
+             replayedClipAgeSeconds: FU
+           } = UU;
+           return "string" === typeof uU && "number" === typeof FU ? {
+             SU: uU,
+             ZU: FU
+           } : null
+         }(FU),
+         nU = null === pU ? FU : null,
+         {
+           SU: NU = null,
+           ZU: dU = 0
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L324` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4321) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L324)

```diff
-   39675: (UU, oU, yU) => {
+   42451: (UU, uU, FU) => {
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L326-L327` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4323) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L326-L327)

```diff
-       e: () => DU,
-       f: () => RU
+       c: () => AU
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L329` → after: `L4325-L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4325-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4325-L4327) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L329)

```diff
-     let qU = () => null;
+     var tU = FU(41697),
+       aU = FU(384),
+       gU = FU(2841);
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L331-L332` → after: `L4329-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4329-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4329-L4335) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L331-L332)

```diff
-     function RU(UU) {
-       qU = UU
+     function pU() {
+       var UU, uU, FU, tU;
+       const pU = (0, gU.i)(),
+         nU = null !== (UU = null === (uU = pU.Gy.eaU(pU.pY)) || void 0 === uU ? void 0 : uU.selectedItem) && void 0 !== UU ? UU : null,
+         NU = nU ? (0, gU.e)().getItemStat(pU.pY, nU.name, "attackCooldownMs") : null,
+         dU = (0, aU.nd)(NU, null === nU || void 0 === nU || null === (FU = nU.attributes.customAttributes) || void 0 === FU || null === (tU = FU.enchantments) || void 0 === tU ? void 0 : tU["Attack Speed"]);
+       return Math.max(56, Math.ceil((dU + 30) / 3))
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L334-L336` → after: `L4337-L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4337-L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4337-L4390) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L334-L336)

```diff
- 
-     function DU(UU, oU) {
-       return qU(UU, oU)
+     class nU {
+       constructor(UU, uU) {
+         this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [UU], this.dueMs = UU, this.intervalMs = uU
+       }
+       spacedBy(UU, uU) {
+         if (UU === this.intervalMs) return this;
+         const FU = this.tries[this.tries.length - 1],
+           tU = new nU(FU, UU);
+         return tU.dueMs = Math.max(FU, uU - UU), tU
+       }
+       nextDueMs() {
+         const UU = this.tries[this.tries.length - 1];
+         return Math.max(UU + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
+       }
+       noteTry(UU, uU) {
+         this.tries.push(UU), this.tries.length > 3 && this.tries.shift(), this.dueMs = uU
+ ... (38 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L339` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4394) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L339)

```diff
-   39513: (UU, oU, yU) => {
+   42365: (UU, uU, FU) => {
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L341-L342` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4396) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L341-L342)

```diff
-       b: () => VU,
-       c: () => mU,
+       d: () => xU,
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L344` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4398) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L344)

```diff
-       g: () => kU,
+       h: () => KU,
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L346` → after: `L4400-L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4400-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4400-L4401) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L346)

```diff
-       l: () => hU
+       k: () => LU,
+       m: () => oU
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L348-L351` → after: `L4403-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4403-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4403-L4409) · [Before (L348-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L348-L351)

```diff
-     var qU = yU(39521);
-     const RU = "data-camera-fade",
-       DU = "data-catches-game-presses",
-       VU = "data-camera-fade-layer";
+     var tU = FU(42374),
+       aU = FU(40488),
+       gU = FU(2823),
+       pU = FU(2406),
+       nU = FU(25),
+       NU = FU(2841);
+     const dU = new tU.b;
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L353-L354` → after: `L4411-L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4411-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4411-L4412) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L353-L354)

```diff
-     function kU(UU) {
-       return UU instanceof Element && UU.hasAttribute(DU)
+     function AU() {
+       return dU
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L358-L359` → after: `L4415-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4415-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4415-L4416) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L358-L359)

```diff
-     function ZU(UU) {
-       MU = UU
+     function oU() {
+       dU.clear()
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L363-L367` → after: `L4420-L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4420-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4420-L4424) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L363-L367)

```diff
-       const UU = document.createElement("div"),
-         {
-           style: oU
-         } = UU;
-       return oU.position = "absolute", oU.left = "0", oU.right = "0", oU.pointerEvents = "none", UU
+       for (const UU of dU.ids()) {
+         const uU = dU.getName(UU);
+         void 0 !== uU && pU.b.delete(uU)
+       }
+       oU(), nU.h.ao("playerRosterChanged", dU.ids())
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L370-L372` → after: `L4427-L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4427-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4427-L4431) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L370-L372)

```diff
-     function TU(UU) {
-       const oU = nU();
-       return oU.style[UU] = "0", oU.style.height = 100 * qU.e + "%", oU.style.background = "#000000", oU.style.pointerEvents = "auto", hU(oU), oU
+     function KU(UU, uU) {
+       var FU, tU;
+       if (dU.has(UU)) return dU.getSetting(UU, uU);
+       const aU = (0, NU.i)();
+       return null === (FU = aU.tb[aU.pY]) || void 0 === FU || null === (tU = FU[UU]) || void 0 === tU ? void 0 : tU[uU]
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L376-L383` → after: `L4435-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4435-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4435-L4453) · [Before (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L376-L383)

```diff
-       UU.setAttribute(DU, "");
-       const oU = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       UU.addEventListener("mousedown", pU), UU.addEventListener("contextmenu", PU);
-       for (const yU of oU) UU.addEventListener(yU, PU);
-       return () => {
-         UU.removeAttribute(DU), UU.removeEventListener("mousedown", pU), UU.removeEventListener("contextmenu", PU);
-         for (const yU of oU) UU.removeEventListener(yU, PU)
-       }
+       const {
+         added: uU,
+         removed: FU,
+         settingChanges: tU
+       } = dU.apply(UU);
+       for (const {
+           playerId: aU,
+           name: gU
+         }
+         of FU) void 0 === gU || eU(aU) || pU.b.delete(gU);
+       for (const {
+           playerId: gU,
+           settings: pU
+         }
+         of tU)
+         if (eU(gU)) LU(gU, pU);
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L387` → after: `L4457-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4457-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4457-L4461) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L387)

```diff
-       UU.preventDefault(), UU.stopPropagation()
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.getSettings(UU);
+       if (uU) {
+         (0, aU.h)(UU);
+         for (const FU in uU)(0, aU.e)(UU, FU, uU[FU])
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L391-L454` → after: `L4465-L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4465-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4465-L4466) · [Before (L391-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L391-L454)

```diff
-       PU(UU);
-       const oU = document.activeElement;
-       oU instanceof HTMLElement && oU !== document.body && oU.blur()
-     }
-     class mU {
-       constructor(UU) {
-         this.getContainer = UU, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(UU, oU) {
-         var yU;
-         if (!this.elements && oU <= 0) return;
-         const {
-           fade: qU
-         } = this.getElements(), RU = null !== (yU = MU) && void 0 !== yU ? yU : this.getContainer();
-         qU.parentElement !== RU && RU.appendChild(qU);
-         const DU = this.markHost(oU > 0 ? MU : null, oU >= 1);
- ... (48 more removed lines; see GitHub link above)
+       return UU === (0, NU.i)().FY || (0, NU.e)().client.hasEntity(UU)
+     }(0, gU.onGameReset)(oU)
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L456` → after: `L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4468) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L456)

```diff
-   39600: (UU, oU, yU) => {
+   41431: (UU, uU, FU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L462-L468` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4474) · [Before (L462-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L462-L468)

```diff
-       k: () => VU,
-       n: () => mU,
-       p: () => TU,
-       r: () => MU,
-       v: () => CU,
-       w: () => ZU,
-       x: () => kU
+       h: () => yU
```

#### 43. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L470-L472` → after: `L4476-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4476-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4476-L4497) · [Before (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L470-L472)

```diff
-     const qU = Math.PI / 2 - .001,
-       RU = 2 * Math.PI,
-       DU = 1e-9;
+     var tU = FU(40392),
+       aU = FU(41436),
+       gU = FU(402),
+       pU = FU.n(gU),
+       nU = FU(5403);
+     const NU = new tU.tL,
+       dU = new tU.tL,
+       AU = new tU.tL,
+       oU = new tU.tL,
+       WU = new tU.tL,
+       KU = [0, 0, 0],
+       xU = {
+         x: 0,
+         y: 0
+       },
+       LU = new tU.tL(1, 0, 0),
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L475` → after: `L4500-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4500-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4500-L4522) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L475)

```diff
-       oU.heading = UU.heading, oU.pitch = UU.pitch
+       var FU, aU;
+       const gU = GU(UU, uU);
+       if (gU) {
+         const UU = gU.x,
+           uU = gU.y,
+           FU = UU - 50,
+           tU = uU - 50;
+         return Math.abs(FU) <= nU.c && Math.abs(tU) <= (0, nU.n)() ? {
+           x: UU,
+           y: uU
+         } : zU(FU, tU)
+       }
+       AU.lFU(uU[0], uU[1], uU[2]),
+         function(UU) {
+           const uU = UU.Io.EgU(),
+             FU = uU ? tU.Matrix.FromArrayToRef(uU.worldMatrix, 0, CU) : UU.Io.vY().activeCamera.getWorldMatrix();
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L479-L490` → after: `L4526-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4526-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4526-L4535) · [Before (L479-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L479-L490)

```diff
-       const yU = oU - UU;
-       return yU - RU * Math.floor((yU + Math.PI) / RU)
-     }
- 
-     function MU(UU, oU, yU) {
-       return UU + kU(UU, oU) * yU
-     }
- 
-     function ZU(UU) {
-       if (!Number.isFinite(UU)) return UU;
-       const oU = UU - RU * Math.floor(UU / RU);
-       return oU < RU ? oU : 0
+       const FU = UU.Io.vY(),
+         aU = FU.uL(),
+         gU = aU.getRenderWidth(),
+         pU = aU.getRenderHeight();
+       iU.width = gU, iU.height = pU;
+       const nU = UU.Io.EgU(),
+         AU = nU ? vU.lFU(nU.eye[0], nU.eye[1], nU.eye[2]) : UU.Io.camera.globalPosition;
+       NU.lFU(AU.x + 10 * uU[0], AU.y + 10 * uU[1], AU.z + 10 * uU[2]);
+       const oU = nU ? tU.Matrix.FromArrayToRef(nU.viewProjectionMatrix, 0, qU) : FU.getTransformMatrix();
+       return tU.tL.ProjectToRef(NU, bU, oU, iU, dU), dU.z < 0 || dU.z > 1 ? null : (xU.x = dU.x / gU * 100, xU.y = dU.y / pU * 100, xU)
```

#### 46. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L494` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4539) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L494)

```diff
-       return UU + kU(UU, oU)
+       return sU(UU, cU(UU, uU))
```

#### 47. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L497-L498` → after: `L4542-L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4542-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4542-L4547) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L497-L498)

```diff
-     function TU(UU) {
-       return UU < .5 ? 4 * UU * UU * UU : 1 - (-2 * UU + 2) ** 3 / 2
+     function hU(UU, uU) {
+       const FU = GU(UU, cU(UU, uU));
+       return FU && {
+         x: FU.x,
+         y: FU.y
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L502` → after: `L4551-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4551-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4551-L4552) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L502)

```diff
-       return Math.max(-qU, Math.min(qU, UU))
+       var uU, FU;
+       return 1 / (null !== (uU = null === (FU = UU.Io.EgU()) || void 0 === FU ? void 0 : FU.projectionMatrix[0]) && void 0 !== uU ? uU : UU.Io.vY().activeCamera.getProjectionMatrix().m[0])
```

#### 49. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L506-L512` → after: `L4556-L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4556-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4556-L4560) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L506-L512)

```diff
-       const qU = Math.cos(oU);
-       return yU[0] = qU * Math.sin(UU), yU[1] = -Math.sin(oU), yU[2] = qU * Math.cos(UU), yU
-     }
- 
-     function pU(UU, oU, yU, qU) {
-       const RU = Math.sqrt(UU * UU + yU * yU);
-       return RU < DU && Math.abs(oU) < DU || (RU >= DU && (qU.heading = Math.atan2(UU, yU)), qU.pitch = hU(Math.atan2(-oU, RU) + 0)), qU
+       const tU = UU.Io.EgU(),
+         aU = tU ? tU.worldMatrix : UU.Io.vY().activeCamera.getWorldMatrix().m,
+         gU = UU.aK;
+       for (let pU = 0; pU < 3; pU++) uU[pU] = aU[12 + pU] + gU[pU], FU[pU] = aU[8 + pU];
+       pU().normalize(FU, FU)
```

#### 50. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L516` → after: `L4564-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4564-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4564-L4567) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L516)

```diff
-       return pU(UU[0], UU[1], UU[2], oU)
+       const FU = UU.aK,
+         tU = UU.Io.EgU(),
+         aU = tU ? vU.lFU(tU.eye[0], tU.eye[1], tU.eye[2]) : UU.Io.camera.globalPosition;
+       return KU[0] = uU[0] - FU[0] - aU.x, KU[1] = uU[1] - FU[1] - aU.y, KU[2] = uU[2] - FU[2] - aU.z, pU().normalize(KU, KU), KU
```

#### 51. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L519-L520` → after: `L4570-L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4570-L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4570-L4571) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L519-L520)

```diff
-     function CU(UU, oU, yU) {
-       return pU(oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2], yU)
+     function zU(UU, uU) {
+       return (0, nU.g)(UU, uU, nU.c, (0, nU.n)())
```

#### 52. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L523` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4574) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L523)

```diff
-   39877: (UU, oU, yU) => {
+   42350: (UU, uU, FU) => {
```

#### 53. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L525-L531` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4576) · [Before (L525-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L525-L531)

```diff
-       b: () => VU,
-       d: () => RU,
-       g: () => DU,
-       k: () => qU,
-       n: () => nU,
-       r: () => TU,
-       s: () => MU
+       b: () => WU
```

#### 54. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L533-L580` → after: `L4578-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4578-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4578-L4635) · [Before (L533-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L533-L580)

```diff
-     const qU = [0, 0, 1, 1],
-       RU = [.42, 0, 1, 1],
-       DU = [0, 0, .58, 1],
-       VU = [.42, 0, .58, 1];
- 
-     function kU(UU) {
-       return Math.min(1, Math.max(0, UU))
-     }
- 
-     function MU(UU, oU, yU) {
-       const qU = 1 - yU,
-         RU = yU * yU;
-       return 3 * (qU * qU) * yU * UU + 3 * qU * RU * oU + RU * yU
-     }
- 
-     function ZU(UU, oU, yU) {
- ... (32 more removed lines; see GitHub link above)
+     var tU = FU(221),
+       aU = FU(402),
+       gU = FU.n(aU),
+       pU = FU(39648),
+       nU = FU(39651),
+       NU = FU(2841);
+     const dU = tU.e.Eb * tU.e.playerEyeToHeightRatio,
+       AU = 250,
+       oU = 1.1,
+       WU = new class {
+         constructor() {
+           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
+         }
+         add(UU, uU) {
+           this.entities.set(UU, uU)
+         }
+ ... (42 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L601-L614` → after: `L4639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4639) · [Before (L601-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L601-L614)

```diff
-   39521: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => qU,
-       g: () => RU,
-       k: () => DU
-     });
-     const qU = .12,
-       RU = 1 - 2 * qU;
- 
-     function DU(UU) {
-       return Math.abs(UU) > RU
-     }
-   },
-   36362: (UU, oU, yU) => {
+   39391: (UU, uU, FU) => {
```

#### 56. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L618` → after: `L4643-L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4643-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4643-L4655) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L618)

```diff
-     var qU = yU(1573);
+     var tU = FU(10951),
+       aU = FU(8166),
+       gU = FU(39397);
+     const pU = {
+         seat: "seat_timeout",
+         socket_unopened: "socket_timeout_unopened",
+         socket: "socket_timeout"
+       },
+       nU = {
+         seat: "seat_lost",
+         socket_unopened: "socket_unopened",
+         socket: "socket_closed"
+       };
```

#### 57. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L620-L658` → after: `L4657-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4657-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4657-L4669) · [Before (L620-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L620-L658)

```diff
-     function RU() {
-       var UU, oU;
-       return null !== (UU = null === (oU = screen.orientation) || void 0 === oU ? void 0 : oU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const DU = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && RU() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = RU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, qU.jm)(new Error("Game view size held for 60 s"))
- ... (23 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       if (UU instanceof aU.h) return {
+         at: pU[uU],
+         code: 0
+       };
+       const FU = (0, tU.g)(UU),
+         NU = "number" === typeof FU ? FU : 0;
+       return null !== (0, gU.g)(NU).name ? {
+         at: "refused",
+         code: NU
+       } : {
+         at: nU[uU],
+         code: NU
```

#### 58. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L662-L666` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4673) · [Before (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L662-L666)

```diff
-   39423: (UU, oU, yU) => {
-     const qU = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, yU(1440).b)(qU)
-   },
-   39702: (UU, oU, yU) => {
+   10951: (UU, uU, FU) => {
```

#### 59. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L668-L671` → after: `L4675-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4675-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4675-L4679) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L668-L671)

```diff
-       b: () => PU,
-       e: () => hU,
-       f: () => nU,
-       j: () => TU
+       c: () => gU,
+       g: () => pU,
+       i: () => nU,
+       j: () => dU,
+       n: () => NU
```

#### 60. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L673-L679` → after: `L4681-L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4681-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4681-L4682) · [Before (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L673-L679)

```diff
-     const qU = "Plugin|SeasonPass|RewardsCredited",
-       RU = 40;
-     var DU = yU(11112),
-       VU = yU(39711),
-       kU = yU(3924),
-       MU = yU(28);
-     let ZU = null;
+     var tU = FU(221),
+       aU = FU(6136);
```

#### 61. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L682` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4685) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L682)

```diff
-       ZU = UU
+       return pU(UU) === tU.d.gameOrPluginOnPlayerAuthRejected.code
```

#### 62. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L685-L687` → after: `L4688-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4688-L4689) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L685-L687)

```diff
-     function TU() {
-       const UU = ZU;
-       return ZU = null, UU
+     function pU(UU) {
+       return "object" === typeof UU && null !== UU ? UU.code : void 0
```

#### 63. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L691` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4693-L4694) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L691)

```diff
-       return "refetchCode" === UU || "devDownloadJson" === UU || UU.startsWith("Plugin")
+       var uU;
+       return null !== (uU = Object.keys(aU.e).find((uU => aU.e[uU] === UU))) && void 0 !== uU ? uU : null
```

#### 64. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L694-L754` → after: `L4697-L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4697-L4698) · [Before (L694-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L694-L754)

```diff
-     function PU(UU, oU) {
-       if ("refetchCode" !== UU)
-         if ("Plugin|WorldBuilder|WorldLinked" !== UU)
-           if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
-             if (UU !== VU.h)
-               if (UU !== qU)
-                 if (UU !== DU.g) Promise.all([yU.e(128), yU.e(129), yU.e(125), yU.e(126), yU.e(272)]).then((() => yU(55942))).then((yU => {
-                   let {
-                     runClientGameMessage: qU
-                   } = yU;
-                   qU(UU, oU)
-                 })).catch((oU => {
-                   console.error(`Game message ${UU} failed`, oU)
-                 }));
-                 else {
-                   const qU = (0, DU.b)(oU);
- ... (45 more removed lines; see GitHub link above)
+     function NU(UU) {
+       return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
```

#### 65. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L756-L759` → after: `L4700-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4700-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4700-L4704) · [Before (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L756-L759)

```diff
-   },
-   39684: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       return UU.size === oU.size && [...UU].every((UU => oU.has(UU)))
+     const dU = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 66. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L765` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4707) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L765)

```diff
-   39711: (UU, oU, yU) => {
+   42386: (UU, uU, FU) => {
```

#### 67. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L767-L769` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4709) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L767-L769)

```diff
-       d: () => RU,
-       h: () => qU,
-       j: () => kU
+       d: () => AU
```

#### 68. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L771-L773` → after: `L4711-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4711-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4711-L4717) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L771-L773)

```diff
-     const qU = "Plugin|Achievements",
-       RU = 8,
-       DU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+     var tU = FU(1471),
+       aU = FU(1663),
+       gU = FU(22),
+       pU = FU(1640),
+       nU = FU(1646),
+       NU = FU(1862),
+       dU = FU(39794);
```

#### 69. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L776-L780` → after: `L4720-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4720-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4720-L4727) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L776-L780)

```diff
-       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
-     }
- 
-     function kU(UU) {
-       return VU(UU) && DU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
+       let {
+         Qu: uU,
+         ru: FU
+       } = UU;
+       const AU = null !== uU && void 0 !== uU ? uU : (0, nU.c)().gameNameWithVariation;
+       (0, tU.E)(AU) && ((0, dU.o)(), (0, pU.eb)((() => {
+         console.log("Received matchmaking order from game server to game", uU), (0, gU.k)("inGameReplay"), (0, NU.navigatePreserveSearch)((0, aU.c)(AU, null !== FU && void 0 !== FU ? FU : void 0))
+       }), "video_start"))
```

#### 70. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L783` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4730) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L783)

```diff
-   36434: (UU, oU, yU) => {
+   42378: (UU, uU, FU) => {
```

#### 71. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L786-L790` → after: `L4734-L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4734-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4734-L4735) · [Before (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L786-L790)

```diff
-       i: () => hU,
-       l: () => TU,
-       m: () => VU,
-       q: () => ZU,
-       s: () => MU
+       g: () => dU,
+       h: () => oU
```

#### 72. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L792-L867` → after: `L4737-L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4737-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4737-L4741) · [Before (L792-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L792-L867)

```diff
-     var qU = yU(411);
-     const RU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       DU = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (60 more removed lines; see GitHub link above)
+     var tU = FU(2400),
+       aU = FU(25),
+       gU = FU(1667),
+       pU = FU(1512);
+     const nU = new Map;
```

#### 73. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L869-L873` → after: `L4743-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4743-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4743-L4747) · [Before (L869-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L869-L873)

```diff
-     function VU(UU) {
-       var oU;
-       return null !== (oU = DU[UU]) && void 0 !== oU ? oU : {
-         translationKey: ""
-       }
+     function NU(UU, uU) {
+       aU.h.ao("newUiRequest", {
+         id: UU,
+         clientParameters: uU
+       }, !0)
```

#### 74. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L929` → after: `L4751-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4751-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4751-L4753) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L929)

```diff
-       return RU.includes(UU)
+       aU.h.ao("removeUiRequest", UU, !0);
+       const uU = nU.get(UU);
+       uU && (uU.tearDownNotification(), nU.delete(UU))
```

#### 75. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L932-L934` → after: `L4756-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4756-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4756-L4759) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L932-L934)

```diff
-     function ZU(UU) {
-       var oU;
-       return !0 === (null === UU || void 0 === UU || null === (oU = UU.customAttributes) || void 0 === oU ? void 0 : oU.cannotEnchant)
+     function AU() {
+       aU.h.ao("clearUiRequests");
+       for (const UU of nU.values()) UU.tearDownNotification();
+       nU.clear()
```

#### 76. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L937-L941` → after: `L4762-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4762-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4762-L4778) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L937-L941)

```diff
-     function nU(UU, oU) {
-       const {
-         max: yU
-       } = kU[UU].at(-1);
-       return oU <= yU
+     function oU(UU, uU, FU, aU) {
+       const NU = "string" === typeof uU ? {
+           translationKey: uU
+         } : uU,
+         dU = gU.NotificationProvider.showPromptPopup({
+           title: NU.translationKey,
+           textOpts: {
+             title: (0, pU.j)(NU.params, tU.gameBridge.latest("hiddenPlayerNames"))
+           },
+           confirmText: "general:yes",
+           cancelText: "general:no",
+           destructive: FU,
+           unlockPointerKey: "uiRequestPopup"
+         });
+       nU.set(UU, dU), dU.getResult().then((uU => {
+         nU.delete(UU), "notificationTornDown" !== uU && aU(uU)
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L945-L964` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4791) · [Before (L945-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L945-L964)

```diff
-       const oU = Math.sin(UU / 80),
-         yU = UU => {
-           if (UU <= 0) return 0;
-           if (UU > 1) return 1;
-           let oU = 0;
-           const yU = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let qU = 0; qU < yU.length; qU++) {
-             oU += (qU % 2 === 0 ? 1 : -1) * yU[qU] * Math.pow(UU, 2 + qU) / (2 + qU)
-           }
-           return 72 * oU
-         },
-         qU = .3 - .78 * oU,
-         RU = .5 - .78 * oU,
-         DU = .6 - .7 * oU,
-         VU = .8 - .6 * oU;
-       let kU = yU(qU),
- ... (4 more removed lines; see GitHub link above)
+       const uU = UU.endsWith(tU.j);
```

#### 78. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L966-L970` → after: `L4793-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4793-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4793-L4794) · [Before (L966-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L966-L970)

```diff
-         commonProb: kU,
-         uncommonProb: MU,
-         rareProb: ZU,
-         epicProb: nU,
-         legendaryProb: 1 - (nU + ZU + MU + kU)
+         text: (uU ? UU.slice(0, -tU.j.length) : UU) || null,
+         dropsCache: uU
```

#### 79. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L976-L978` → after: `L4818-L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4818-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4818-L4820) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L976-L978)

```diff
-         min: yU,
-         max: RU
-       } = kU[UU][oU], DU = qU.d.sampleUniformIntDistribution(yU, RU, "includeMax");
+         text: pU,
+         canReconnect: NU = !1
+       } = tU.d[aU], dU = UU === tU.d.outdatedVersion.code || UU === tU.d.loadRecaptchaError.code;
```

#### 80. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L980-L981` → after: `L4822-L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4822-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4822-L4827) · [Before (L980-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L980-L981)

```diff
-         ...TU(DU),
-         level: DU
+         code: UU,
+         name: aU,
+         reason: "" !== pU ? pU : null !== FU && void 0 !== FU ? FU : UU === tU.d.gameOrPluginKick.code ? nU : `Code: ${UU}`,
+         canReconnect: NU,
+         automaticallyReconnect: UU === tU.d.customGameUpdated.code || UU === tU.d.duplicateLobbyNameError.code,
+         requiresRefresh: dU
```

#### 81. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L985` → after: `L4831-L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4831-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4831-L4893) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L985)

```diff
-   11112: (UU, oU, yU) => {
+   42374: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     class tU {
+       constructor() {
+         this.members = new Map
+       }
+       apply(UU) {
+         const uU = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const tU of UU.Lt) {
+           let UU = this.members.get(tU.et);
+ ... (47 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L989` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4896) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L989)

```diff
-       g: () => qU
+       f: () => aU
```

#### 83. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L991-L995` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4898) · [Before (L991-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L991-L995)

```diff
-     const qU = "Plugin|RankBenefits|Popup",
-       RU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       DU = 32,
-       VU = 4e3,
-       kU = 200;
+     const tU = ["description", "label"];
```

#### 84. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L998-L1016` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4901) · [Before (L998-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L998-L1016)

```diff
-       if ("object" !== typeof UU || null === UU) return null;
-       const {
-         benefit: oU,
-         titleKey: yU,
-         textKey: qU,
-         params: VU,
-         lapsed: MU,
-         textKeyNoPurchase: ZU,
-         details: nU,
-         noteKey: TU,
-         onlyWhereSold: hU,
-         limitLine: PU
-       } = UU;
-       if (pU = oU, !RU.includes(pU) || "string" !== typeof yU || "string" !== typeof qU || "boolean" !== typeof MU) return null;
-       var pU;
-       const mU = {};
- ... (3 more removed lines; see GitHub link above)
+       const uU = UU.type;
```

#### 85. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1018-L1037` → after: `L4903-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4903-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/189.js#L4903-L4904) · [Before (L1018-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/189.js#L1018-L1037)

```diff
-         benefit: oU,
-         titleKey: yU,
-         textKey: qU,
-         params: mU,
-         lapsed: MU,
-         ..."string" === typeof ZU ? {
-           textKeyNoPurchase: ZU
-         } : {},
-         ...CU.length > 0 ? {
-           details: CU
-         } : {},
-         ..."string" === typeof TU ? {
-           noteKey: TU
-         } : {},
-         ...!0 === hU ? {
-           onlyWhereSold: hU
- ... (4 more removed lines; see GitHub link above)
+         type: uU,
+         params: UU[uU]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L5` → after: `L4-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L4-L322) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L4-L5)

```diff
-   10742: (UU, oU, yU) => {
-     yU.d(oU, {
+   36878: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => jU,
+       h: () => QU,
+       l: () => IU,
+       p: () => rU
+     });
+     var tU = FU(55),
+       aU = FU(371),
+       gU = FU(3888),
+       pU = FU(1796),
+       nU = FU(1712),
+       NU = FU(1424),
+       dU = FU(22),
+       AU = FU(36883),
+       oU = FU(36891),
+ ... (303 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L9` → after: `L326-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L326-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L326-L353) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L9)

```diff
-     var qU = yU(213);
+     var tU = FU(1667),
+       aU = FU(10960);
+     const gU = "Failed to load recording";
+ 
+     function pU(UU, uU, FU) {
+       var gU;
+       console.error(uU), tU.NotificationProvider.showAlertPopup({
+         title: UU,
+         subtitle: null !== (gU = (0, aU.i)(uU)) && void 0 !== gU ? gU : FU,
+         confirmText: "OK"
+       })
+     }
+ 
+     function nU(UU) {
+       pU(gU, UU, aU.b.cantOpen.text)
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L11-L19` → after: `L355-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L355-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L355-L459) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L11-L19)

```diff
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
-       mark(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(UU) || this.marks.set(UU, oU)
-       }
-       marked() {
-         return qU.L.flatMap((UU => {
+       constructor(UU, uU) {
+         this.found = UU, this.scope = uU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === uU ? UU.me : null
+       }
+       shows(UU) {
+         const {
+           me: uU,
+           myTeam: FU
+         } = this, tU = "me" === this.scope;
+         switch (UU.kind) {
+           case "kill":
+             return !tU || UU.killer === uU || UU.victim === uU;
+           case "death":
+             return !tU || UU.victim === uU;
+           case "bed":
+             return !tU || UU.breaker === uU || UU.team === FU;
+           case "feed":
+ ... (89 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L21-L24` → after: `L461-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L461-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L461-L552) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L21-L24)

```diff
-           const yU = null !== (oU = this.marks.get(UU)) && void 0 !== oU ? oU : DU.marks.get(UU);
-           return void 0 === yU ? [] : [
-             [UU, yU]
-           ]
+           throw this.opening.delete(aU), null === (pU = this.scanning.get(aU)) || void 0 === pU || pU.abort(), this.showSettled(), dU
+         }
+         this.opening.delete(aU);
+         const nU = this.replayId(),
+           NU = this.playbackMark();
+         null !== nU && aU > (null !== (FU = null === (tU = this.settled) || void 0 === tU ? void 0 : tU.open) && void 0 !== FU ? FU : this.shownOpen) && (this.settled = {
+           open: aU,
+           replayId: nU,
+           scan: gU,
+           openedMark: NU
+         }), this.showSettled()
+       }
+       noteCrop(UU, uU, FU) {
+         var tU;
+         const aU = (null === (tU = this.shown) || void 0 === tU ? void 0 : tU.replayId) === UU ? this.shown : null;
+         this.crop = aU && {
+ ... (76 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L27-L77` → after: `L555-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L555-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L555-L569) · [Before (L27-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L27-L77)

```diff
-     }
-     const DU = new RU;
- 
-     function VU(UU) {
-       DU.mark(UU)
-     }
-   },
-   10733: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       importClientLoad: () => TU,
-       loadWasmPlay: () => pU,
-       loadWasmPlayAhead: () => mU,
-       loadWasmPreviews: () => CU
-     });
-     var qU = yU(5001),
-       RU = yU(3403),
- ... (35 more removed lines; see GitHub link above)
+     }((async function(UU, uU) {
+       var tU;
+       if (UU.byteLength > (null !== (tU = (0, gU.e)().maxBytes) && void 0 !== tU ? tU : 1 / 0)) return null;
+       const aU = UU.slice(),
+         pU = await FU.e(262).then((() => FU(44941)));
+       if (uU.aborted) return null;
+       const nU = new pU.default;
+       return new Promise(((UU, FU) => {
+         uU.addEventListener("abort", (() => {
+           nU.terminate(), UU(null)
+         })), nU.onmessage = uU => {
+           nU.terminate(), UU(uU.data)
+         }, nU.onerror = UU => {
+           nU.terminate(), FU(new Error(`Reading the replay's moments failed: ${UU.message}`))
+         }, nU.postMessage(aU, [aU.buffer])
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L79-L84` → after: `L571-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L571-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/190.js#L571-L893) · [Before (L79-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/190.js#L79-L84)

```diff
-     }
- 
-     function CU() {
-       return hU().then((UU => {
-         UU.startWasmPreviews(), UU.prefetchWasmPreviews()
-       }))
+     }), (() => {
+       var UU, uU;
+       return null !== (UU = null === (uU = aU.gameBridge.latest("replay")) || void 0 === uU ? void 0 : uU.id) && void 0 !== UU ? UU : null
+     }), (() => {
+       var UU, uU;
+       return null !== (UU = null === (uU = aU.gameBridge.latest("replayEdits")) || void 0 === uU ? void 0 : uU.playbackMark) && void 0 !== UU ? UU : null
+     }));
+ 
+     function oU(UU, uU) {
+       return AU.open(UU, (() => (0, gU.e)().open(UU, uU)))
+     }
+ 
+     function WU(UU, uU, FU) {
+       AU.noteCrop(UU, uU, FU)
+     }
+ 
+ ... (307 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L4-L6)

```diff
-   10780: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       pageBody: () => qU
+   36719: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU,
+       g: () => pU,
+       k: () => NU,
+       l: () => dU,
+       p: () => nU
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L9-L16` → after: `L876-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L876-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L876-L881) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L9-L16)

```diff
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L18-L19` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L883-L888) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L18-L19)

```diff
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L21-L22` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L890-L891) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L21-L22)

```diff
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
+         min: 5,
+         max: 10
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L24-L25` → after: `L893-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L893-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L893-L898) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L24-L25)

```diff
-         question: "What do the Bedwars generators do?",
-         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
+         min: 11,
+         max: 15
+       }],
+       "Iron Enchanting Table": [{
+         min: 5,
+         max: 10
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L27-L28` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L900-L901) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L27-L28)

```diff
-         question: "What modes can I play in Bloxd Bedwars?",
-         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
+         min: 11,
+         max: 20
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L30-L31` → after: `L903-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L903-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L903-L908) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L30-L31)

```diff
-         question: "What are match modifiers?",
-         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
+         min: 21,
+         max: 30
+       }],
+       "Gold Enchanting Table": [{
+         min: 20,
+         max: 30
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L33-L34` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L910-L911) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L33-L34)

```diff
-         question: "Can I attack my teammates?",
-         answer: "No, you can't attack players on your own team."
+         min: 31,
+         max: 40
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L36-L37` → after: `L913-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L913-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L913-L918) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L36-L37)

```diff
-         question: "How many Bedwars maps are there?",
-         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+         min: 41,
+         max: 50
+       }],
+       "Diamond Enchanting Table": [{
+         min: 40,
+         max: 50
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L39-L40` → after: `L920-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/191.js#L920-L924) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/191.js#L39-L40)

```diff
-         question: "What's the difference between Bedwars and Lucky Bedwars?",
-         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
+         min: 50,
+         max: 70
+       }, {
+         min: 71,
+         max: 80
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/192.js#L4-L34) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10783: (UU, oU, yU) => {
+   10974: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU,
+       f: () => pU
+     });
+     var tU = FU(209);
+     class aU {
+       constructor() {
+         this.marks = new Map, this.fromTap = !1
+       }
+       mark(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(UU) || this.marks.set(UU, uU)
+       }
+       marked() {
+         return tU.R.flatMap((UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/192.js#L36-L39) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/192.js#L6)

```diff
-       pageBody: () => qU
+       importClientLoad: () => oU,
+       loadWasmPlay: () => xU,
+       loadWasmPlayAhead: () => LU,
+       loadWasmPreviews: () => eU
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L32` → after: `L41-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L41-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/192.js#L41-L84) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/192.js#L8-L32)

```diff
-     const qU = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
-       }, {
- ... (9 more removed lines; see GitHub link above)
+     var tU = FU(5144),
+       aU = FU(3472),
+       gU = FU(2756),
+       pU = FU(6175),
+       nU = FU(5548),
+       NU = FU(6205),
+       dU = FU(10974);
+     let AU = null;
+ 
+     function oU() {
+       return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
+     }
+ 
+     function WU() {
+       return Promise.all([FU.e(95), FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(241), FU.e(188), FU.e(268), FU.e(114), FU.e(255), FU.e(271), FU.e(83)]).then((() => FU(44511)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10792: (UU, oU, yU) => {
+   11007: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L30-L31)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L33-L34)

```diff
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/193.js#L36-L40) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/193.js#L36-L37)

```diff
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   10799: (UU, oU, yU) => {
+   11013: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/194.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/194.js#L30-L34)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
-       }, {
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   10805: (UU, oU, yU) => {
+   11016: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/195.js#L33-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/195.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10812: (UU, oU, yU) => {
+   11018: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/196.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/196.js#L33-L37)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   10820: (UU, oU, yU) => {
+   11024: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L33-L40` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/197.js#L33-L34) · [Before (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/197.js#L33-L40)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10827: (UU, oU, yU) => {
+   11029: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/198.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/198.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```
