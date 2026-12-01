# Changed — Bundle Modifications Report (Part 014 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `14 / 77` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 43. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8167-L8179` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L721-L723) · [Before (L8167-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8167-L8179)

```diff
-       prepare(CC) {
-         const DC = CC.animationRatio || 1;
-         ZD(this.renderable._worldCenter, CC, jD), this.preparedTarget = this.target, this.draws.length = 0;
-         let lC = 0;
-         for (const oC of this.systems.values()) {
-           const CC = oC.system;
-           if (!CC.animateIfActive(DC)) continue;
-           if (CC.ring.takeUploads(oC.upload), !CC.hasLiveParticles() || 0 === oC.pipelines.length) continue;
-           oC.writeUniforms(this.warnOnce), oC.bind();
-           const aC = 64 * oC.frameIndex;
-           oC.count = CC.ring.drawCount(), BL(CC, this.frameData, this.frameBits, aC), lC = Math.max(lC, aC + 64), this.draws.push(oC)
-         }
-         lC > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, lC)
+       viewBuffer(FF) {
+         let jF = this.viewBuffers.get(FF.index);
+         return jF || (jF = this.viewBytes(FF).then((FF => new((0, vj.c)().oq)(this.CZ.Gl(), FF, !1))), this.viewBuffers.set(FF.index, jF)), jF
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8181-L8186` → after: `L725-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L725-L733) · [Before (L8181-L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8181-L8186)

```diff
-       draw(CC) {
-         let DC = 0,
-           lC = null;
-         for (const oC of this.draws) {
-           CC.setBindGroup(1, oC.bindGroup), CC.setBindGroup(2, this.frameBindGroup, [256 * oC.frameIndex]);
-           for (const aC of oC.pipelines) aC !== lC && (CC.setPipeline(aC), lC = aC), CC.draw(4, oC.count), DC++
+       vertexBuffer(FF, jF) {
+         const {
+           kind: pF,
+           data: HF
+         } = jF, oF = `${FF.index}:${pF}`;
+         let vF = this.vertexBuffers.get(oF);
+         if (!vF) {
+           const WF = FF.bufferView;
+           vF = WF ? this.viewBuffer(WF).then((FF => this.layoutVertexBuffer(FF, jF))) : Promise.resolve(HF).then((FF => new((0, vj.c)().VertexBuffer)(this.CZ.Gl(), FF, pF, !1))), this.vertexBuffers.set(oF, vF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8190-L8194` → after: `L737-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L737-L747) · [Before (L8190-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8190-L8194)

```diff
-       bindTarget(CC) {
-         this.target = CC;
-         const DC = `${CC._colorFormat}|${CC._depthStencilFormat}|${CC._depthCompare}|${CC._sampleCount}`;
-         let lC = this.pipelines.get(DC);
-         lC || (lC = new Map, this.pipelines.set(DC, lC)), this.targetPipelines = lC
+       layoutVertexBuffer(FF, jF) {
+         let {
+           kind: pF,
+           offset: HF,
+           stride: oF,
+           components: vF,
+           glType: WF,
+           isNormalized: tF
+         } = jF;
+         const KF = this.CZ.Gl();
+         return new((0, vj.c)().VertexBuffer)(KF, FF, pF, !1, void 0, oF, void 0, HF, vF, WF, tF, !0, void 0, !0)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8196-L8213` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L749-L752) · [Before (L8196-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8196-L8213)

```diff
-       pipelineFor(CC) {
-         var DC;
-         const lC = this.targetPipelines,
-           oC = lC.get(CC);
-         if (void 0 !== oC) return oC;
-         lC.set(CC, null);
-         const aC = this.target,
-           PC = CC === mC.d,
-           AC = null !== (DC = aC._depthCompare) && void 0 !== DC ? DC : uD,
-           {
-             device: KC
-           } = this;
-         return KC.createRenderPipelineAsync({
-           label: `particles-${CC}`,
-           layout: this.pipelineLayout,
-           vertex: {
- ... (2 more removed lines; see GitHub link above)
+       load(FF, jF, pF) {
+         const HF = (0, Wj.h)(pF),
+           oF = FF => {
+             HF || (pF._delayInfo = pF._delayInfo || [], -1 === pF._delayInfo.indexOf(FF) && pF._delayInfo.push(FF))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8215-L8219` → after: `L754-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L754-L763) · [Before (L8215-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8215-L8219)

```diff
-           fragment: XD({
-             module: this.module,
-             entryPoint: "mainFragment",
-             constants: {
-               MULTIPLY_PASS: PC ? 1 : 0
+           vF = jF.draco;
+         if (vF) {
+           for (const FF in vF.attributeIds) oF(FF);
+           let WF = this.dracoGeometry.get(vF.bufferView.index);
+           return WF || (WF = this.viewBytes(vF.bufferView).then((async () => {
+             let oF;
+             try {
+               oF = await VF(jF, this.decode)
+             } catch (KF) {
+               throw new LF.l(`${FF}: ${KF instanceof Error?KF.message:String(KF)}`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8221-L8246` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L765-L772) · [Before (L8221-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8221-L8246)

```diff
-           }, aC, PD((0, mC.l)(CC))),
-           primitive: {
-             topology: "triangle-strip",
-             cullMode: "none"
-           },
-           depthStencil: aC._depthStencilFormat ? {
-             format: aC._depthStencilFormat,
-             depthCompare: AC,
-             depthWriteEnabled: !1
-           } : void 0,
-           multisample: {
-             count: aC._sampleCount
-           }
-         }).then((DC => {
-           lC.set(CC, DC)
-         }), (DC => {
- ... (10 more removed lines; see GitHub link above)
+             const vF = eF(jF, oF);
+             if (HF) return vF;
+             const WF = Kj(jF.position),
+               tF = new((0, vj.c)().MirroredGeometry)(pF.name, this.CZ);
+             WF && (tF._boundingInfo = WF, tF.useBoundingInfoFromGeometry = !0), vF.indexData && tF.setIndices(vF.indexData);
+             for (const FF of vF.vertexAttributes) tF.setVerticesBuffer(this.layoutVertexBuffer(FF.data, FF), vF.vertexCount);
+             return tF.link(vF), tF
+           })), this.dracoGeometry.set(vF.bufferView.index, WF)), WF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8248-L8255` → after: `L774-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L774-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L774-L794) · [Before (L8248-L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8248-L8255)

```diff
-         return DC
-       }
-       createFrameBuffer() {
-         return this.device.createBuffer({
-           label: "particles-frames",
-           size: this.frameData.byteLength,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         })
+         const WF = [],
+           tF = AF(jF);
+         if (HF) return pF.isUnIndexed = !tF.indexData, pF.hasVertexAlpha = (0, tj.e)(jF), Promise.resolve(tF);
+         const KF = new((0, vj.c)().MirroredGeometry)(pF.name, this.CZ),
+           {
+             indexData: zF
+           } = tF;
+         zF ? WF.push(this.viewBytes(jF.indices.bufferView).then((() => {
+           KF.setIndices(zF)
+         }))) : pF.isUnIndexed = !0;
+         for (const [CF, {
+             kind: qF,
+             accessor: gF
+           }] of jF.attributes.entries()) oF(qF), WF.push(this.vertexBuffer(gF, tF.vertexAttributes[CF]).then((FF => {
+           if ("position" === FF.getKind()) {
+             const FF = Kj(gF);
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8257-L8268` → after: `L796-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L796-L815) · [Before (L8257-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8257-L8268)

```diff
-       createFrameBindGroup() {
-         return this.device.createBindGroup({
-           label: "particles-frames",
-           layout: this.frameLayout,
-           entries: [{
-             binding: 0,
-             resource: {
-               buffer: this.frameBuffer,
-               size: 32
-             }
-           }]
-         })
+     }
+     var qj, gj = pF(39590),
+       ij = pF(39408),
+       lj = pF(40224),
+       sj = pF(39499),
+       Zj = pF(39570),
+       yj = pF(2511),
+       Jj = pF(39538);
+ 
+     function Rj(FF, jF) {
+       FF.metadata = FF.metadata || {};
+       const pF = FF._internalMetadata = FF._internalMetadata || {},
+         HF = pF.hV = pF.hV || {};
+       (HF.pointers = HF.pointers || []).push(jF)
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8272-L8275` → after: `L823-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L823-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L823-L833) · [Before (L8272-L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8272-L8275)

```diff
-       constructor(CC, DC, lC, oC, aC) {
-         this.lite = CC, this.canvas = DC, this.info = lC, this.resources = aC, this.FaC = !1, this.needPOTTextures = !1, this.dCC = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
-           reset: () => {
-             this.lastFrameTime = null
+       constructor(FF, jF) {
+         if (this.CZ = FF, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, jF) {
+           const jF = FF.Gl(),
+             pF = FF.aE.add((() => {
+               this.dispose()
+             })),
+             HF = jF.el.add((() => {
+               for (const FF of [...this.geometries, ...this.meshes, ...this.textures]) FF._rebuild()
+             }));
+           this.release = () => {
+             FF.aE.remove(pF), jF.el.remove(HF)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8282-L8292` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L837-L838) · [Before (L8282-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8282-L8292)

```diff
-       getCaps() {
-         return this.caps
-       }
-       detach() {
-         this.lite = null
-       }
-       rebind(CC) {
-         this.lite = CC, (0, JC.p)(CC, this.renderWidth, this.renderHeight)
-       }
-       getRenderWidth() {
-         return this.renderWidth
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8294-L8319` → after: `L840-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L840-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L840-L847) · [Before (L8294-L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8294-L8319)

```diff
-       getRenderHeight() {
-         return this.renderHeight
-       }
-       getHardwareScalingLevel() {
-         return 1
-       }
-       setSize(CC, DC) {
-         if (this.renderWidth === CC && this.renderHeight === DC) return !1;
-         const lC = this.renderWidth,
-           oC = this.renderHeight;
-         this.renderWidth = CC, this.renderHeight = DC;
-         const aC = this.lite;
-         if (null === aC) return !0;
-         try {
-           (0, JC.p)(aC, CC, DC)
-         } catch (PC) {
- ... (10 more removed lines; see GitHub link above)
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const FF of this.meshes) this.CZ.ZvF(FF);
+           for (const FF of this.materials) this.CZ.addMaterial(FF);
+           for (const FF of this.geometries) this.CZ.addGeometry(FF);
+           for (const FF of this.transformNodes) this.CZ.addTransformNode(FF);
+           for (const FF of this.textures) this.CZ.addTexture(FF)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8327-L8341` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L850) · [Before (L8327-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8327-L8341)

```diff
-       getInfo() {
-         return this.info
-       }
-       uZ() {
-         const CC = performance.now();
-         this.deltaTime = null === this.lastFrameTime ? 0 : CC - this.lastFrameTime, this.lastFrameTime = CC
-       }
-       getDeltaTime() {
-         return this.deltaTime
-       }
-       createCanvas(CC, DC) {
-         const lC = document.createElement("canvas");
-         return lC.width = CC, lC.height = DC, lC
-       }
-       eCC(CC, DC) {
+       dispose() {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8343-L8346` → after: `L852-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L852-L856) · [Before (L8343-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8343-L8346)

```diff
-         return null !== (lC = this.resources.eCC.get(CC)) && void 0 !== lC ? lC : new hD(this.resources, CC, DC)
-       }
-       atlasArrays(CC) {
-         return this.resources.atlasArrays(CC)
+         for (const jF of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const FF of jF.slice()) FF.dispose();
+           jF.length = 0
+         }
+         null === (FF = this.release) || void 0 === FF || FF.call(this), this.release = null
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8350-L8351` → after: `L860-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L860-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L860-L872) · [Before (L8350-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8350-L8351)

```diff
-       constructor() {
-         this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
+       constructor(FF, jF, pF, HF, oF, vF, WF) {
+         this.asset = FF, this.CZ = jF, this.tree = pF, this.geometryData = oF, this.materials = vF, this.lite = WF, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = HF ? pF : null
+       }
+       create(FF) {
+         if (this.lite) return FF();
+         const jF = this.CZ;
+         jF._blockEntityCollection = !!this.container;
+         try {
+           const jF = FF();
+           return this.container && (jF._parentContainer = this.container), jF
+         } finally {
+           jF._blockEntityCollection = !1
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8353-L8357` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L874-L875) · [Before (L8353-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8353-L8357)

```diff
-       copyFromView(CC) {
-         this.fov = CC.fov, this.nearPlane = CC.near, this.farPlane = CC.far;
-         const DC = CC.worldMatrix;
-         for (let lC = 0; lC < 16; lC++)
-           if (this.worldMatrix[lC] !== DC[lC]) return this.worldMatrix.set(DC), void this.worldMatrixVersion++
+       node(FF, jF) {
+         return this.create((() => this.lite ? jF ? (0, lj.h)(this.lite, FF) : (0, lj.w)(this.lite, FF) : jF ? new((0, vj.c)().Mesh)(FF, this.CZ) : new((0, vj.c)().TransformNode)(FF, this.CZ)))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8359-L8362` → after: `L877-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L877-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L877-L889) · [Before (L8359-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8359-L8362)

```diff
-     }
-     class IL {
-       constructor(CC, DC, lC, oC) {
-         this.canvas = DC, this.options = lC, this.xoC = void 0, this.backendName = "WebGPU (Lite)", this.CDC = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new ML, this.lastFrameTime = 0, this.engine = void 0, this.mr = void 0 … [truncated]
+       async load() {
+         var FF;
+         this.asset.model.json.nodes && this.createRoot();
+         const jF = this.lite ? null : this.CZ,
+           pF = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.blockMaterialDirtyMechanism) && void 0 !== FF && FF;
+         let HF;
+         jF && (jF.blockMaterialDirtyMechanism = !0);
+         try {
+           HF = this.loadScene()
+         } finally {
+           null === jF || void 0 === jF || jF._forceBlockMaterialDirtyMechanism(pF)
+         }
+         await HF;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8364-L8373` → after: `L891-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L891-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L891-L902) · [Before (L8364-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8364-L8373)

```diff
-           resources: aC,
-           meshes: PC
-         } = CC;
-         this.resources = aC, this.particles = CC.particles, this.xoC = new dL(CC.engine, DC, oC, CC.device.limits, aC), (0, BC.D)({
-           eK: CC => {
-             TC(CC) && aC.textureSlot(CC)
-           },
-           loaded: CC => TC(CC) ? aC.textureLoaded(CC) : null,
-           canvasUpdated: (CC, DC, lC) => {
-             TC(CC) && aC.canvasUpdated(CC, DC, lC)
+           root: oF,
+           tree: vF
+         } = this;
+         oF && (oF.gR(!0), vF.meshes.push(oF), vF.rootNodes.push(oF));
+         for (const tF of this.asset.model.nodes) {
+           const FF = this.nodeObjects.get(tF.index);
+           FF && ["TransformNode", "LiteNode"].includes(FF.getClassName()) && vF.transformNodes.push(FF);
+           for (const jF of null !== (WF = this.nodePrimitives.get(tF.index)) && void 0 !== WF ? WF : []) {
+             var WF;
+             vF.meshes.push(jF);
+             const FF = jF.geometry;
+             FF && !vF.geometries.includes(FF) && vF.geometries.push(FF)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8375-L8381` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L904) · [Before (L8375-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8375-L8381)

```diff
-         }), this.CDC = PC.CDC, this.modelMeshes = PC.modelMeshes
-       }
-       get gpuDevice() {
-         return this.device
-       }
-       get deviceLost() {
-         return this.refusals.deviceLost
+         }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8383-L8384` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L906-L908) · [Before (L8383-L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8383-L8384)

```diff
-       get terrain() {
-         return this.liteTerrain
+       createRoot() {
+         const FF = this.node("__root__", !0);
+         this.root = FF, FF.gR(!1), this.CZ.useRightHandedSystem || hj(cF, FF)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8386-L8392` → after: `L910-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L910-L915) · [Before (L8386-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8386-L8392)

```diff
-       install(CC) {
-         this.engine = CC.engine, this.mr = CC.mr, this.sceneTask = CC.sceneTask, this.device = CC.device, this.liteTerrain = CC.terrain, this.meshes = CC.meshes, this.sunShadow = CC.sunShadow;
-         const DC = new HC(CC.device.lost);
-         this.refusals = DC, DC.deviceLost.then((() => {
-           var DC;
-           DC = CC.device, LD.add(DC)
-         })), CC.mr.camera = this.camera
+       loadScene() {
+         const FF = [];
+         for (const jF of this.asset.model.rootNodes) FF.push(this.loadNode(this.asset.model.nodes[jF], (FF => {
+           FF.parent = this.root
+         })));
+         return FF.push(Promise.resolve()), Promise.all(FF).then((() => {}))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8394-L8431` → after: `L917-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L917-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L917-L939) · [Before (L8394-L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8394-L8431)

```diff
-       async rebuild() {
-         var CC, DC, lC, oC, aC;
-         const PC = await FL();
-         this.halted = !0, this.liteTerrain.retire(), null === (CC = this.sunShadow) || void 0 === CC || CC.dispose(), this.xoC.detach();
-         try {
-           (0, OC.e)(this.engine)
-         } catch (bC) {
-           console.warn("Lite: disposing the lost device's engine threw", bC)
-         }
-         const AC = {
-             width: this.xoC.renderWidth,
-             height: this.xoC.renderHeight
-           },
-           KC = await JL(this.canvas, this.options, AC, PC),
-           LC = ED(KC),
-           vC = OL(LC);
- ... (22 more removed lines; see GitHub link above)
+       loadNode(FF, jF) {
+         const pF = `/nodes/${FF.index}`,
+           HF = [],
+           oF = oF => {
+             if (Rj(oF, pF), hj(FF, oF), FF.hasCamera && !this.CZ.useRightHandedSystem) {
+               const {
+                 Xq: FF
+               } = oF;
+               FF.set(-1, FF.y, FF.z)
+             }
+             for (const jF of FF.children) HF.push(this.loadNode(this.asset.model.nodes[jF], (FF => {
+               FF.parent = oF
+             })));
+             (pF => {
+               Dj(pF, FF.extras), jF(pF)
+             })(oF)
+ ... (7 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8433-L8438` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L941-L944) · [Before (L8433-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8433-L8438)

```diff
-       }
-       whenTerrainDrawn() {
-         return new Promise(((CC, DC) => {
-           this.firstTerrain = {
-             drawn: CC,
-             failed: DC
+         return Promise.all(HF).then((() => {
+           for (const pF of null !== (jF = this.nodePrimitives.get(FF.index)) && void 0 !== jF ? jF : []) {
+             var jF;
+             zj(pF)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8442-L8447` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L949-L967) · [Before (L8442-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8442-L8447)

```diff
-       get castsEntitySunShadows() {
-         var CC, DC;
-         return null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.tracesEntities) && void 0 !== CC && CC
-       }
-       get sampleCount() {
-         return this.engine.msaaSamples
+       loadMesh(FF, jF, pF, HF) {
+         const oF = [],
+           vF = wF(jF);
+         if (1 === pF.primitives.length) {
+           const HF = pF.primitives[0];
+           oF.push(this.loadPrimitive(`${FF}/primitives/${HF.index}`, vF, HF, (FF => {
+             this.nodeObjects.set(jF.index, FF), this.nodePrimitives.set(jF.index, [FF])
+           })))
+         } else {
+           const HF = this.node(vF, !1);
+           this.nodeObjects.set(jF.index, HF);
+           const WF = [];
+           this.nodePrimitives.set(jF.index, WF);
+           for (const jF of pF.primitives) oF.push(this.loadPrimitive(`${FF}/primitives/${jF.index}`, `${vF}_primitive${jF.index}`, jF, (FF => {
+             FF.parent = HF, WF.push(FF)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8449-L8453` → after: `L969-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L969-L983) · [Before (L8449-L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8449-L8453)

```diff
-       attach(CC) {
-         this.wc = CC, this.modelMeshes.attach(CC.model, CC.sceneMirror);
-         const DC = CC.mr;
-         this.setClearColour(DC.clearColor.r, DC.clearColor.g, DC.clearColor.b), DC.draw = () => {
-           this.drawFrame(CC, DC)
+       loadPrimitive(FF, jF, pF, HF) {
+         const oF = [],
+           vF = this.node(jF, !0);
+         if (vF.sideOrientation = this.CZ.useRightHandedSystem ? sj.c.CounterClockWiseSideOrientation : sj.c.ClockWiseSideOrientation, oF.push(this.geometryData.load(FF, pF, vF).then((FF => {
+             if ((0, Wj.h)(vF)) {
+               var jF, pF;
+               const HF = FF;
+               vF.replaceModel(HF, Int32Array.of(0, null !== (jF = null === (pF = HF.indexData) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : HF.vertexCount, 0, HF.vertexCount))
+             } else this.create((() => (FF.applyToMesh(vF), FF)))
+           }))), this.materials) {
+           const FF = 0 === pF.mode ? sj.c.PointListDrawMode : sj.c.TriangleFillMode,
+             jF = null === pF.material ? null : this.asset.model.materials[pF.material];
+           oF.push(this.loadMaterial(jF, FF, (FF => {
+             vF.material = FF
+           })))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8456-L8457` → after: `L987-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L987-L991) · [Before (L8456-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8456-L8457)

```diff
-       get Rc() {
-         return !this.refusals.lost && !this.halted
+       loadMaterial(FF, jF, pF) {
+         var HF;
+         const oF = `${null!==(HF=null===FF||void 0===FF?void 0:FF.index)&&void 0!==HF?HF:"default"}:${jF}`;
+         let vF = this.materialData.get(oF);
+         return vF || (vF = this.createMaterial(FF, jF), this.materialData.set(oF, vF)), pF(vF.material), vF.promise
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8459-L8464` → after: `L993-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L993-L1019) · [Before (L8459-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8459-L8464)

```diff
-       render(CC) {
-         if (this.Rc) {
-           try {
-             this.xoC.uZ(), CC.mr.render()
-           } catch (DC) {
-             throw this.refusals.frameFailed(DC), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(DC), this.firstTerrain = null), DC
+       createMaterial(FF, jF) {
+         const pF = FF ? FF.name || `material${FF.index}` : "__GLTFLoader._default",
+           {
+             style: HF,
+             unlit: oF
+           } = this.materials;
+         let vF;
+         const WF = this.create((() => {
+           const WF = (0, Jj.d)({
+             name: pF,
+             CZ: this.CZ,
+             sets: {
+               ...(0, tj.b)(this.asset, FF, HF, oF),
+               fillMode: jF
+             },
+             unrendered: !0
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8466` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1021) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8466)

```diff
-           this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
+           Dj(WF, FF.extras), Rj(WF, jF)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8468-L8494` → after: `L1023-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1023-L1025) · [Before (L8468-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8468-L8494)

```diff
-       }
-       lastFrameDrawCalls() {
-         return this.engine.drawCallCount
-       }
-       describePendingWork() {
-         var CC, DC, lC, oC;
-         const aC = [...this.particles.describePendingWork(), ...null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.describePendingWork()) && void 0 !== CC ? CC : []],
-           PC = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (lC = this.terrain.sceneDepth) && void 0 !== lC && lC.compiling ? 1 : 0) + (null !== (oC = this.terrain.shadowMask) && void 0 !== oC && oC.compiling ? 1 : 0);
-         PC > 0 && aC.push(`${PC} Lite pipelines compiling`);
-         const AC = this.terrain.buffersAwaitingVerdict;
-         AC > 0 && aC.push(`${AC} Lite terrain buffers awaiting their out-of-memory verdict`);
-         const KC = this.resources.texturesLoading;
-         return KC > 0 && aC.push(`${KC} Lite textures loading`), aC
-       }
-       prepareTexture(CC) {
-         return null !== this.resources.boundTexture(CC) || this.resources.textureFailed(CC)
- ... (11 more removed lines; see GitHub link above)
+         return this.tree.materials.push(WF), {
+           material: WF,
+           promise: tF
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8504-L8510` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1030-L1031) · [Before (L8504-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8504-L8510)

```diff
-     function eL(CC) {
-       const DC = {};
-       for (const lC in CC.limits) {
-         const oC = CC.limits[lC];
-         "number" === typeof oC && (DC[lC] = oC)
-       }
-       return DC
+     function Yj() {
+       gj.e.dracoDecodes = bF.decodes, gj.e.dracoWorkersStarted = bF.workersStarted, gj.e.dracoMostWorkers = bF.mostWorkers
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8512-L8524` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1033) · [Before (L8512-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8512-L8524)

```diff
-     const qL = "WebGPU device lost while Lite was starting";
-     async function tL(CC, DC) {
-       const lC = await FL(),
-         oC = lC.info,
-         aC = {
-           vendor: (null === oC || void 0 === oC ? void 0 : oC.vendor) || "unknown vendor",
-           renderer: (null === oC || void 0 === oC ? void 0 : oC.architecture) || "unknown renderer",
-           version: (null === oC || void 0 === oC ? void 0 : oC.description) || "unknown version"
-         };
-       CC.style.background = "black";
-       const PC = await JL(CC, DC, DC.bufferSize, lC),
-         AC = ED(PC),
-         KC = OL(AC);
+     async function Xj(FF, jF, pF, oF, vF) {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8526-L8539` → after: `L1035-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1035-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1035-L1044) · [Before (L8526-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8526-L8539)

```diff
-         const lC = new IL(await VL(PC, AC, DC, null), CC, DC, aC),
-           oC = KC();
-         if (null !== oC) {
-           const {
-             reason: CC,
-             message: DC
-           } = oC;
-           throw Object.assign(new Error(`${qL} (${CC}): ${DC}`), {
-             fallbackReason: qL
-           })
-         }
-         return lC
-       } catch (LC) {
-         throw AC.destroy(), null === KC() ? LC : (0, oK.h)(LC, "device")
+         return await async function(FF, jF, pF, oF, vF, WF) {
+           var tF;
+           let KF;
+           const zF = null === (tF = (0, yj.g)()) || void 0 === tF ? void 0 : tF.mq,
+             CF = null !== zF && void 0 !== zF && zF.Zs && jF === zF.TE() ? zF : null,
+             qF = vF && !CF;
+           return await oj(FF, jF, pF, oF, HF.b, (FF => (KF = new bj(jF, qF), new Oj(FF, jF, KF, qF, new Cj(jF, oF), WF, CF).load())), !vF), KF
+         }(FF, jF, pF, IF, oF, vF)
+       } finally {
+         Yj()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8552-L8558` → after: `L1049-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1049-L1051) · [Before (L8552-L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8552-L8558)

```diff
-         aC = await (0, JC.f)(CC, {
-           msaaSamples: DC.poC ? 4 : 1,
-           requiredLimits: eL(oC),
-           alphaMode: "premultiplied"
-         })
-       } catch (AC) {
-         throw (0, oK.h)(AC, "#47" === (null === (PC = AC) || void 0 === PC ? void 0 : PC.message) ? "no_adapter" : "device")
+         return await oj(FF, jF, pF, IF, HF.b, (FF => oF(FF, new Cj(jF, IF))))
+       } finally {
+         Yj()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8570-L8582` → after: `L1054-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1054-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1054-L1068) · [Before (L8570-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8570-L8582)

```diff
-     async function VL(CC, DC, lC, oC) {
-       var aC, PC;
-       let {
-         sceneDepth: AC,
-         sunShadow: KC
-       } = lC;
-       const LC = (0, VC.b)(CC),
-         vC = null !== (aC = null === oC || void 0 === oC ? void 0 : oC.resources) && void 0 !== aC ? aC : new CK(CC, DC),
-         bC = new lL(DC),
-         cC = new eA(DC, vC, (CC => function(CC, DC) {
-           for (const oC of xD(CC)) {
-             var lC;
-             if (oC._targetSignature === DC) return null !== (lC = oC._sceneBG) && void 0 !== lC ? lC : null
+     qj = tF, yF || (yF = {
+       scriptUrl: new URL(qj.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(qj.wasmBinaryUrl, location.href).href
+     })
+   },
+   38235: FF => {
+     FF.exports = function(FF, jF, pF, HF) {
+       var oF = self || window;
+       try {
+         try {
+           var vF;
+           try {
+             vF = new oF.Blob([FF])
+           } catch (zF) {
+             (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8584-L8606` → after: `L1070-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1070-L1079) · [Before (L8584-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8584-L8606)

```diff
-           return null
-         }(LC, CC)), null === oC || void 0 === oC ? void 0 : oC.CDC, null === oC || void 0 === oC ? void 0 : oC.modelMeshes),
-         hC = null !== (PC = null === oC || void 0 === oC ? void 0 : oC.particles) && void 0 !== PC ? PC : new TL(DC, vC);
-       for (const rC of function(CC, DC, lC) {
-           return [DC.opaqueRenderable, CC.opaqueRenderable, CC.skyLastRenderable, lC.renderable, DC.transparentRenderable, CC.transparentRenderable, CC.frontRenderable]
-         }(cC, bC, hC)) RD(LC, rC);
-       const kC = function(CC) {
-         for (const DC of xD(CC))
-           if ("mr" === DC.name) return DC;
-         throw new Error("Lite: the scene has no render task named scene")
-       }(LC);
-       AC && bC.installSceneDepth(kC, CC);
-       const QC = KC ? new EL(DC, KC.entities) : null;
-       return bC.sunShadow = QC, QC && null !== KC && void 0 !== KC && KC.entities && (bC.shadowMask = new IK(DC, kC, CC, bC)), cC.sunShadow = QC, await (0, VC.d)(LC), {
-         engine: CC,
-         mr: LC,
- ... (7 more removed lines; see GitHub link above)
+           var WF = oF.URL || oF.webkitURL,
+             tF = WF.createObjectURL(vF),
+             KF = new oF[jF](tF, pF);
+           return WF.revokeObjectURL(tF), KF
+         } catch (zF) {
+           return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
+         }
+       } catch (zF) {
+         if (!HF) throw Error("Inline worker is not supported");
+         return new oF[jF](HF, pF)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8610-L8700` → after: `L1083-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L1083-L1087) · [Before (L8610-L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8610-L8700)

```diff
-   38342: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => aC,
-       d: () => oC,
-       e: () => hC,
-       g: () => bC,
-       h: () => yC,
-       j: () => PC,
-       l: () => KC,
-       p: () => LC,
-       r: () => AC,
-       t: () => rC,
-       v: () => kC,
-       x: () => QC
-     });
-     const oC = 3,
- ... (75 more removed lines; see GitHub link above)
+   54936: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   },
+   54932: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L16)

```diff
-   38369: (CC, DC, lC) => {
-     function oC(CC) {
-       return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
-     }
-     lC.d(DC, {
-       b: () => aC,
-       d: () => LC,
-       e: () => bC,
-       f: () => KC,
-       j: () => AC,
-       l: () => vC,
-       o: () => oC,
-       r: () => PC
+   54938: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L18-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/254.js#L8-L9) · [Before (L18-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/254.js#L18-L79)

```diff
-     const aC = "https://discord.gg/playbloxd";
- 
-     function PC(CC, DC) {
-       return "download" === CC ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${CC}Title`,
-         help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var HF = pF(38235),
+       oF = pF.n(HF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L82-L90` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/254.js#L12) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/254.js#L82-L90)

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
+       return oF()('/*! For license information please see pvr3rl.procGen.worker.dff27eab.worker.js.LICENSE.txt */\n(()=>{var FF={52:FF=>{const jF="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,pF=()=>jF.now(),HF=FF=>FF===1/0||(FF= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L92-L103` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/254.js#L14-L35) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/254.js#L92-L103)

```diff
- 
-     function bC(CC, DC, lC) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: CC.reason
-         },
-         discordLink: null === CC.name,
-         confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+   },
+   38235: FF => {
+     FF.exports = function(FF, jF, pF, HF) {
+       var oF = self || window;
+       try {
+         try {
+           var vF;
+           try {
+             vF = new oF.Blob([FF])
+           } catch (zF) {
+             (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
+           }
+           var WF = oF.URL || oF.webkitURL,
+             tF = WF.createObjectURL(vF),
+             KF = new oF[jF](tF, pF);
+           return WF.revokeObjectURL(tF), KF
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   38388: (CC, DC, lC) => {
+   54951: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L6)

```diff
-       CreateCustomLobby: () => ZC
+       default: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L9) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L34)

```diff
-     lC(38397);
-     var oC = lC(5671),
-       aC = lC(81),
-       PC = lC(1929),
-       AC = lC(1214),
-       KC = lC.n(AC),
-       LC = lC(4563),
-       vC = lC(1237),
-       bC = lC(1321),
-       cC = lC(5641),
-       hC = lC(1700),
-       kC = lC(38404),
-       QC = lC(1312),
-       rC = lC(1557),
-       yC = lC(1763),
-       iC = lC(22),
- ... (11 more removed lines; see GitHub link above)
+     var HF = pF(38235),
+       oF = pF.n(HF);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L36-L503` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L11-L12) · [Before (L36-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L36-L503)

```diff
-     function ZC(CC) {
-       var DC, lC, AC, ZC;
-       let {
-         gameNameWithVariation: UC,
-         close: TC,
-         initialDefaultGamemode: dC
-       } = CC;
-       const {
-         t: MC
-       } = (0, QC.E)(), IC = (0, yC.useNavigatePreserveSearch)(), [eC, qC] = (0, aC.useState)("Enter"), [tC, FC] = (0, aC.useState)(""), JC = aC.useRef(null), OC = null === (DC = xC.d[UC]) || void 0 === DC ? void 0 : DC.showWorldsInsteadOfCustomLobbies, VC = OC ? 1 : null === (lC  … [truncated]
-       dC || (dC = "classic_creative" === UC || "classic_creativeFlat" === UC ? "creative" : "classic" === UC ? "peaceful" : "survival");
-       const mC = {
-         baseOptions: {
-           gameNameWithVariation: OC ? "classic" : UC,
-           name: "",
-           visibility: "unlisted"
- ... (452 more removed lines; see GitHub link above)
+     function vF() {
+       return oF()('(()=>{var FF={15:(FF,jF,pF)=>{FF.exports=pF.p+"static/media/bloxd_wasm_bg.6bf9cec4e2184b7506bb.wasm"},18:(FF,jF,pF)=>{FF.exports=pF.p+"static/media/bloxd_wasm_textures_bg.857244675ac349962c69.wasm"},12:(FF,jF,pF)=>{FF.exports=pF.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L506-L592` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L15-L24) · [Before (L506-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L506-L592)

```diff
-   38404: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => bC,
-       g: () => hC
-     });
-     var oC = lC(81),
-       aC = lC(1607),
-       PC = lC(1312),
-       AC = lC(1572),
-       KC = lC(5018),
-       LC = lC(6075),
-       vC = lC(1431);
- 
-     function bC(CC) {
-       let {
-         loading: DC,
- ... (71 more removed lines; see GitHub link above)
+   38235: FF => {
+     FF.exports = function(FF, jF, pF, HF) {
+       var oF = self || window;
+       try {
+         try {
+           var vF;
+           try {
+             vF = new oF.Blob([FF])
+           } catch (zF) {
+             (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L594-L702` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L26-L36) · [Before (L594-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L594-L702)

```diff
-         })]
-       })
-     }
- 
-     function hC(CC) {
-       let {
-         ownedSchematics: DC,
-         currentWorldSchematicId: lC,
-         onClose: oC
-       } = CC;
-       aC.NotificationProvider.showCustomPopup({
-         body: CC => (0, vC.jsx)(cC, {
-           ownedSchematics: DC,
-           currentWorldSchematicId: lC,
-           onClose: CC
-         }),
- ... (93 more removed lines; see GitHub link above)
+           var WF = oF.URL || oF.webkitURL,
+             tF = WF.createObjectURL(vF),
+             KF = new oF[jF](tF, pF);
+           return WF.revokeObjectURL(tF), KF
+         } catch (zF) {
+           return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
+         }
+       } catch (zF) {
+         if (!HF) throw Error("Inline worker is not supported");
+         return new oF[jF](HF, pF)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L704-L705` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/255.js#L38) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/255.js#L704-L705)

```diff
-   },
-   38397: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L65) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   38404: (CC, DC, lC) => {
+   38316: (FF, jF, pF) => {
+     function HF(FF, jF, pF) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, jF).getContext("2d", pF);
+       const HF = document.createElement("canvas");
+       return HF.width = FF, HF.height = jF, HF.getContext("2d", pF)
+     }
+ 
+     function oF(FF, jF) {
+       return FF.getContext("2d", jF)
+     }
+     pF.d(jF, {
+       e: () => oF,
+       f: () => HF
+     })
+   },
+   38563: (FF, jF, pF) => {
+ ... (46 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L7` → after: `L68-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L68-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L68-L83) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L7)

```diff
-       g: () => hC
+       g: () => ZF,
+       i: () => rF,
+       k: () => MF,
+       o: () => wF,
+       s: () => xF,
+       t: () => fF,
+       u: () => DF,
+       y: () => JF,
+       z: () => RF,
+       B: () => IF,
+       F: () => eF,
+       G: () => YF,
+       H: () => nF,
+       K: () => uF,
+       O: () => aF,
+       S: () => EF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L15` → after: `L85-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L85-L183) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L15)

```diff
-     var oC = lC(81),
-       aC = lC(1607),
-       PC = lC(1312),
-       AC = lC(1572),
-       KC = lC(5018),
-       LC = lC(6075),
-       vC = lC(1431);
+     var HF = pF(6064),
+       oF = pF(38551),
+       vF = (pF(38555), pF(4));
+     class WF {
+       constructor(FF, jF) {
+         this.memory = FF, this.access = jF, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.Nq = 0, this.u32 = new vF.j(0), this.f32 = new vF.f(0), this.u8 = new vF.d(0), this.dataView = new vF.i(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.Nq = this.access.Nq(), this.buffer = (0, vF.D)(this.memory()), this.u32 = new vF.j(this.buffer, this.ptr, this.Nq >>> 2), this.f32 = new vF.f(this.buffer, this.ptr, this.Nq >>> 2), this.u8 = new vF.d(this.buffer, this.ptr, this.Nq), this … [truncated]
+       }
+       ensureViews() {
+         (0, vF.D)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L18-L51` → after: `L186-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L186-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L186-L264) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L18-L51)

```diff
-       let {
-         loading: DC,
-         schematics: lC,
-         onSchematicPicked: oC,
-         selectedSchematicIdList: aC = [],
-         disableAutoExport: LC
-       } = CC;
-       const {
-         t: bC
-       } = (0, PC.E)();
-       return (0, vC.jsxs)("div", {
-         className: "SchematicList",
-         children: [DC && (0, vC.jsx)(AC.e, {}), !DC && 0 === lC.length && (0, vC.jsx)("div", {
-           className: "NoSchematicsText",
-           children: bC("worldBuilder:noSavedSchematic")
-         }), !DC && lC.map((CC => (0, vC.jsx)(KC.i, {
- ... (18 more removed lines; see GitHub link above)
+       if (0 === FF) return tF;
+       const jF = new vF.d(HF.Wb);
+       for (let pF = 0; pF < HF.Wb; pF++) jF[pF] = FF >>> 8 * pF & 255;
+       return jF
+     }
+     class zF {
+       constructor(FF, jF) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new WF(jF, {
+           ptr: () => FF.ig(),
+           Nq: () => FF.WWF(),
+           reserve: jF => FF.LWF(jF)
+         }), this.net = new WF(jF, {
+           ptr: () => FF.ZWF(),
+           Nq: () => FF.sWF(),
+           reserve: jF => FF.xWF(jF)
+         }), this.worker = new WF(jF, {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L55-L59` → after: `L269-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L269-L284) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L55-L59)

```diff
-       let {
-         ownedSchematics: DC,
-         currentWorldSchematicId: lC,
-         onClose: aC
-       } = CC;
+       return LF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, oF.h)(FF.error) : !dF.has(FF.site) && FF.error instanceof Error
+     }
+     const BF = "events",
+       AF = [],
+       UF = "debugLog",
+       eF = "terrainTextures",
+       GF = "sunShadowTextures",
+       SF = "joinWarm",
+       wF = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       cF = new TextDecoder;
+ 
+     function uF(FF, jF) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L61-L80` → after: `L286-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L286-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L286-L717) · [Before (L61-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L61-L80)

```diff
-         t: AC
-       } = (0, PC.E)(), [KC, cC] = (0, oC.useState)(null);
-       return (0, vC.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === KC && (0, vC.jsxs)(vC.Fragment, {
-           children: [(0, vC.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: AC("worldBuilder:schematicList")
-           }), (0, vC.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: AC("worldBuilder:clickSchematicForOptions")
-           }), (0, vC.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, vC.jsx)(bC, {
-               loading: !1,
-               schematics: DC,
- ... (4 more removed lines; see GitHub link above)
+         site: pF,
+         error: oF,
+         header: vF
+       } = FF, WF = vF ? (0, HF.ge)(vF.lastError) : "noFrame", tF = `CORE-${pF===yF?WF:pF}`, KF = null === oF || void 0 === oF ? "" : ` ${(0,qF.l)(oF)}`, zF = {
+         site: pF,
+         wasmBuild: jF.wasm,
+         clientVersion: jF.client
+       };
+       return vF && (zF.status = String(vF.status), zF.lastError = WF, zF.lastErrorCode = String(vF.lastError), zF.lastErrorDetail = String(vF.lastErrorDetail), zF.errorCount = String(vF.errorCount), zF.frameIndex = String(vF.frameIndex), zF.tickIndex = String(vF.tickIndex)), {
+         code: tF,
+         message: `core ${pF}, last error ${WF};${KF}`,
+         details: zF
+       }
+     }
+     class rF {
+       constructor(FF, jF, pF) {
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L92-L93` → after: `L720-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L720-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L720-L831) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L92-L93)

```diff
-         })]
-       })
+           CF = FF + (0, HF.Be)(KF)
+         }
+         return vF
+       }
+       takeSends(FF) {
+         this.atSendsStop = !0;
+         try {
+           FF()
+         } catch (jF) {
+           this.crashOn(TF, jF)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(FF) {
+ ... (96 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L97-L111` → after: `L843-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L843-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L843-L857) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L97-L111)

```diff
-       let {
-         ownedSchematics: DC,
-         currentWorldSchematicId: lC,
-         onClose: oC
-       } = CC;
-       aC.NotificationProvider.showCustomPopup({
-         body: CC => (0, vC.jsx)(cC, {
-           ownedSchematics: DC,
-           currentWorldSchematicId: lC,
-           onClose: CC
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: oC,
-         unlockPointerKey: "schematicListPopup"
-       })
+       oF = {
+         scanned: !1
+       };
+       try {
+         return FF()
+       } finally {
+         oF = null
+       }
+     }
+ 
+     function WF() {
+       const FF = oF;
+       if (null === FF) return (0, HF.h)();
+       const jF = (0, HF.h)(!FF.scanned);
+       return FF.scanned = !0, jF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L114-L116` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L860-L862) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L114-L116)

```diff
-   54599: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       runClientGameMessage: () => sC
+   38660: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => HF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L118-L131` → after: `L864-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L864-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L864-L873) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L118-L131)

```diff
-     var oC = lC(2624),
-       aC = lC(2656),
-       PC = lC(1541),
-       AC = lC(38404),
-       KC = lC(6126),
-       LC = lC(1214),
-       vC = lC.n(LC),
-       bC = lC(81),
-       cC = lC(1607),
-       hC = lC(1700),
-       kC = lC(382),
-       QC = lC(1312),
-       rC = lC(1581),
-       yC = lC(1431);
+     const HF = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   38433: (FF, jF, pF) => {
+     function HF() {
+       return pF(38437)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L133-L194` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L875-L876) · [Before (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L133-L194)

```diff
-     function iC(CC) {
-       let {
-         onFilePicked: DC
-       } = CC;
-       const {
-         t: lC
-       } = (0, QC.E)(), [oC, aC] = (0, bC.useState)(null), {
-         getRootProps: PC,
-         getInputProps: AC,
-         isDragActive: LC
-       } = (0, KC.d)({
-         onDrop: CC => {
-           CC.length > 0 && aC(CC[0])
-         },
-         useFsAccessApi: !1
-       }), cC = oC && oC.size > 1024 * kC.nd;
- ... (46 more removed lines; see GitHub link above)
+     function oF() {
+       return pF(38443)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L198-L238` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L880) · [Before (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L198-L238)

```diff
-       let {
-         ownedSchematics: DC,
-         onClose: lC,
-         onChosenPreset: oC,
-         onChosenFile: aC
-       } = CC;
-       const {
-         t: PC
-       } = (0, QC.E)();
-       return (0, yC.jsxs)(yC.Fragment, {
-         children: [(0, yC.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: PC("worldBuilder:loadSchematic")
-         }), (0, yC.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: PC("worldBuilder:chooseOneOfYourSchematics")
- ... (25 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L240-L243` → after: `L882-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L882-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L882-L897) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L240-L243)

```diff
-     var RC = lC(6075),
-       EC = lC(1929),
-       xC = lC(5380),
-       nC = lC(1355);
+     pF.d(jF, {
+       b: () => vF,
+       f: () => HF,
+       j: () => oF
+     })
+   },
+   38253: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => tF,
+       g: () => zF,
+       k: () => WF,
+       l: () => qF
+     });
+     var HF = pF(38247),
+       oF = pF(4);
+     const vF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L247-L305` → after: `L907-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L907-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L907-L912) · [Before (L247-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L247-L305)

```diff
-       let {
-         ownedSchematics: lC,
-         onClose: oC,
-         onChosenEdit: aC,
-         onChosenNew: PC,
-         onChosenDownload: KC
-       } = CC;
-       const {
-         t: LC
-       } = (0, QC.E)(), [vC, cC] = (0, bC.useState)("choose"), [kC, rC] = (0, bC.useState)(null), [iC, XC] = (0, bC.useState)(null);
-       return (0, yC.jsxs)(yC.Fragment, {
-         children: [(0, yC.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: LC("worldBuilder:saveSchematic")
-         }), "choose" === vC && (0, yC.jsxs)(yC.Fragment, {
-           children: [(0, yC.jsx)("h2", {
- ... (43 more removed lines; see GitHub link above)
+       const WF = FF instanceof Error ? FF.name : "thrown",
+         tF = (FF instanceof Error && null !== (oF = FF.stack) && void 0 !== oF ? oF : "").split("\n").filter((FF => vF.test(FF))).slice(0, 8).map((FF => FF.trim())),
+         KF = null === jF ? "wasm memory unknown" : `wasm memory ${Math.round(jF/2**20)} MB`,
+         zF = null === pF.panic ? "" : `, panic: ${(0,HF.j)(pF.panic)}`,
+         CF = `${WF}: ${FF instanceof Error?FF.message:String(FF)}`;
+       return `${(0,HF.q)(pF.kind,pF.refusedBytes)} ${CF} (${KF})${zF}${tF.length>0?` | ${tF.join(" < ")}`:""}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L309-L322` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L917-L921) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L309-L322)

```diff
-       let {
-         type: DC,
-         prepopName: lC,
-         ownedSchematics: oC,
-         onSubmit: aC,
-         onBack: PC
-       } = CC;
-       const {
-         t: AC
-       } = (0, QC.E)(), [KC, LC] = (0, bC.useState)(""), [cC, kC] = (0, bC.useState)(""), [rC, iC] = (0, bC.useState)(null), [XC, RC] = (0, bC.useState)(!0), wC = CC => {
-         var aC;
-         CC = null !== (aC = CC) && void 0 !== aC ? aC : KC;
-         const PC = (0, nC.ub)(CC, "new" === DC || "existing" === DC && CC !== lC);
-         return PC ? (iC(AC(PC.translationKey, PC.params)), !1) : "new" === DC && oC.find((DC => DC.name === CC)) ? (iC(AC("worldBuilder:schematicAlreadyExists")), !1) : (iC(null), !0)
+       var jF;
+       let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(FF instanceof Error) || !KF.test(FF.message)) return {};
+       if (!("detached" in pF)) return {
+         arrayBufferDetached: "absent"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L324-L389` → after: `L923-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L923-L925) · [Before (L324-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L324-L389)

```diff
-       return (0, yC.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, yC.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: AC("general:name")
-         }), (0, yC.jsx)(EC.c, {
-           className: vC()("SaveSchematicName", {
-             Error: rC
-           }),
-           forcedText: lC,
-           onValueChange: CC => {
-             LC(CC), wC(CC)
-           },
-           placeholderText: AC("worldBuilder:schematicNamePlaceholder"),
-           maxLength: nC.kb
-         }), (0, yC.jsx)("h2", {
- ... (50 more removed lines; see GitHub link above)
+       return {
+         arrayBufferDetached: (0, oF.P)(null === (jF = (0, oF.H)(pF, "detached")) || void 0 === jF ? void 0 : jF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L391-L393` → after: `L927-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L927-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L927-L957) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L391-L393)

```diff
-     var jC = lC(1321),
-       SC = lC(2004),
-       BC = lC(1237);
+     const CF = 500;
+ 
+     function qF(FF) {
+       let jF = "[object Object]";
+       try {
+         jF = String(FF)
+       } catch {}
+       if ("[object Object]" !== jF) return jF;
+       try {
+         var pF, HF;
+         return null !== (pF = null === (HF = JSON.stringify(FF)) || void 0 === HF ? void 0 : HF.slice(0, CF)) && void 0 !== pF ? pF : jF
+       } catch {
+         return jF
+       }
+     }
+   },
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L396-L540` → after: `L960-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L960-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/256.js#L960-L981) · [Before (L396-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/256.js#L396-L540)

```diff
-       if ("devDownloadJson" !== CC) ! function(CC, DC) {
-         const lC = jC.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, PC.e)().websocketUrl);
-         let KC = !1;
-         const LC = async (CC, DC) => {
-           if (KC) return;
-           KC = !0;
-           const {
-             gameNameWithVariation: oC,
-             lobbyName: AC
-           } = (0, PC.e)(), LC = {
-             gameNameWithVariation: oC,
-             lobbyName: AC
-           };
-           return await (0, BC.postJsonWithMetricsCookiesAndJsonResponse)(`${lC}/schematic/${CC}`, aC.E[CC].toBuffer({
-             ...LC,
-             ...DC
- ... (129 more removed lines; see GitHub link above)
+       return vF(FF, jF) ? `trap=alloc_failed ${jF} bytes` : `trap=${FF}`
+     }
+ 
+     function vF(FF, jF) {
+       return "unreachable" === FF && jF > 0
+     }
+ 
+     function WF(FF, jF, pF) {
+       const HF = function(FF) {
+         return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recurs … [truncated]
+       }(FF);
+       if ("unreachable" !== HF) return {
+         kind: HF,
+         panic: null,
+         refusedBytes: 0
+       };
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [61, 257];
+ export const ids = [257];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/257.js#L4-L135)

```diff
-   40668: (CC, DC, lC) => {
-     var oC = {
-       "./combat_1.png": 40672,
-       "./dungeon_crumbling_crypt.png": 40674,
-       "./dungeon_frozen_hollow.png": 40679,
-       "./dungeon_wildwood_grove.png": 40683,
-       "./dungeons.png": 40689,
-       "./farming_1.png": 40693,
-       "./fishing_1.png": 40698,
-       "./hub.png": 40706,
-       "./island.png": 40712,
-       "./mining_1.png": 40714,
-       "./mining_1_bridge.png": 40718,
-       "./mining_1_gallery.png": 40723,
-       "./mining_1_hollow.png": 40730,
-       "./mining_1_village.png": 40735
- ... (116 more removed lines; see GitHub link above)
+   38299: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L137-L10308` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L10) · [Before (L137-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/257.js#L137-L10308)

```diff
-       default: () => sK
-     });
-     const oC = "island";
-     var aC = lC(40610);
- 
-     function PC(CC, DC, lC) {
-       const PC = "local" === DC,
-         KC = CC.background,
-         LC = DC => KC ? (0, aC.d)(DC[0] - CC.mapOrigin[0], DC[2] - CC.mapOrigin[2], KC.bounds) : [50, 50],
-         vC = (CC.insideDungeon ? [] : CC.landmarks).map((CC => {
-           var DC, oC;
-           return {
-             id: CC.id,
-             name: lC(CC.visited && CC.nameKey ? null !== (DC = CC.mapLabelKey) && void 0 !== DC ? DC : CC.nameKey : "skyblockGame:mapUnknown"),
-             icon: CC.visited && null !== (oC = CC.icon) && void 0 !== oC ? oC : "unknown",
-             visited: CC.visited,
- ... (10156 more removed lines; see GitHub link above)
+       ITEM_FILES_WITHOUT_SPRITE: () => tF,
+       ITEM_SPRITES: () => vF,
+       ITEM_SPRITES_WITHOUT_FILE: () => WF,
+       ITEM_SPRITE_RUNS: () => oF,
+       MAX_SPRITE_ITEM_ID: () => HF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L10310-L10353` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/257.js#L12-L16) · [Before (L10310-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/257.js#L10310-L10353)

```diff
-     const oC = "skyblockSkills",
-       aC = "skills_test_gym"
-   },
-   40672: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/combat_1.72ac23641446e4f80923.png"
-   },
-   40674: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
-   },
-   40679: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
-   },
-   40683: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
-   },
-   40689: (CC, DC, lC) => {
- ... (28 more removed lines; see GitHub link above)
+     const HF = 10117,
+       oF = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       vF = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       WF = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       tF = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L29` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L298) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L29)

```diff
-   38424: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => uC
-     });
-     var oC = lC(1214),
-       aC = lC.n(oC),
-       PC = lC(1767),
-       AC = lC(1208),
-       KC = lC(907),
-       LC = lC(1312),
-       vC = lC(1700),
-       bC = lC(1763),
-       cC = lC(5114),
-       hC = lC(1581),
-       kC = lC(5018),
-       QC = lC(3828),
- ... (10 more removed lines; see GitHub link above)
+   43597: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => WF,
+       h: () => vF
+     });
+     var HF = pF(2443),
+       oF = pF(1200);
+ 
+     function vF(FF, jF) {
+       return null !== FF.gameSource && (0, HF.p)(jF, FF.gameSource)
+     }
+ 
+     function WF(FF, jF) {
+       if (null === FF.gameSource || "" === FF.gameSource || null === jF) return !0;
+       const pF = (0, oF.k)(jF) ? (0, oF.m)(jF) : null;
+       return null !== pF && vF(FF, pF)
+ ... (279 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L35-L37` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L304-L306) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L35-L37)

```diff
-         game: DC,
-         disabled: lC,
-         showPlaceholder: oC
+         kind: jF,
+         index: pF,
+         word: HF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L39-L49` → after: `L308-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L308-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L308-L326) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L39-L49)

```diff
-       return null !== DC ? (0, rC.jsx)(kC.i, {
-         source: iC(DC),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: lC,
-         entrySource: "customGamePlace"
-       }) : oC ? (0, rC.jsx)(kC.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return `${jF}:${pF}:${HF}`
+     }
+ 
+     function JF(FF, jF) {
+       if (null === FF) throw new vF.d("fetch", `no URL for image ${yF(jF)}`, {
+         cause: null
+       });
+       return FF
+     }
+ 
+     function RF(FF, jF, pF) {
+       var HF, oF, vF;
+       const WF = new Uint8Array(16),
+         tF = new DataView(WF.buffer);
+       return tF.setUint8(0, FF.kind), tF.setUint8(1, FF.index), tF.setUint8(2, jF), tF.setUint32(4, FF.word, !0), tF.setUint32(8, null !== (HF = null === pF || void 0 === pF ? void 0 : pF.id) && void 0 !== HF ? HF : 0, !0), tF.setUint16(12, Math.min(null !== (oF = null === pF ||  … [truncated]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L53-L96` → after: `L330-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L330-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L330-L541) · [Before (L53-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L53-L96)

```diff
-       let {
-         category: lC,
-         title: oC,
-         tintColour: aC,
-         layout: PC,
-         gameCount: AC,
-         games: KC,
-         landscape: LC = !1
-       } = CC;
-       const {
-         followsLeader: vC
-       } = (0, QC.e)(), cC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.slice(0, AC)) && void 0 !== DC ? DC : [], kC = {
-         "--custom-game-place-tint": aC
-       }, iC = PC.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RC = PC.bigTiles ? 1 : yC;
-       return (0, rC.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
- ... (28 more removed lines; see GitHub link above)
+       const pF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
+       if (FF.byteLength < 20 || pF.getUint32(0, !0) !== DF || pF.getUint32(16, !0) !== hF) return [];
+       let HF, oF = 20 + pF.getUint32(12, !0);
+       try {
+         HF = JSON.parse((new TextDecoder).decode(FF.subarray(20, oF)))
+       } catch {
+         return []
+       }
+       for (; oF + 8 <= FF.byteLength && pF.getUint32(oF + 4, !0) !== bF;) oF += 8 + pF.getUint32(oF, !0);
+       const vF = null !== (jF = HF.images) && void 0 !== jF ? jF : [];
+       if (0 === vF.length || oF + 8 > FF.byteLength) return vF.map((() => null));
+       const WF = FF.subarray(oF + 8, Math.min(FF.byteLength, oF + 8 + pF.getUint32(oF, !0)));
+       return vF.map((FF => {
+         var jF, pF, oF;
+         const vF = void 0 === FF.bufferView || null === (jF = HF.bufferViews) || void 0 === jF ? void 0 : jF[FF.bufferView];
+         if (!vF || 0 !== (null !== (pF = vF.buffer) && void 0 !== pF ? pF : 0) || void 0 === vF.byteLength) return null;
+ ... (196 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L99-L159` → after: `L544-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L544-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L544-L629) · [Before (L99-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L99-L159)

```diff
-     const EC = {
-       parkourPlace: CC => (0, rC.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, rC.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, rC.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, rC.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [CC(0), CC(2)]
-             }), CC(1)]
-           }), CC(4)]
-         }), (0, rC.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [CC(3), CC(5)]
-         })]
- ... (45 more removed lines; see GitHub link above)
+     async function zF() {
+       return await (0, vF.j)(void 0, !0), (0, HF.v)((0, tF.j)())
+     }
+   },
+   38305: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => ZF,
+       f: () => CF,
+       g: () => iF,
+       i: () => qF,
+       k: () => yF,
+       o: () => lF,
+       p: () => sF,
+       s: () => gF
+     });
+     const HF = 30,
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L163-L176` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L633-L634) · [Before (L163-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L163-L176)

```diff
-       const {
-         t: DC
-       } = (0, LC.E)(), lC = (0, PC.z)(), oC = (0, wC.g)(), hC = (0, cC.d)({
-         refresh: !0
-       }), kC = lC.customGamePlace;
-       if (!(0, AC.o)(kC)) return (0, rC.jsx)(bC.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const QC = KC.d[kC],
-         yC = AC.c[kC],
-         iC = null !== (CC = null === hC || void 0 === hC ? void 0 : hC[kC]) && void 0 !== CC ? CC : null,
-         XC = nC[kC],
-         EC = yC.map(((CC, lC) => {
-           var oC;
+       const jF = (0, WF.M)(),
+         pF = function(FF, jF) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L178-L184` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L636-L638) · [Before (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L178-L184)

```diff
-             id: CC.id,
-             category: CC.category,
-             title: DC(CC.displayTranslationKey),
-             tintColour: CC.tintColour,
-             layout: XC[lC],
-             gameCount: CC.maxGames,
-             games: null !== (oC = null === iC || void 0 === iC ? void 0 : iC[CC.id]) && void 0 !== oC ? oC : null
+             sampleCount: FF.antiAliasing ? 4 : 1,
+             n: (0, WF.C)(FF.pixelScale, jF),
+             pixelated: (0, WF.y)(FF.pixelSmoothing)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L186-L214` → after: `L640-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L640-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/258.js#L640-L900) · [Before (L186-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/258.js#L186-L214)

```diff
-         }));
-       return (0, rC.jsxs)("div", {
-         className: aC()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === kC
-         }),
-         children: [(0, rC.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${kC}/${QC.largePicture}.png)`
-           }
-         }), (0, rC.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: DC(QC.title)
-         }), (0, rC.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, rC.jsx)(vC.c, {
- ... (13 more removed lines; see GitHub link above)
+         }(oF.e.get("clientEscMenuOptions"), jF);
+       return pF.sampleCount > 1 && (0, KF.b)() && (pF.sampleCount = 1), pF.n = null !== (FF = (0, KF.o)()) && void 0 !== FF ? FF : pF.n, HF.i.includes((0, CF.getSoftwareRenderer)()) && (pF.sampleCount = 1, pF.n = Math.max(pF.n, (0, WF.C)(qF.o.pixelScale, jF))), pF
+     }
+     let iF = null,
+       lF = null;
+     const sF = new Set;
+     let ZF = null;
+ 
+     function yF() {
+       for (const FF of sF) FF()
+     }
+ 
+     function JF() {
+       if (null === iF) {
+         const FF = document.createElement("div");
+         FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), lF = FF, iF = new WF.e(FF, yF)
+ ... (245 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259, 615];
+ export const ids = [259];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L6)

```diff
-   54153: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       CharacterCustomisationUI: () => rD
+   42223: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => HF,
+       h: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L50` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L9-L14) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L50)

```diff
-     var oC = lC(81),
-       aC = lC(3192),
-       PC = lC(5003),
-       AC = lC(4982),
-       KC = lC(1228),
-       LC = lC(1237),
-       vC = lC(1214),
-       bC = lC.n(vC),
-       cC = lC(1370),
-       hC = lC(682),
-       kC = lC(673),
-       QC = lC(1312),
-       rC = lC(3271),
-       yC = lC(1811),
-       iC = lC(3766),
-       XC = lC(38768),
- ... (27 more removed lines; see GitHub link above)
+     const HF = "The world isn't loaded, so no blocks can be seen.",
+       oF = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41506: (FF, jF, pF) => {
+     function HF(FF) {
+       return !(!FF.lobbyLeaderboardInfo && !FF.lobbyManage)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L52-L115` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L16-L30) · [Before (L52-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L52-L115)

```diff
-     class UC extends SC.b {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ZC;
-         super("saved outfits", (async DC => {
-           const lC = CC.isFor(DC.whamm),
-             oC = new Map(CC.slots),
-             aC = await BC.e.getSavedOutfits(DC);
-           return lC ? CC.overlay(aC, oC) : aC
-         })), this.unsaved = CC, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (48 more removed lines; see GitHub link above)
+     pF.d(jF, {
+       d: () => HF
+     })
+   },
+   39103: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF,
+       i: () => HF
+     });
+     const HF = 3,
+       oF = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L117-L135` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L32-L38) · [Before (L117-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L117-L135)

```diff
-     }
-     const TC = new UC;
-     var dC = lC(54157),
-       MC = lC(1803),
-       IC = lC(3268),
-       eC = lC(4313),
-       qC = lC(4509),
-       tC = lC(3229),
-       FC = lC(1581);
-     lC(35897), lC(4525);
-     Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
-     lC(5242);
-     var JC = lC(3200),
-       OC = lC(4536),
-       VC = lC(4540),
-       HC = lC(1621),
- ... (3 more removed lines; see GitHub link above)
+   },
+   39110: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => vF,
+       f: () => oF
+     });
+     let HF = () => null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L138-L235` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L41) · [Before (L138-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L138-L235)

```diff
-       let {
-         wornOutfit: DC,
-         onApply: lC,
-         onOverwrite: aC,
-         onDelete: PC
-       } = CC;
-       const {
-         t: AC
-       } = (0, QC.E)(), {
-         accountId: LC,
-         data: vC
-       } = (0, SC.g)(TC, !1), {
-         userContext: cC
-       } = (0, KC.b)();
- 
-       function hC(CC) {
- ... (82 more removed lines; see GitHub link above)
+       HF = FF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L240-L245` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L44-L45) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L240-L245)

```diff
-     function YC() {
-       (0, wC.l)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function vF(FF, jF) {
+       return HF(FF, jF)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L249-L330` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L64-L66) · [Before (L249-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L249-L330)

```diff
-       let {
-         BD: DC,
-         sD: lC,
-         missingRanks: oC,
-         playerRanks: aC,
-         canBuy: PC,
-         closePopup: AC
-       } = CC;
-       const {
-         t: KC
-       } = (0, QC.E)(), LC = (0, uC.r)(Date.now()), vC = kC.q.find((CC => aC.includes(CC.rank))), bC = KC((void 0 === vC ? LC : (0, uC.j)(vC.id)).nameKey), {
-         title: cC,
-         subtitle: rC,
-         textOpts: yC,
-         soldRankUnlocks: iC
-       } = function(CC, DC, lC, oC) {
- ... (66 more removed lines; see GitHub link above)
+       var jF, pF;
+       const HF = (0, vF.i)();
+       return HF ? null === (jF = (0, oF.d)(HF.api, FF[0], FF[1], FF[2])) || void 0 === jF || null === (pF = jF.persisted) || void 0 === pF ? void 0 : pF.shared : void 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L334` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L70) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L334)

```diff
-       return MC.l.find((DC => (0, MC.g)(DC) === CC))
+       return `${FF[0]},${FF[1]},${FF[2]}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L337-L341` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L76-L77) · [Before (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L337-L341)

```diff
-     function oD(CC, DC, lC) {
-       var oC;
-       if (!CD(CC, DC, lC)) return null;
-       const aC = (0, rC.k)(CC, DC).cosmeticPack;
-       return MC.t.includes(aC) ? aC : null !== (oC = (0, IC.f)(CC, DC).find((CC => MC.t.includes(CC)))) && void 0 !== oC ? oC : null
+     function sF() {
+       return lF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L344-L372` → after: `L80-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L80-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L80-L91) · [Before (L344-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L344-L372)

```diff
-     function aD(CC, DC, lC) {
-       const oC = function(CC, DC) {
-           for (const [oC, aC] of Object.entries(yC.d)) {
-             var lC;
-             if (!(0, XC.g)(aC.cosmetics, CC) || !DD(aC.cosmetics, DC)) continue;
-             const PC = null !== (lC = lD(oC)) && void 0 !== lC ? lC : aC.cosmeticPack;
-             if (Object.entries(aC.cosmetics).every((CC => {
-                 let [lC, oC] = CC;
-                 return !CD(lC, oC, DC) || (0, IC.e)(PC, lC, oC)
-               })) && MC.t.includes(PC)) return PC
-           }
-           return null
-         }(DC, lC),
-         aC = null === oC ? [] : [{
-           kind: "characters",
-           pack: oC
- ... (13 more removed lines; see GitHub link above)
+     function ZF(FF) {
+       const jF = null !== iF && iF.key === qF(FF.pos) ? iF.type : null;
+       if (null === jF) return FF;
+       let pF = null;
+       if ("Iron" === jF) {
+         const {
+           cachedPasskey: jF,
+           ...HF
+         } = yF(FF.pos);
+         pF = {
+           st: null !== jF && void 0 !== jF ? jF : [0, 0, 0, 0],
+           ...HF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L375` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L94-L98) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L375)

```diff
-       return aC
+       return {
+         ...FF,
+         type: jF,
+         ironChest: pF
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L397-L405` → after: `L102-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L102-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L102-L162) · [Before (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L397-L405)

```diff
-       let {
-         gets: DC
-       } = CC;
-       const {
-         t: lC
-       } = (0, QC.E)();
-       return (0, fC.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: DC.map((CC => {
+       const jF = CF(FF),
+         pF = null === jF || void 0 === jF ? void 0 : jF.ownerDbId,
+         HF = function(FF) {
+           var jF;
+           let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CF(FF);
+           const HF = qF(FF),
+             oF = gF.get(HF);
+           return oF ? oF.lastOpened < (null !== (jF = null === pF || void 0 === pF ? void 0 : pF.passkeyLastUpdated) && void 0 !== jF ? jF : 0) ? (gF.delete(HF), null) : [...oF.st] : null
+         }(FF, jF);
+       return void 0 === pF ? {
+         cachedPasskey: HF
+       } : {
+         ownerDbId: pF,
+         cachedPasskey: HF
+       }
+     }(0, zF.m)(WF.d, (FF => {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L407-L408` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L164-L167) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L407-L408)

```diff
-             kind: DC,
-             pack: oC
+             pos: pF,
+             text: HF,
+             dW: oF,
+             textSize: WF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L410-L425` → after: `L169-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L169-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L169-L215) · [Before (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L410-L425)

```diff
-           return (0, fC.jsxs)(nC.k, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, eC.m)(oC, "triedOnGet")
-             },
-             children: [(0, fC.jsx)(FC.b, {
-               name: "store"
-             }), "characters" === DC ? lC("homePage:getPack", {
-               name: (0, PD.m)(oC)
-             }) : lC(AD[DC])]
-           }, DC + oC)
-         }))
-       })
-     }
-     var LD = lC(3753),
-       vD = lC(3762);
+           null === (jF = (0, vF.i)()) || void 0 === jF || jF.send(tF.e.UpdateBoard, (0, tF.db)({
+             VW: pF,
+             EW: HF,
+             dW: oF,
+             nW: WF
+           }))
+         },
+         writeBook(FF) {
+           var jF;
+           let {
+             pages: pF,
+             title: HF,
+             published: oF
+           } = FF;
+           null === (jF = (0, vF.i)()) || void 0 === jF || jF.send(tF.e.UpdateBook, (0, tF.eb)({
+             TW: pF,
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L427-L428` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L217-L220) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L427-L428)

```diff
-     function bD(CC, DC, lC) {
-       return null !== CC && !(0, LD.f)(vD.d, DC, lC, CC.collected, CC.ownedPacks)
+     function WF() {
+       var FF;
+       const jF = null === (FF = (0, vF.i)()) || void 0 === FF ? void 0 : FF.api.localId;
+       return void 0 === jF || jF === HF.kd ? null : String(jF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L432-L438` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L224-L234) · [Before (L432-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L432-L438)

```diff
-       let {
-         locked: DC,
-         children: lC
-       } = CC;
-       return DC ? (0, fC.jsx)(hD, {
-         children: lC
-       }) : lC
+       const jF = (0, vF.i)();
+       if (null !== jF) return FF(jF);
+       let pF = null;
+       const HF = (0, oF.v)((() => {
+         const jF = (0, vF.i)();
+         null !== jF && null === pF && (HF(), pF = FF(jF))
+       }));
+       return () => {
+         var FF;
+         HF(), null === (FF = pF) || void 0 === FF || FF()
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L441-L456` → after: `L237-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L237-L251) · [Before (L441-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L441-L456)

```diff
-     function hD(CC) {
-       var DC;
-       let {
-         children: lC
-       } = CC;
-       const {
-         t: oC
-       } = (0, QC.E)(), {
-         userContext: aC
-       } = (0, KC.b)(), PC = null !== (DC = aC.dailyDrop) && void 0 !== DC && DC.hidden ? oC("dailyDrop:lockedFromHidden") : oC("dailyDrop:lockedFrom");
-       return (0, fC.jsx)(HC.f, {
-         tooltipInner: (0, fC.jsx)(fC.Fragment, {
-           children: PC
-         }),
-         children: lC
-       })
+     function KF(FF, jF, pF) {
+       return {
+         current: () => {
+           const pF = (0, vF.i)();
+           return null === pF ? jF : FF(pF)()
+         },
+         watch: jF => tF((HF => {
+           const oF = FF(HF);
+           let vF = oF();
+           return jF(vF), pF((() => {
+             const FF = oF();
+             FF !== vF && (vF = FF, jF(FF))
+           }))
+         }))
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L459-L490` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L262-L264) · [Before (L459-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L459-L490)

```diff
-     function kD(CC) {
-       let {
-         pack: DC,
-         ownedPacks: lC,
-         showStoreLink: oC = !1,
-         children: aC
-       } = CC;
-       const {
-         t: PC
-       } = (0, QC.E)(), AC = MC.e[DC].purchasable && !lC.includes(DC) && MC.t.includes(DC), KC = eC.p[DC];
-       return (0, fC.jsxs)("div", {
-         className: bC()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: AC
-         }),
-         children: [KC && (0, fC.jsx)(KC, {}), (0, fC.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
- ... (16 more removed lines; see GitHub link above)
+     function WF() {
+       var FF, jF;
+       return null !== (FF = null === (jF = (0, HF.i)()) || void 0 === jF ? void 0 : jF.itemBridgeSources) && void 0 !== FF ? FF : vF.b
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L494-L514` → after: `L268-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L268-L273) · [Before (L494-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L494-L514)

```diff
-       let {
-         equippedEmoteIds: DC,
-         ownedPacks: lC,
-         canBuy: oC,
-         onUpdateLoadout: aC,
-         onEmoteSelected: PC,
-         onEquipPreviewSkin: AC
-       } = CC;
-       const {
-         t: KC
-       } = (0, QC.E)(), LC = new Set(DC), vC = new Map, hC = Object.keys(rC.f.emote).sort(((CC, DC) => {
-         var lC, oC, aC, PC;
-         return (null !== (lC = null === (oC = (0, rC.k)("emote", CC)) || void 0 === oC ? void 0 : oC.clientIdx) && void 0 !== lC ? lC : 0) - (null !== (aC = null === (PC = (0, rC.k)("emote", DC)) || void 0 === PC ? void 0 : PC.clientIdx) && void 0 !== aC ? aC : 0)
-       })).filter((CC => {
-         const DC = (0, rC.n)("emote", CC),
-           aC = (0, IC.G)("emote", CC, lC);
- ... (5 more removed lines; see GitHub link above)
+       return {
+         current: () => WF().states[FF].current(),
+         watch: jF => (0, oF.h)((pF => {
+           const HF = pF.itemBridgeSources.states[FF];
+           return jF(HF.current()), HF.watch(jF)
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L631-L636` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L277-L279) · [Before (L631-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L631-L636)

```diff
-       function XD() {
-         null !== yD.current && (clearTimeout(yD.current), yD.current = null);
-         const CC = iD.current;
-         null !== CC && (iD.current = null, (0, pC.e)(SC, [
-           ["emote", CC]
-         ]))
+     function KF(FF) {
+       return {
+         watch: jF => (0, oF.h)((pF => pF.itemBridgeSources.events[FF].watch(jF)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L638-L655` → after: `L281-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L281-L312) · [Before (L638-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L638-L655)

```diff
- 
-       function RD(CC, DC, lC) {
-         var oC, aC, PC;
-         LD.current = {
-           ...LD.current,
-           [CC]: DC
-         }, sC(), lC && ((0, pC.e)(SC, [
-           [CC, DC]
-         ]), oD(null));
-         const AC = (0, rC.k)(CC, DC);
-         if (null !== AC && void 0 !== AC && AC.colourGroup && null !== (oC = MC.e[AC.cosmeticPack].colourGroups) && void 0 !== oC && null !== (aC = oC[AC.colourGroup]) && void 0 !== aC && aC.showSwatchSelector) {
-           const lC = (0, rC.i)(DC);
-           lC && WC((DC => ({
-             ...DC,
-             [`${AC.cosmeticPack}_${CC}_${AC.colourGroup}`]: parseInt(lC[1])
-           })))
- ... (2 more removed lines; see GitHub link above)
+     }
+     const zF = {
+       states: {
+         inventory: tF("inventory"),
+         hotbar: tF("hotbar"),
+         crafting: tF("crafting"),
+         heldItemAim: tF("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: KF("hotbarSlotRequested"),
+         hotbarScrolled: KF("hotbarScrolled"),
+         numberKeyPressed: KF("numberKeyPressed"),
+         inventoryDropRequested: KF("inventoryDropRequested"),
+         chestToggled: KF("chestToggled"),
+         chestRefreshed: KF("chestRefreshed"),
+         inventorySynced: KF("inventorySynced"),
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L658-L664` → after: `L323-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L323-L326) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L658-L664)

```diff
-       function ED(CC) {
-         eC((DC => {
-           const lC = {
-             ...DC
-           };
-           return delete lC[CC], lC
-         }))
+     function vF(FF) {
+       return {
+         current: () => FF,
+         watch: () => () => {}
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L667-L740` → after: `L330-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L330-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L330-L460) · [Before (L667-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L667-L740)

```diff
-       function xD(CC, DC) {
-         let {
-           undoable: lC
-         } = DC;
-         Object.keys(UC).length > 0 && eC({});
-         const oC = function(CC, DC, lC, oC) {
-           return Object.entries(CC).filter((CC => {
-             let [aC, PC] = CC;
-             return DC[aC] !== PC && !CD(aC, PC, lC) && !oC(aC, PC)
-           }))
-         }(CC, LD.current, nD, ((CC, DC) => bD(wD, CC, DC)));
-         lC ? oC.length > 0 && oD({
-           kind: "worn",
-           outfit: (0, XC.n)(LD.current)
-         }) : oD(null);
-         for (const [aC, PC] of oC) RD(aC, PC, !1);
- ... (58 more removed lines; see GitHub link above)
+     function WF() {}
+     const tF = Object.freeze([0, 0, 0]),
+       KF = {
+         states: {
+           health: vF({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: vF({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (115 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L742-L751` → after: `L462-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L462-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L462-L559) · [Before (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L742-L751)

```diff
-           return new Set([...lC].filter((CC => oC.has(CC))))
-         }(RC, nD),
-         MD = new Map;
-       for (const [oC, aC] of UD) {
-         const CC = [],
-           DC = new Map;
-         for (const oC of aC) {
-           var ID, eD;
-           const lC = null !== (ID = null === (eD = (0, rC.k)(RC, oC)) || void 0 === eD ? void 0 : eD.colourGroup) && void 0 !== ID ? ID : null;
-           DC.has(lC) || (DC.set(lC, []), CC.push(lC)), DC.get(lC).push(oC)
+         },
+         commands: {
+           selectHotbarSlot: WF,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: WF,
+           setInventoryOpen: WF,
+           changeIronChestPasskey: WF,
+           dragReplayCamera: WF,
+           applyTemporaryThirdPerson: WF,
+           holdEmoteWheel: WF,
+           recordFlyingMiddleText: WF,
+           focusCrafting: WF,
+           craftRecipe: () => ({
+ ... (82 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1085-L1087` → after: `L563-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L563-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L563-L569) · [Before (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1085-L1087)

```diff
-   54157: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       CharacterPreview: () => kC
+   43355: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => XF,
+       f: () => YF,
+       g: () => QF,
+       i: () => OF,
+       j: () => hF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1089-L1095` → after: `L571-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L571-L583) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1089-L1095)

```diff
-     var oC = lC(81),
-       aC = lC(4038),
-       PC = lC(1370),
-       AC = lC(3766),
-       KC = lC(35897),
-       LC = lC(5157),
-       vC = lC(1431);
+     var HF = pF(41651),
+       oF = pF(1348),
+       vF = pF(2247),
+       WF = pF(2255),
+       tF = pF(4842),
+       KF = pF(39110),
+       zF = pF(1518),
+       CF = pF(38593),
+       qF = pF(6085),
+       gF = pF(3518),
+       iF = pF(43360),
+       lF = pF(43368),
+       sF = pF(43413);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1097-L1123` → after: `L585-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L585-L591) · [Before (L1097-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1097-L1123)

```diff
-     const cC = [],
-       hC = .6 * Math.PI,
-       kC = (0, oC.memo)((0, oC.forwardRef)((function(CC, DC) {
-         let {
-           onReady: lC,
-           onDrawn: kC,
-           onSetupFailed: QC,
-           owner: rC = "other",
-           framing: yC = "player",
-           forcedCosmetics: iC,
-           cA: XC,
-           emotePlaySeq: RC,
-           turntableFromYaw: EC = null,
-           nametag: xC
-         } = CC;
-         const nC = (0, oC.useRef)(null),
- ... (11 more removed lines; see GitHub link above)
+ 
+     function yF(FF) {
+       const jF = new Map,
+         pF = pF => {
+           if ("string" !== typeof pF) return;
+           let HF = jF.get(pF);
+           return void 0 === HF && (HF = FF(pF), void 0 !== HF && jF.set(pF, HF)), HF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1125-L1160` → after: `L593-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L593-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L593-L632) · [Before (L1125-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1125-L1160)

```diff
-         const SC = (0, oC.useRef)(null),
-           BC = (0, oC.useRef)({}),
-           sC = (0, oC.useRef)({}),
-           [ZC, UC] = (0, oC.useState)(!1),
-           TC = (0, oC.useRef)(lC);
-         TC.current = lC;
-         const dC = (0, oC.useRef)(kC);
-         dC.current = kC;
-         const MC = (0, oC.useRef)(QC);
-         MC.current = QC;
-         const IC = (0, oC.useRef)(null),
-           eC = (0, oC.useRef)(!1),
-           qC = (0, oC.useRef)(xC);
-         qC.current = xC;
-         const tC = (0, oC.useRef)(!0),
-           FC = (0, oC.useRef)(!1),
- ... (20 more removed lines; see GitHub link above)
+       return new Proxy({}, {
+         get: (FF, jF) => pF(jF),
+         has: (FF, jF) => void 0 !== pF(jF)
+       })
+     }
+ 
+     function JF(FF) {
+       const jF = (0, tF.e)(FF);
+       return void 0 !== jF && (0, tF.g)(jF) === FF
+     }
+ 
+     function RF(FF) {
+       var jF;
+       const pF = null === (jF = (0, CF.i)()) || void 0 === jF ? void 0 : jF.tables;
+       if (void 0 === pF || !JF(FF)) return;
+       const HF = {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1162` → after: `L634-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L634-L641) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1162)

```diff
-             (BC.current[CC] = DC, null !== iC && void 0 !== iC && iC[CC]) || (null === (lC = SC.current) || void 0 === lC || lC.setCosmetic(CC, DC), JC())
+             return null === FF.chest ? FF : ((null === (pF = jF) || void 0 === pF ? void 0 : pF.from) === FF && jF.chestVersion === (0, lF.d)() || (jF = {
+               from: FF,
+               chestVersion: (0, lF.d)(),
+               view: {
+                 ...FF,
+                 chest: (0, lF.o)(FF.chest)
+               }
+             }), jF.view)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1165-L1230` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L644-L646) · [Before (L1165-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1165-L1230)

```diff
-             updateCosmetic: CC,
-             setAllCosmetics(DC) {
-               for (const oC of PC.v) {
-                 var lC;
-                 CC(oC, null !== (lC = DC[oC]) && void 0 !== lC ? lC : (0, AC.e)(oC))
-               }
-             },
-             isReady() {
-               var CC, DC;
-               return null !== (CC = null === (DC = SC.current) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
-             },
-             resetCamera() {
-               var CC;
-               null === (CC = SC.current) || void 0 === CC || CC.resetCamera()
-             },
-             setOrbit(CC) {
- ... (50 more removed lines; see GitHub link above)
+             current: () => pF(FF.current()),
+             watch: jF => FF.watch((FF => {
+               jF(pF(FF))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1233-L1249` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L676-L680) · [Before (L1233-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1233-L1249)

```diff
-           lC(!1);
-           const oC = {
-             reopen: () => {
-               lC(!0)
-             }
-           };
-           return cC.push(oC), () => {
-             DC = !1, CC();
-             const lC = SC.current;
-             bC === lC && (lC.resetCamera(), bC = null), lC.close(), SC.current = null;
-             const aC = cC.indexOf(oC);
-             if (cC.splice(aC, 1), aC === cC.length && aC > 0) {
-               const CC = cC[aC - 1];
-               queueMicrotask((() => {
-                 cC.at(-1) === CC && null === bC && KC.i.sharesCharacter() && CC.reopen()
-               }))
- ... (1 more removed lines; see GitHub link above)
+           return {
+             current: jF,
+             watch: pF => (0, WF.o)((HF => {
+               HF.some(DF) && (FF = null, pF(jF()))
+             }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1251-L1259` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L682-L690) · [Before (L1251-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1251-L1259)

```diff
-         }), []), (0, oC.useEffect)((() => {
-           wC <= 0 || uC <= 0 || SC.current.resize(wC, uC)
-         }), [wC, uC]), (0, oC.useEffect)((() => {
-           if (!ZC) return;
-           const CC = sC.current;
-           for (const DC of PC.v) {
-             const lC = null === iC || void 0 === iC ? void 0 : iC[DC],
-               oC = CC[DC];
-             lC && lC !== oC ? SC.current.setCosmetic(DC, lC) : !lC && oC && BC.current[DC] && SC.current.setCosmetic(DC, BC.current[DC])
+         }(),
+         creativeVisibility: (0, WF.j)((function() {
+           const FF = {};
+           for (const oF of null !== (jF = null === (pF = ZF) || void 0 === pF ? void 0 : pF.creativeItemIds()) && void 0 !== jF ? jF : []) {
+             var jF, pF, WF, KF;
+             const zF = (0, tF.g)(oF);
+             if (void 0 === zF) continue;
+             const CF = null !== (WF = vF.c.get((0, HF.g)(zF, "showInCreativeInven"))) && void 0 !== WF ? WF : null === (KF = ZF) || void 0 === KF ? void 0 : KF.showInCreativeInvenOf(oF);
+             "boolean" === typeof CF && (FF[zF] = CF)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1261-L1292` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L692-L694) · [Before (L1261-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1261-L1292)

```diff
-           sC.current = {
-             ...iC
-           }, FC.current = !0, JC()
-         }), [iC, ZC, JC]), (0, oC.useEffect)((() => {
-           ZC && SC.current.playEmote(null !== XC && void 0 !== XC ? XC : null)
-         }), [XC, RC, ZC]), (0, oC.useEffect)((() => {
-           ZC && tC.current && SC.current.setNametag(null !== xC && void 0 !== xC ? xC : null)
-         }), [xC, ZC]), (0, oC.useEffect)((() => {
-           if (!ZC || null === EC) return;
-           const CC = SC.current,
-             {
-               pitch: DC,
-               radius: lC
-             } = KC.e[yC];
-           if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return CC.setOrbit({
-             yaw: EC + hC,
- ... (16 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, oF.K)((0, zF.b)().lobbyName),
+             shownInGame: FF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1294-L1298` → after: `L696-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L696-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L696-L744) · [Before (L1294-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1294-L1298)

```diff
-         }), [ZC, EC]), (0, vC.jsx)("div", {
-           className: "CharCustomisationPreview",
-           ref: nC
-         })
-       })))
+         }), ["connectedGameChanged"], (0, WF.e)("ShowInCreativeInven")),
+         fullInventory: (0, WF.j)(hF, [], (0, WF.g)("useInventory", "useFullInventory"))
+       },
+       YF = {
+         inventoryDropRequested: sF.d.events.inventoryDropRequested,
+         chestToggled: sF.d.events.chestToggled,
+         chestRefreshed: sF.d.events.chestRefreshed,
+         inventorySynced: sF.d.events.inventorySynced,
+         enchantingTableOpened: sF.d.events.enchantingTableOpened
+       },
+       XF = {
+         removeInventoryItem: sF.d.commands.removeInventoryItem,
+         swapInventorySlots: sF.d.commands.swapInventorySlots,
+         moveInventoryItem: sF.d.commands.moveInventoryItem,
+         quickMoveInventoryItem: sF.d.commands.quickMoveInventoryItem,
+         closeChest: sF.d.commands.closeChest,
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1300` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L746) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1300)

```diff
-   38452: (CC, DC, lC) => {
+   38551: (FF, jF, pF) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1302` → after: `L748-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L748-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L748-L753) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1302)

```diff
-       e: () => AC
+       c: () => HF,
+       f: () => CF,
+       g: () => WF,
+       h: () => oF,
+       i: () => tF,
+       m: () => zF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1304-L1306` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L755) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1304-L1306)

```diff
-     var oC = lC(2215),
-       aC = lC(1750);
-     const PC = new class {
+     class HF extends Error {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1308` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L757) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1308)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         super(...arguments), this.name = "CoreCorruption"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1310-L1319` → after: `L759-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L759-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L759-L804) · [Before (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1310-L1319)

```diff
-       save(CC, DC) {
-         CC !== this.userContext && this.sendHeld(), this.userContext = CC;
-         for (const [oC, aC] of DC) this.pending.set(oC, aC);
-         if (null !== this.timer) return;
-         const lC = this.lastSentAt + 1100 - Date.now();
-         lC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), lC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+     }
+ 
+     function oF(FF) {
+       return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
+     }
+     const vF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function WF(FF) {
+       var jF;
+       return FF instanceof WebAssembly.RuntimeError || FF instanceof HF || oF(FF) && vF.test(null !== (jF = FF.stack) && void 0 !== jF ? jF : "")
+     }
+ 
+     function tF(FF, jF) {
+       if (WF(FF)) throw FF;
+       console.error(jF, FF)
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1321-L1322` → after: `L806-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L806-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L806-L817) · [Before (L1321-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1321-L1322)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+     }
+     let oF = null,
+       vF = null,
+       WF = null;
+     const tF = [];
+     let KF = null;
+ 
+     function zF(FF, jF) {
+       try {
+         FF(jF)
+       } catch (pF) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", pF)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1324-L1334` → after: `L819-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L819-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L819-L843) · [Before (L1324-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1324-L1334)

```diff
-       send(CC) {
-         const DC = Array.from(this.pending, (CC => {
-           let [DC, lC] = CC;
-           return {
-             BD: DC,
-             sD: lC
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), aC.e.updateCosmetics(CC, DC).catch((CC => {
-           console.error("Failed to update cosmetics", CC)
-         }))
+     }
+ 
+     function CF() {
+       return KF
+     }
+ 
+     function qF(FF) {
+       tF.push(FF), null !== KF && zF(FF, KF)
+     }
+ 
+     function gF(FF) {
+       return oF ??= Promise.all([pF.e(89), pF.e(119), pF.e(92), pF.e(177), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(256), pF.e(136), pF.e(98), pF.e(319), pF.e(97), pF.e(235), pF.e(53), pF.e(190), pF.e(222), pF.e(224), pF.e(292), pF.e(137), pF.e(110), pF.e(73)]).then((() => … [truncated]
+         jF.loadAudio(FF), KF = jF;
+         for (const FF of tF) zF(FF, jF);
+         return jF
+       })).catch((FF => {
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1336` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L845) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1336)

```diff
-     };
+     }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L1339-L1345` → after: `L848-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L848-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/259.js#L848-L870) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/259.js#L1339-L1345)

```diff
-       for (const [lC, oC] of DC) CC.setPlayerCosmetics(lC, oC);
-       if (null === oC.gameBridge.latest("connectedGame").websocketUrl) PC.save(CC, DC);
-       else
-         for (const [lC, aC] of DC) oC.gameBridge.send("updateMyCosmetic", {
-           BD: lC,
-           sD: aC
-         })
+       vF = {
+         running: FF,
+         shell: jF
+       }
+     }
+ 
+     function sF() {
+       return WF
+     }
+     async function ZF(FF) {
+       const jF = vF;
+       if ((null === jF || void 0 === jF ? void 0 : jF.running) !== FF) throw new Error("the core's session has ended");
+       const pF = await gF(jF.shell.audio).catch((FF => {
+         throw new HF(FF)
+       }));
+       if (null !== WF) return WF;
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   38458: (CC, DC, lC) => {
+   55003: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L6)

```diff
-       showInterestPopup: () => LC
+       c: () => ZF,
+       f: () => tF,
+       h: () => WF,
+       k: () => zF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L8-L13` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L11-L34) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L8-L13)

```diff
-     lC(5687);
-     var oC = lC(81),
-       aC = lC(1607),
-       PC = lC(5693),
-       AC = lC(5318),
-       KC = lC(1431);
+     var HF = pF(39503),
+       oF = pF(41126),
+       vF = pF(41121);
+ 
+     function WF(FF, jF, pF, HF) {
+       const oF = vF.w;
+       jF.fill(0), FF.gravity.toArray(jF, oF.gravity), FF.colorDead.toArray(jF, oF.colorDead), pF[oF.ramp] = FF.useRampGradients ? 1 : 0;
+       const WF = FF.getColorGradients(),
+         tF = gF(FF, WF, "colour", HF);
+       pF[oF.colorCount] = tF;
+       for (let vF = 0; vF < tF; vF++) {
+         var KF;
+         const FF = WF[iF(WF, vF)];
+         jF[oF.colorPositions + vF] = FF.gradient, FF.color1.toArray(jF, oF.color1 + 4 * vF), (null !== (KF = FF.color2) && void 0 !== KF ? KF : FF.color1).toArray(jF, oF.color2 + 4 * vF)
+       }
+       const zF = FF.getVelocityGradients(),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L17` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L128-L129) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L17)

```diff
-         saved: !1
+         urls: [...jF],
+         built: pF()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L19-L22` → after: `L131-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L131-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L131-L439) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L19-L22)

```diff
-       return aC.NotificationProvider.showCustomPopup({
-         body: DC => (0, KC.jsx)(vC, {
-           onSave: lC => {
-             CC.saved = !0, (0, AC.k)(lC), DC()
+       return tF.push(zF), zF.built.catch((() => {
+         tF.splice(tF.indexOf(zF), 1)
+       })), zF.built
+     }
+   },
+   54996: (FF, jF, pF) => {
+     function HF() {
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
+       const jF = new Set;
+       return (pF, HF) => {
+         jF.has(pF) || (jF.add(pF), console.warn(FF + HF))
+       }
+     }
+     pF.d(jF, {
+       d: () => HF
+     })
+ ... (293 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L24` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L441-L443) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L24)

```diff
-           onSkip: DC
+           format: "rgba8unorm",
+           mipLevelCount: uF(pF, HF),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L26-L30` → after: `L445-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L445-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L445-L713) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L26-L30)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           CC.saved || (0, AC.o)("popup")
+         tF = (jF, pF, HF, vF) => {
+           FF.queue.writeTexture({
+             texture: WF,
+             mipLevel: pF
+           }, jF, {
+             bytesPerRow: 4 * HF,
+             rowsPerImage: vF
+           }, {
+             width: HF,
+             height: vF,
+             depthOrArrayLayers: oF
+           })
+         };
+       tF(jF, 0, pF, HF);
+       let KF = 1;
+       for (const zF of function*(FF, jF, pF, HF) {
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L32` → after: `L715-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L715-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L715-L792) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L32)

```diff
-       })
+         let vF = 0;
+         jF.renderSelf && this.packRow(vF++, FF, jF.row, pF);
+         for (let WF = 0; WF < jF.rows.length; WF++) this.packRow(vF++, jF.instances[WF], jF.rows[WF], pF);
+         this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * oF), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, oF * this.rowStride)
+       }
+       packRow(FF, jF, pF, HF) {
+         const oF = this.matrices;
+         if (pF < 0) oF.set(jF.getWorldMatrix().m, 16 * FF);
+         else
+           for (let zF = 0; zF < 16; zF++) oF[16 * FF + zF] = HF[16 * pF + zF];
+         const vF = this.attributes;
+         if (!vF) return;
+         const WF = jF.vU,
+           tF = this.layout;
+         for (let zF = 0; zF < tF.length; zF++) {
+           var KF;
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L36-L45` → after: `L796-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L796-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/260.js#L796-L823) · [Before (L36-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/260.js#L36-L45)

```diff
-       let {
-         onSave: DC,
-         onSkip: lC
-       } = CC;
-       return (0, oC.useEffect)((() => {
-         (0, AC.j)()
-       }), []), (0, KC.jsx)(PC.d, {
-         onSave: DC,
-         onSkip: lC,
-         padDefaultFocus: !0
+       return FF._device
+     }
+ 
+     function hj(FF) {
+       var jF, pF;
+       return null !== (jF = null === (pF = FF._frameGraph) || void 0 === pF ? void 0 : pF._tasks) && void 0 !== jF ? jF : []
+     }
+ 
+     function bj(FF) {
+       return FF._currentEncoder
+     }
+ 
+     function Oj(FF) {
+       return FF.createBindGroupLayout({
+         label: "lite-scene-equivalent",
+         entries: [{
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L7) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   38480: (CC, DC, lC) => {
+   38655: (FF, jF, pF) => {
+     function HF(FF) {
+       return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L12-L13) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L8)

```diff
-       j: () => kD,
+       h: () => tF,
+       i: () => WF,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L14` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L15-L16) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L10-L14)

```diff
-       o: () => QD,
-       q: () => hD,
-       u: () => ED,
-       y: () => cD,
-       B: () => yD
+       n: () => HF,
+       q: () => vF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L16-L163` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L18) · [Before (L16-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L16-L163)

```diff
-     const oC = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       aC = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       PC = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       AC = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       KC = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       LC = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       vC = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       bC = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       cC = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       hC = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       kC = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       QC = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       rC = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       yC = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       iC = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       XC = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const oF = "https://discord.gg/playbloxd";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L166` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L21-L45) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L166)

```diff
-       return QD(CC).includes(DC)
+       return "download" === FF ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${FF}Title`,
+         help: `wasmUnsupported:${FF}Help${jF?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L169-L171` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L48-L52) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L169-L171)

```diff
-     function QD(CC) {
-       if (!(CC in AD)) throw new Error(`Invalid sound group ${CC}`);
-       return Object.keys(AD[CC].sounds)
+     function WF(FF, jF) {
+       return {
+         ...vF(FF, jF),
+         help: jF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L176-L177` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L56-L64) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L176-L177)

```diff
-       let DC = rD.get(CC);
-       return void 0 === DC && (DC = [...KD.keys()].filter((DC => DC.startsWith(CC))), rD.set(CC, DC)), DC
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${FF}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L182-L191` → after: `L67-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L67-L77) · [Before (L182-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L182-L191)

```diff
-     function RD(CC) {
-       const DC = yD(CC),
-         lC = DC[Math.floor(Math.random() * DC.length)];
-       if (DC.length > 1) {
-         const DC = function(CC, DC) {
-           const lC = `${DC}\n${CC}`;
-           let oC = XD.get(lC);
-           return void 0 === oC && (oC = yD(CC).filter((CC => KD.get(CC).group === DC)), XD.set(lC, oC)), oC
-         }(CC, KD.get(lC).group);
-         DC.length > 1 ? iD.set(lC, DC) : iD.delete(lC)
+     function KF(FF, jF) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: jF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: FF.code
+         },
+         discordLink: jF,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L196-L197` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L81-L90) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L196-L197)

```diff
-     function ED(CC) {
-       return iD.get(CC)
+     function zF() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L208-L218` → after: `L93-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L93-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/261.js#L93-L104) · [Before (L208-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/261.js#L208-L218)

```diff
-     function PC(CC, DC) {
-       const lC = () => {
-         if (function(CC) {
-             return "loaded" === CC.state() && !CC.playing() && !CC._playLock
-           }(CC)) {
-           for (const DC of aC) CC.off(DC, lC);
-           CC.unload(), null === DC || void 0 === DC || DC()
-         }
-       };
-       for (const oC of aC) CC.on(oC, lC);
-       lC()
+     function CF(FF, jF, pF) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: pF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: FF.reason
+         },
+         discordLink: null === FF.name,
+         confirm: jF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L7)

```diff
-   41208: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => KC,
-       g: () => PC
+   38668: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       CreateCustomLobby: () => MF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L69` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L34) · [Before (L9-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L9-L69)

```diff
-     var oC = lC(3009);
-     let aC = null;
- 
-     function PC(CC) {
-       return null !== aC && CC === aC
-     }
- 
-     function AC() {
-       this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
-     }
-     class KC {
-       constructor(CC, DC) {
-         this.version = "0.7.0";
-         var lC = Object.assign({}, new AC, DC || {});
-         this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter … [truncated]
-           dx: 0,
- ... (45 more removed lines; see GitHub link above)
+     pF(38670);
+     var HF = pF(5785),
+       oF = pF(51),
+       vF = pF(1920),
+       WF = pF(1233),
+       tF = pF.n(WF),
+       KF = pF(4638),
+       zF = pF(1252),
+       CF = pF(1324),
+       qF = pF(5744),
+       gF = pF(1665),
+       iF = pF(38672),
+       lF = pF(1314),
+       sF = pF(1537),
+       ZF = pF(1730),
+       yF = pF(20),
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L72-L74` → after: `L37-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L37-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L37-L62) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L72-L74)

```diff
-       window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
-       var DC = {
-         passive: !0
+       var jF, pF, WF, MF;
+       let {
+         gameNameWithVariation: TF,
+         close: LF,
+         initialDefaultGamemode: xF
+       } = FF;
+       const {
+         t: fF
+       } = (0, lF.C)(), aF = (0, ZF.useNavigatePreserveSearch)(), [VF, EF] = (0, oF.useState)("Enter"), [dF, nF] = (0, oF.useState)(""), BF = oF.useRef(null), AF = null === (jF = hF.c[TF]) || void 0 === jF ? void 0 : jF.showWorldsInsteadOfCustomLobbies, UF = AF ? 1 : null === (pF  … [truncated]
+       xF || (xF = "classic_creative" === TF || "classic_creativeFlat" === TF ? "creative" : "classic" === TF ? "peaceful" : "survival");
+       const SF = {
+         baseOptions: {
+           gameNameWithVariation: AF ? "classic" : TF,
+           name: "",
+           visibility: "unlisted"
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L76-L126` → after: `L64-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L64-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L64-L90) · [Before (L76-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L76-L126)

```diff
-       CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
-         passive: !1
-       }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC) … [truncated]
-     }
-     var bC = 0,
-       cC = 0,
-       hC = null;
- 
-     function kC(CC, DC) {
-       DC.preventDefault(), QC(DC)
-     }
- 
-     function QC(CC) {
-       let DC = !1;
-       for (let lC = 0; lC < CC.touches.length; ++lC)
-         if (CC.touches[lC].identifier === hC) {
- ... (35 more removed lines; see GitHub link above)
+       AF && (SF.worldOptions = {
+         defaultGamemode: xF,
+         disableProtectors: !1,
+         spawnProtection: !0,
+         disableTpRequests: !1,
+         disableTribeCreation: !1,
+         disableLobbySpawn: !1,
+         voidDeathHeight: -1e4,
+         worldBorder: null,
+         disableFallDamage: !0,
+         disableMobs: !1,
+         worldGenSeed: "",
+         enableSmpMarketplace: !1,
+         enableSurvivalGuns: !1,
+         enableSpawnReset: !1,
+         enableDayNight: !0
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L130-L143` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L93-L100) · [Before (L130-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L130-L143)

```diff
-     function XC(CC, DC) {
-       var lC = DC.movementX || DC.mozMovementX || 0,
-         oC = DC.movementY || DC.mozMovementY || 0;
-       if (DC.touches && 0 === (lC | oC)) {
-         var aC = function(CC) {
-           QC(CC);
-           for (let DC = 0; DC < CC.changedTouches.length; ++DC)
-             if (CC.changedTouches[DC].identifier == hC) {
-               const lC = CC.changedTouches[DC],
-                 oC = [lC.clientX - bC, lC.clientY - cC];
-               return bC = lC.clientX, cC = lC.clientY, oC
-             } return console.error(`Did not find touch id ${hC}`), [0, 0]
-         }(DC);
-         lC = aC[0], oC = aC[1]
+       function PF(FF, jF) {
+         cF({
+           ...wF,
+           listedOptions: {
+             ...wF.listedOptions,
+             [FF]: jF
+           }
+         })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L148-L159` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L103-L110) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L148-L159)

```diff
-     function RC(CC, DC) {
-       uC(CC, DC);
-       var lC = 1;
-       switch (DC.deltaMode) {
-         case 0:
-           lC = 1;
-           break;
-         case 1:
-           lC = 12;
-           break;
-         case 2:
-           lC = CC.element.clientHeight || window.innerHeight
+       function NF(FF, jF) {
+         cF({
+           ...wF,
+           worldOptions: {
+             ...wF.worldOptions,
+             [FF]: jF
+           }
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L196-L202` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L113-L140) · [Before (L196-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L196-L202)

```diff
-     function uC(CC, DC) {
-       var lC = CC._modifiersHeldThroughBlur;
-       if (lC && DC.isTrusted && document.hasFocus())
-         for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
-     }
- 
-     function jC(CC, DC) {
+       function Fj(FF) {
+         cF({
+           ...wF,
+           mapOptions: {
+             ...wF.mapOptions,
+             ...FF
+           }
+         })
+       }(0, oF.useEffect)((() => {
+         qF.c.getNewStarterName().then((FF => {
+           cF((jF => "" !== jF.baseOptions.name ? jF : {
+             ...jF,
+             baseOptions: {
+               ...jF.baseOptions,
+               name: FF
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L204-L230` → after: `L142-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L142-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L142-L182) · [Before (L204-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L204-L230)

```diff
-           code: DC,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         oC = aC;
-       aC = lC;
-       try {
-         SC(DC, !1, CC, lC)
-       } finally {
-         aC = oC
-       }
-     }
- 
-     function SC(CC, DC, lC, oC) {
-       var aC = lC._keyBindmap[CC];
-       aC && (BC(lC._keyStates[CC], DC) && (lC._keyStates[CC] = DC, aC.forEach((CC => {
- ... (11 more removed lines; see GitHub link above)
+           tpRequests: {
+             isEnabled: () => !wF.worldOptions.disableTpRequests,
+             gR: FF => {
+               NF("disableTpRequests", !FF)
+             }
+           },
+           spawnProtection: {
+             isEnabled: () => wF.worldOptions.spawnProtection,
+             gR: FF => {
+               NF("spawnProtection", FF)
+             }
+           },
+           spawnReset: {
+             isEnabled: () => wF.worldOptions.enableSpawnReset,
+             gR: FF => {
+               NF("enableSpawnReset", FF)
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L232-L237` → after: `L184-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L184-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L184-L475) · [Before (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L232-L237)

```diff
-         }(CC, DC, lC, oC)
-       }))), "button" in oC || (lC.ZN && !oC.defaultPrevented && oC.preventDefault(), lC.stopPropagation && oC.stopPropagation()))
-     }
- 
-     function BC(CC, DC) {
-       return CC ? !DC : DC
+         },
+         pj = "Enter" !== VF,
+         Hj = (0, IF.jsx)(DF.d, {
+           className: "NameInput",
+           label: "general:name",
+           disabled: "Enter" !== VF,
+           children: (0, IF.jsx)(vF.e, {
+             domRef: BF,
+             onValueChange: (FF, jF) => {
+               const pF = (0, OF.ub)(FF);
+               kF("name", pF), BF.current.value = pF
+             },
+             maxLength: OF.N,
+             defaultValue: wF.baseOptions.name
+           })
+         });
+ ... (276 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L240` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L478) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L240)

```diff
-   38794: (CC, DC, lC) => {
+   38677: (FF, jF, pF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L245-L250` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L482) · [Before (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L245-L250)

```diff
-     var oC = lC(81),
-       aC = lC(1692),
-       PC = lC(2256),
-       AC = lC(38785),
-       KC = lC(702),
-       LC = lC(1214),
+     var HF = pF(1233),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L252-L267` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L484-L486) · [Before (L252-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L252-L267)

```diff
-       bC = lC(1431);
-     const cC = [hC()];
- 
-     function hC() {
-       return {
-         source: null,
-         direction: null,
-         hG: null,
-         timeout: void 0,
-         writtenAngle: null
-       }
-     }
- 
-     function kC(CC) {
-       return cC.find((DC => null !== DC.source && DC.source === CC))
-     }
+       vF = pF(51),
+       WF = pF(5738),
+       tF = pF(1429);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L270-L318` → after: `L489-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L489-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L489-L502) · [Before (L270-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L270-L318)

```diff
-       clearTimeout(CC.timeout), CC.source = null, CC.direction = null, CC.writtenAngle = null, CC.hG && (CC.hG.style.rotate = "")
-     }
-     const rC = (0, oC.memo)((function() {
-       const [, CC] = (0, oC.useReducer)((CC => CC + 1), 0);
-       return (0, aC.h)("damagedByOtherPlayer", (DC => {
-         let {
-           ro: lC,
-           direction: oC
-         } = DC;
-         const aC = lC || "nonDirectional",
-           PC = function(CC) {
-             var DC;
-             const lC = null !== (DC = kC(CC)) && void 0 !== DC ? DC : cC.find((CC => null === CC.source));
-             if (lC) return lC;
-             const oC = {
-               source: null,
- ... (33 more removed lines; see GitHub link above)
+       let {
+         locked: jF,
+         children: pF
+       } = FF;
+       const HF = (0, vF.useRef)(null),
+         KF = (0, WF.d)(HF, "y");
+       return (0, tF.jsx)("div", {
+         ref: HF,
+         className: oF()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: KF.before,
+           CreateCustomLobbyBodyMoreBelow: KF.after
+         }),
+         "data-pad-ignore": jF || void 0,
+         children: pF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L330` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L506) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L330)

```diff
-   38802: (CC, DC, lC) => {
+   38672: (FF, jF, pF) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L333` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L509) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L333)

```diff
-       g: () => jC
+       f: () => gF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L335-L362` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L511-L517) · [Before (L335-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L335-L362)

```diff
-     var oC = lC(81),
-       aC = lC(22),
-       PC = lC(38785),
-       AC = lC(38804),
-       KC = lC(38529),
-       LC = lC(38660),
-       vC = lC(2215),
-       bC = lC(2256),
-       cC = lC(1431);
-     const hC = 20 * Math.PI / 180,
-       kC = new Map,
-       QC = 25 * Math.PI / 180,
-       rC = Array.from({
-         length: 6
-       }, (() => ({
-         kind: null,
- ... (12 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(1571),
+       vF = pF(1314),
+       WF = pF(1545),
+       tF = pF(5115),
+       KF = pF(6197),
+       zF = pF(1429);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L365-L416` → after: `L520-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L520-L553) · [Before (L365-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L365-L416)

```diff
-       const DC = "combat" === CC.kind || "explosion" === CC.kind,
-         lC = null !== iC && null !== CC.writtenAngle && function(CC, DC, lC, oC) {
-           const aC = DC.width / 3.8,
-             PC = (oC ? .7 : .35) * aC + 1,
-             AC = (oC ? .175 : .1) * aC + 1,
-             KC = DC.width / 2 - AC,
-             LC = Math.sin(CC),
-             vC = Math.cos(CC),
-             bC = DC.left + DC.width / 2 + LC * KC,
-             cC = DC.top + DC.height / 2 - vC * KC,
-             hC = Math.abs(vC) * PC + Math.abs(LC) * AC,
-             kC = Math.abs(LC) * PC + Math.abs(vC) * AC;
-           return lC.some((CC => bC + hC > CC.left - RC && bC - hC < CC.right + RC && cC + kC > CC.top - RC && cC - kC < CC.bottom + RC))
-         }(CC.writtenAngle, iC, XC, DC);
-       lC !== CC.away && CC.hG && (CC.away = lC, CC.hG.classList.toggle("SoundCueAway", lC))
-     }
- ... (36 more removed lines; see GitHub link above)
+       let {
+         loading: jF,
+         schematics: pF,
+         onSchematicPicked: HF,
+         selectedSchematicIdList: oF = [],
+         disableAutoExport: KF
+       } = FF;
+       const {
+         t: CF
+       } = (0, vF.C)();
+       return (0, zF.jsxs)("div", {
+         className: "SchematicList",
+         children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
+           className: "NoSchematicsText",
+           children: CF("worldBuilder:noSavedSchematic")
+         }), !jF && pF.map((FF => (0, zF.jsx)(tF.f, {
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L420-L451` → after: `L557-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L557-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L557-L592) · [Before (L420-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L420-L451)

```diff
-       xC = CC;
-       for (const DC of rC) null !== DC.kind && uC(DC, CC)
-     }
-     const SC = (0, oC.memo)((function() {
-         const CC = (0, oC.useRef)(null);
-         return (0, oC.useEffect)((() => {
-           const DC = CC.current,
-             lC = () => {
-               const {
-                 anywhere: CC,
-                 boxes: lC
-               } = (0, LC.d)();
-               DC.classList.toggle("SoundDirectionsHidden", CC), iC = DC.getBoundingClientRect(), XC = lC;
-               for (const DC of rC) EC(DC)
-             };
-           let oC = 0;
- ... (16 more removed lines; see GitHub link above)
+       let {
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: oF
+       } = FF;
+       const {
+         t: WF
+       } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
+       return (0, zF.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
+           children: [(0, zF.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: WF("worldBuilder:schematicList")
+           }), (0, zF.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L453-L526` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L594-L595) · [Before (L453-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L453-L526)

```diff
-         }), []), (0, cC.jsx)("div", {
-           ref: CC,
-           className: "SoundDirections",
-           children: rC.map(((CC, DC) => (0, cC.jsx)("div", {
-             ref: DC => {
-               CC.hG = DC
-             },
-             className: "SoundCue SoundCueIdle"
-           }, DC)))
-         })
-       })),
-       BC = (0, oC.memo)((function() {
-         const {
-           clientEscMenuOptions: CC
-         } = (0, aC.n)(["clientEscMenuOptions"]);
-         return CC.showSoundDirections ? (0, cC.jsxs)(cC.Fragment, {
- ... (58 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L530-L532` → after: `L599-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L599-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L599-L613) · [Before (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L530-L532)

```diff
-       return PC.add(CC), () => {
-         PC.delete(CC)
-       }
+       let {
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: HF
+       } = FF;
+       oF.NotificationProvider.showCustomPopup({
+         body: FF => (0, zF.jsx)(qF, {
+           ownedSchematics: jF,
+           currentWorldSchematicId: pF,
+           onClose: FF
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: HF,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L535` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L616) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L535)

```diff
-   38638: (CC, DC, lC) => {
+   38674: (FF, jF, pF) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L538` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L619) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L538)

```diff
-       g: () => PC
+       f: () => CF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L540-L544` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L621-L627) · [Before (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L540-L544)

```diff
-     let oC = !1;
- 
-     function aC() {
-       return oC
-     }
+     pF(51);
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(5785),
+       WF = pF(344),
+       tF = pF(1314),
+       KF = pF(1429);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L547-L673` → after: `L630-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L630-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L630-L655) · [Before (L547-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L547-L673)

```diff
-       return oC !== CC && (oC = CC, !0)
-     }
-   },
-   43177: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       startPadGameplay: () => xC
-     });
-     lC(43067);
-     var oC = lC(43072),
-       aC = lC(2656),
-       PC = lC(22),
-       AC = lC(41175),
-       KC = lC(2536),
-       LC = lC(41202),
-       vC = lC(29),
-       bC = lC(2551),
- ... (111 more removed lines; see GitHub link above)
+       let {
+         value: jF,
+         onChange: pF,
+         showAll: HF,
+         disabled: zF = !1
+       } = FF;
+       const {
+         t: CF
+       } = (0, tF.C)();
+       return (0, KF.jsxs)("div", {
+         className: oF()("BloxdForm GamemodeForm", {
+           BasicOptions: !HF
+         }),
+         children: [(0, KF.jsx)("div", {
+           className: "SectionTitle",
+           children: CF("classic:defaultGamemode")
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L675-L678` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L657-L658) · [Before (L675-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L675-L678)

```diff
-             isPlayerDead: () => {
-               var CC;
-               const DC = (0, bC.e)();
-               return !1 === (null === (CC = DC.iZ.woC(DC.GV)) || void 0 === CC ? void 0 : CC.isAlive)
+             style: {
+               "--background-image": `url(${WF.y[FF]})`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L680-L768` → after: `L660-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L660-L663) · [Before (L680-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L680-L768)

```diff
-             isReplayMode: () => {
-               var CC, DC;
-               return !(null === (CC = (0, bC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC || !DC.isReplayMode())
-             },
-             isFreeCameraOn: () => {
-               var CC, DC, lC;
-               return !(null === (CC = (0, bC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC || null === (lC = DC.freeCameraController) || void 0 === lC || !lC.isEnabled())
-             },
-             targetsBlock: () => !!(0, bC.e)().KlC,
-             selectedSlotEmpty: () => {
-               var CC;
-               const DC = (0, bC.e)();
-               return !(null !== (CC = DC.iZ.PoC(DC.GV)) && void 0 !== CC && CC.getItemAtSelectedSlot())
-             },
-             pickBlockAllowed: () => {
-               const CC = (0, bC.e)().vx;
- ... (73 more removed lines; see GitHub link above)
+             children: WF.w[FF]
+           }, FF) : null))
+         })]
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L772-L808` → after: `L667-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L667-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L667-L701) · [Before (L772-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L772-L808)

```diff
-       return Math.max(-oC, Math.min(oC, CC))
-     }
- 
-     function kC(CC, DC, lC) {
-       const oC = Math.cos(DC);
-       return lC[0] = oC * Math.sin(CC), lC[1] = -Math.sin(DC), lC[2] = oC * Math.cos(CC), lC
-     }
- 
-     function QC(CC, DC, lC, oC) {
-       const aC = Math.sqrt(CC * CC + lC * lC);
-       return aC < PC && Math.abs(DC) < PC || (aC >= PC && (oC.heading = Math.atan2(CC, lC)), oC.pitch = hC(Math.atan2(-DC, aC) + 0)), oC
-     }
- 
-     function rC(CC, DC) {
-       return QC(CC[0], CC[1], CC[2], DC)
-     }
- ... (21 more removed lines; see GitHub link above)
+       let {
+         mapTypes: jF,
+         value: pF,
+         onChange: HF,
+         showAll: zF,
+         disabled: CF = !1,
+         children: qF
+       } = FF;
+       const {
+         t: gF
+       } = (0, tF.C)();
+       return (0, KF.jsxs)("div", {
+         className: oF()("BloxdForm MapTypeForm", {
+           BasicOptions: !zF
+         }),
+         children: [(0, KF.jsx)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L812-L837` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/262.js#L705) · [Before (L812-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/262.js#L812-L837)

```diff
-   41104: (CC, DC, lC) => {
-     function oC(CC, DC, lC, oC, aC) {
-       var PC = {};
-       return Object.keys(oC).forEach((function(CC) {
-         PC[CC] = oC[CC]
-       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
-         return oC(CC, DC, lC) || lC
-       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
-     }
-     lC.d(DC, {
-       d: () => oC
-     })
-   },
-   41098: (CC, DC, lC) => {
-     function oC(CC, DC, lC, oC) {
-       lC && Object.defineProperty(CC, DC, {
- ... (10 more removed lines; see GitHub link above)
+   38670: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L6)

```diff
-   43414: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       LobbyManageView: () => RD
+   38672: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => CF,
+       f: () => gF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L62` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L15) · [Before (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L62)

```diff
-     var oC = lC(81),
-       aC = lC(1727),
-       PC = lC(39073),
-       AC = lC(3582),
-       KC = lC(3589),
-       LC = lC(3564),
-       vC = lC(38714);
- 
-     function bC() {
-       const [CC, DC] = (0, oC.useState)(new Map);
-       return {
-         get: DC => CC.get(DC),
-         hold: (0, oC.useCallback)(((CC, lC, oC) => {
-           DC((DC => new Map(DC).set(CC, lC))), oC.then((() => {
-             DC((DC => {
-               const lC = new Map(DC);
- ... (39 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(1571),
+       vF = pF(1314),
+       WF = pF(1545),
+       tF = pF(5115),
+       KF = pF(6197),
+       zF = pF(1429);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L66` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L19-L23) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L66)

```diff
-         status: DC
+         loading: jF,
+         schematics: pF,
+         onSchematicPicked: HF,
+         selectedSchematicIdList: oF = [],
+         disableAutoExport: KF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L68-L74` → after: `L25-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L25-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L25-L50) · [Before (L68-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L68-L74)

```diff
-       return (0, TC.jsx)("span", {
-         className: hC()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !DC.ok
-         }),
-         children: (0, TC.jsx)(ZC.b, {
-           text: DC.text
-         })
+       const {
+         t: CF
+       } = (0, vF.C)();
+       return (0, zF.jsxs)("div", {
+         className: "SchematicList",
+         children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
+           className: "NoSchematicsText",
+           children: CF("worldBuilder:noSavedSchematic")
+         }), !jF && pF.map((FF => (0, zF.jsx)(tF.f, {
+           source: {
+             type: "schematic",
+             schematic: FF
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L80-L85` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L56-L58) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L80-L85)

```diff
-         names: DC,
-         cap: lC,
-         filterFrom: aC,
-         moreLabel: PC,
-         reveal: AC = null,
-         renderRow: KC
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: oF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L89-L96` → after: `L62-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L62-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L62-L86) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L89-L96)

```diff
-       } = (0, kC.E)(), [vC, bC] = (0, oC.useState)(!1), [cC, hC] = (0, oC.useState)(""), rC = vC || null !== AC && DC.indexOf(AC) >= lC, iC = (rC || DC.length <= lC) && null !== aC && DC.length > aC, XC = cC.trim().toLowerCase();
-       let RC = rC ? DC : DC.slice(0, lC);
-       return iC && "" !== XC && (RC = RC.filter((CC => CC.toLowerCase().includes(XC)))), (0, TC.jsxs)(TC.Fragment, {
-         children: [iC && (0, TC.jsx)(UC.c, {
-           className: "LobbyManageFilter",
-           placeholderText: LC("lobbyManage:findName"),
-           ariaLabel: LC("lobbyManage:findName"),
-           onValueChange: CC => {
+       } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
+       return (0, zF.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
+           children: [(0, zF.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: WF("worldBuilder:schematicList")
+           }), (0, zF.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: WF("worldBuilder:clickSchematicForOptions")
+           }), (0, zF.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, zF.jsx)(CF, {
+               loading: !1,
+               schematics: jF,
+               onSchematicPicked: FF => {
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L120-L125` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L98-L100) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L120-L125)

```diff
-         value: DC,
-         placeholder: lC,
-         ariaLabel: aC,
-         maxLength: PC,
-         wide: AC = !1,
-         onSave: KC
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: HF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L127-L151` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L102-L106) · [Before (L127-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L127-L151)

```diff
-       const LC = (0, oC.useRef)(null),
-         [vC, bC] = (0, oC.useState)(0),
-         cC = (0, oC.useRef)(!0),
-         kC = (0, oC.useRef)(null),
-         QC = (0, oC.useRef)({
-           value: DC,
-           onSave: KC
-         });
-       QC.current = {
-         value: DC,
-         onSave: KC
-       };
-       const rC = () => {
-         const CC = kC.current;
-         kC.current = null, null !== CC && CC !== QC.current.value && QC.current.onSave(CC).then((() => {
-           cC.current && bC((CC => CC + 1))
- ... (9 more removed lines; see GitHub link above)
+       oF.NotificationProvider.showCustomPopup({
+         body: FF => (0, zF.jsx)(qF, {
+           ownedSchematics: jF,
+           currentWorldSchematicId: pF,
+           onClose: FF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L153-L382` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L108-L110) · [Before (L153-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L153-L382)

```diff
-         onBlur: rC,
-         children: (0, TC.jsx)(UC.c, {
-           domRef: LC,
-           defaultValue: DC,
-           placeholderText: lC,
-           ariaLabel: aC,
-           maxLength: PC,
-           onValueChange: CC => {
-             kC.current = CC
-           },
-           onEnter: rC
-         })
-       })
-     }
-     const eC = ["mod", "coOwner"],
-       qC = {
- ... (214 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: HF,
+         unlockPointerKey: "schematicListPopup"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L389-L391` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L135) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L389-L391)

```diff
-         manage: AC,
-         focusRequest: KC,
-         onFocused: LC
+         onFilePicked: jF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L395-L416` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L139-L148) · [Before (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L395-L416)

```diff
-       } = (0, kC.E)(), bC = (0, RC.g)("players"), cC = (0, RC.g)("hiddenPlayerNames"), hC = (0, oC.useRef)(null), {
-         state: rC
-       } = AC, iC = null === bC.localId ? null : null !== (DC = null === (lC = bC.byId[bC.localId]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : null, [XC] = (0, oC.useState)((() => (0, xC.o)(rC, iC))), nC = (0, xC.m)(XC, rC, iC), [wC, uC] = (0, oC.useState)(!1), j … [truncated]
-       (0, oC.useEffect)((() => {
-         var CC, DC;
-         if (null === KC) return;
-         const lC = null === (CC = hC.current) || void 0 === CC ? void 0 : CC.querySelector(`[data-lobby-manage-row="${CSS.escape(KC.name)}"]`);
-         null === lC || void 0 === lC || lC.scrollIntoView({
-           block: "center"
-         }), null === lC || void 0 === lC || null === (DC = lC.querySelector(".ProfilePreview")) || void 0 === DC || DC.focus({
-           preventScroll: !0
-         }), LC(KC.seq)
-       }), [null === KC || void 0 === KC ? void 0 : KC.seq]);
-       const BC = CC => (DC, lC) => (0, TC.jsx)(tC, {
-         name: DC,
-         place: (0, xC.d)(rC, DC),
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lF.C)(), [HF, oF] = (0, CF.useState)(null), {
+         getRootProps: vF,
+         getInputProps: WF,
+         isDragActive: KF
+       } = (0, tF.d)({
+         onDrop: FF => {
+           FF.length > 0 && oF(FF[0])
+         },
+         useFsAccessApi: !1
+       }), qF = HF && HF.size > 1024 * iF.od;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L418-L436` → after: `L150-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L150-L171) · [Before (L418-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L418-L436)

```diff
-         ref: hC,
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [nC.here.length > 0 && (0, TC.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, TC.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, TC.jsx)(yC.c, {
-               label: vC("lobbyManage:here"),
-               meta: rC.here.length
-             }), jC >= xC.n && !wC && (0, TC.jsxs)(EC.M, {
-               className: "LobbyManageTitleAction SmallTextLight",
-               padDestructive: !0,
-               disabled: AC.isPending("kickAll"),
-               onClick: () => {
-                 uC(!0)
-               },
- ... (3 more removed lines; see GitHub link above)
+         className: "SchematicUploadContainer",
+         children: [(0, ZF.jsxs)("div", {
+           ...vF({
+             className: zF()("SchematicUpload", {
+               ActiveDrag: KF
+             })
+           }),
+           children: [(0, ZF.jsx)("input", {
+             ...WF({
+               accept: ".bloxdschem"
+             })
+           }), !KF && HF ? (0, ZF.jsxs)(ZF.Fragment, {
+             children: [(0, ZF.jsx)("div", {
+               className: zF()("SchematicUploadIcon", "Active", {
+                 TooBig: qF
+               }),
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L438-L443` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L173-L177) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L438-L443)

```diff
-           }), wC && jC >= xC.n && (0, TC.jsxs)("div", {
-             className: "LobbyManageConfirm",
-             children: [(0, TC.jsx)("span", {
-               className: "LobbyManageConfirmText",
-               children: vC("lobbyManage:kickAllConfirm", {
-                 count: jC
+           }) : (0, ZF.jsxs)(ZF.Fragment, {
+             children: [(0, ZF.jsx)("div", {
+               className: "SchematicUploadIcon",
+               children: (0, ZF.jsx)(sF.e, {
+                 name: "up-from-bracket"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L445-L464` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L179-L181) · [Before (L445-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L445-L464)

```diff
-             }), (0, TC.jsxs)("div", {
-               className: "LobbyManageButtons",
-               children: [(0, TC.jsx)(EC.J, {
-                 className: "LobbyManageIconButton SmallTextLight",
-                 analyticsClick: {
-                   id: "lobby_manage.kick_all"
-                 },
-                 onClick: () => {
-                   uC(!1), AC.send({
-                     type: "kickAll"
-                   }, "kickAll")
-                 },
-                 children: vC("lobbyManage:kickAll")
-               }), (0, TC.jsx)(EC.h, {
-                 className: "LobbyManageIconButton SmallTextLight",
-                 onClick: () => {
- ... (4 more removed lines; see GitHub link above)
+             }), (0, ZF.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: pF("worldBuilder:dragAFileHere")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L493-L636` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L184-L192) · [Before (L493-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L493-L636)

```diff
-         }), nC.banned.length > 0 && (0, TC.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, TC.jsx)(yC.c, {
-             label: vC("lobbyManage:banned"),
-             meta: nC.banned.length
-           }), (0, TC.jsx)(MC, {
-             names: nC.banned,
-             cap: 5,
-             filterFrom: 20,
-             moreLabel: vC("lobbyManage:allCount", {
-               count: nC.banned.length
-             }),
-             reveal: null !== (PC = null === KC || void 0 === KC ? void 0 : KC.name) && void 0 !== PC ? PC : null,
-             renderRow: BC("banned")
-           })]
-         })]
- ... (128 more removed lines; see GitHub link above)
+         }), (0, ZF.jsx)(gF.l, {
+           disabled: qF || !HF,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !qF && HF && jF(HF)
+           },
+           children: qF ? pF("worldBuilder:fileTooBig", {
+             maxSizeKb: iF.od
+           }) : pF("worldBuilder:upload")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L643-L644` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L199-L202) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L643-L644)

```diff
-         manage: DC,
-         listing: lC
+         ownedSchematics: jF,
+         onClose: pF,
+         onChosenPreset: HF,
+         onChosenFile: oF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L648-L660` → after: `L206-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L206-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L206-L222) · [Before (L648-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L648-L660)

```diff
-       } = (0, kC.E)(), PC = (CC, lC) => ((0, aC.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: CC
-       }), DC.send({
-         type: "setListing",
-         field: CC,
-         value: lC
-       }, `listing:${CC}`)), AC = CC => {
-         const lC = DC.statusOf(`listing:${CC}`);
-         return lC && !lC.ok && (0, TC.jsx)("div", {
-           className: "LobbyManageFieldError",
-           children: (0, TC.jsx)(dC, {
-             status: lC
+       } = (0, lF.C)();
+       return (0, ZF.jsxs)(ZF.Fragment, {
+         children: [(0, ZF.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: vF("worldBuilder:loadSchematic")
+         }), (0, ZF.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: vF("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, ZF.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, ZF.jsx)(WF.d, {
+             schematics: jF,
+             onSchematicPicked: FF => {
+               HF(FF.schematicId), pF()
+             },
+             loading: !1,
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L662-L698` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L224-L234) · [Before (L662-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L662-L698)

```diff
-         })
-       };
-       return (0, TC.jsxs)("div", {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, TC.jsx)(yC.c, {
-           label: oC("lobbyManage:inWorldsList")
-         }), (0, TC.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, TC.jsx)("div", {
-             className: "SliderText",
-             children: oC("lobbyManage:description")
-           }), (0, TC.jsx)(IC, {
-             value: lC.description,
-             ariaLabel: oC("lobbyManage:description"),
-             wide: !0,
-             onSave: CC => PC("description", CC)
- ... (21 more removed lines; see GitHub link above)
+         }), (0, ZF.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: vF("worldBuilder:uploadNewSchematic")
+         }), (0, ZF.jsx)(yF, {
+           onFilePicked: async FF => {
+             try {
+               await oF(FF)
+             } catch (jF) {
+               console.warn("Schematic upload failed", jF)
+             } finally {
+               pF()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L916-L917` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L248-L252) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L916-L917)

```diff
-         manage: lC,
-         lobbyName: oC
+         ownedSchematics: pF,
+         onClose: HF,
+         onChosenEdit: oF,
+         onChosenNew: vF,
+         onChosenDownload: tF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L921-L929` → after: `L256-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L256-L264) · [Before (L921-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L921-L929)

```diff
-       } = (0, kC.E)(), {
-         state: AC
-       } = lC, KC = bC(), LC = null !== (DC = AC.whitelist) && void 0 !== DC ? DC : [];
-       return (0, TC.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, TC.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, TC.jsx)(yC.c, {
-             label: PC("worldSocial:whoCanJoin")
+       } = (0, lF.C)(), [zF, qF] = (0, CF.useState)("choose"), [iF, sF] = (0, CF.useState)(null), [yF, JF] = (0, CF.useState)(null);
+       return (0, ZF.jsxs)(ZF.Fragment, {
+         children: [(0, ZF.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: KF("worldBuilder:saveSchematic")
+         }), "choose" === zF && (0, ZF.jsxs)(ZF.Fragment, {
+           children: [(0, ZF.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: KF("worldBuilder:overwriteOneOfYourSchematics")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L931-L932` → after: `L266-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L266-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L266-L292) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L931-L932)

```diff
-             className: "LobbyManageModeText",
-             children: PC(`worldSocial:${AC.visibility}`)
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, ZF.jsx)(WF.d, {
+               schematics: pF,
+               onSchematicPicked: FF => {
+                 sF(FF.schematicId), JF("existing"), qF("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+             })
+           }), (0, ZF.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: KF("general:otherOptions")
+           }), (0, ZF.jsxs)("div", {
+             className: "OtherOptions",
+             children: [(0, ZF.jsx)(gF.l, {
+               className: "ChooseUploadSchematicButton",
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L934-L940` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L294-L298) · [Before (L934-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L934-L940)

```diff
-         }), "whitelist" === AC.visibility && AC.you.canEditWhitelist && (0, TC.jsx)(YC, {
-           state: AC,
-           lobbyName: oC,
-           listed: LC,
-           isListed: CC => {
-             var DC;
-             return null !== (DC = KC.get(CC.toLowerCase())) && void 0 !== DC ? DC : (0, mC.o)(LC, CC)
+         }), "choose" !== zF && (0, ZF.jsx)(YF, {
+           type: yF,
+           ownedSchematics: pF,
+           onSubmit: (FF, jF, pF) => {
+             "file" === yF ? tF(jF, FF) : "new" === yF ? vF(jF, pF, FF) : oF(iF, jF, pF, FF), HF()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L942-L956` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L300-L301) · [Before (L942-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L942-L956)

```diff
-           uE: (CC, DC) => {
-             (0, aC.reportAnalyticsClick)(DC ? {
-               id: "lobby_manage.whitelist_add",
-               value: "jc"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const oC = CC.toLowerCase();
-             KC.hold(oC, DC, lC.send(DC ? {
-               type: "whitelistAdd",
-               names: [CC]
-             } : {
-               type: "whitelistRemove",
-               name: CC
-             }, `whitelist:${oC}`))
+           onBack: () => {
+             qF("choose")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L958-L979` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L303) · [Before (L958-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L958-L979)

```diff
-           bZ: async CC => {
-             (0, aC.reportAnalyticsClick)({
-               id: "lobby_manage.whitelist_add",
-               value: "field"
-             });
-             const DC = await lC.send({
-               type: "whitelistAdd",
-               names: [CC]
-             }, "whitelist-field");
-             return DC.ok ? {
-               ok: !0
-             } : {
-               ok: !1,
-               error: (0, TC.jsx)(ZC.b, {
-                 text: DC.message
-               })
- ... (6 more removed lines; see GitHub link above)
+           prepopName: "existing" === yF ? null === (jF = pF.find((FF => FF.schematicId === iF))) || void 0 === jF ? void 0 : jF.name : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1099-L1101` → after: `L310-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L310-L314) · [Before (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1099-L1101)

```diff
-         names: DC,
-         pending: lC,
-         onAction: aC
+         type: jF,
+         prepopName: pF,
+         ownedSchematics: HF,
+         onSubmit: oF,
+         onBack: vF
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1105-L1107` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L318-L322) · [Before (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1105-L1107)

```diff
-       } = (0, kC.E)(), AC = (0, oC.useRef)(null), [KC, LC] = (0, oC.useState)(""), vC = () => {
-         const CC = KC.trim();
-         "" !== CC && (aC(CC, "add"), AC.current && (AC.current.value = ""), LC(""))
+       } = (0, lF.C)(), [tF, KF] = (0, CF.useState)(""), [qF, iF] = (0, CF.useState)(""), [sF, yF] = (0, CF.useState)(null), [JF, RF] = (0, CF.useState)(!0), OF = FF => {
+         var oF;
+         FF = null !== (oF = FF) && void 0 !== oF ? oF : tF;
+         const vF = (0, bF.Db)(FF, "new" === jF || "existing" === jF && FF !== pF);
+         return vF ? (yF(WF(vF.translationKey, vF.params)), !1) : "new" === jF && HF.find((jF => jF.name === FF)) ? (yF(WF("worldBuilder:schematicAlreadyExists")), !1) : (yF(null), !0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1110-L1123` → after: `L325-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L325-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L325-L364) · [Before (L1110-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1110-L1123)

```diff
-         className: "LobbyManageNames",
-         children: [DC.map((CC => (0, TC.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, TC.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: CC
-           }), (0, TC.jsx)(EC.h, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: PC("lobbyManage:removeName", {
-               name: CC
-             }),
-             disabled: lC,
-             onClick: () => {
-               aC(CC, "remove")
+         className: "SaveSchematicWindow",
+         children: [(0, ZF.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: WF("general:name")
+         }), (0, ZF.jsx)(DF.e, {
+           className: zF()("SaveSchematicName", {
+             Error: sF
+           }),
+           forcedText: pF,
+           onValueChange: FF => {
+             KF(FF), OF(FF)
+           },
+           placeholderText: WF("worldBuilder:schematicNamePlaceholder"),
+           maxLength: bF.tb
+         }), (0, ZF.jsx)("h2", {
+           className: zF()("SaveSchematicError", {
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1125-L1127` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L366-L370) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1125-L1127)

```diff
-             children: (0, TC.jsx)(QC.b, {
-               name: "xmark"
-             })
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, ZF.jsx)("h1", {
+             className: "SchematicPopupSubtitle",
+             children: WF("existing" === jF ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1129-L1137` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L372-L380) · [Before (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1129-L1137)

```diff
-         }, CC))), (0, TC.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, TC.jsx)(UC.c, {
-             domRef: AC,
-             placeholderText: PC("lobbyManage:namePlaceholder"),
-             ariaLabel: PC("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: CC => {
-               LC(CC)
+         }), "existing" === jF && (0, ZF.jsx)("div", {
+           className: "SaveSchematicLobbyCodeWarning",
+           children: WF("worldBuilder:lobbyCodeWarning")
+         }), (0, ZF.jsxs)("div", {
+           className: "SaveSchematicButtons",
+           children: [(0, ZF.jsx)(gF.l, {
+             className: "SaveSchematicButton",
+             onClick: () => {
+               OF() && oF(JF, tF, qF)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1139-L1142` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L382-L384) · [Before (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1139-L1142)

```diff
-             onEnter: vC
-           }), (0, TC.jsx)(EC.h, {
-             className: "SmallTextLight",
-             disabled: lC || "" === KC.trim(),
+             children: WF("file" === jF ? "general:download" : "general:save")
+           }), (0, ZF.jsx)(gF.H, {
+             className: "SaveSchematicButton",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1144` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L386) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1144)

```diff
-             children: PC("lobbyManage:addHere")
+             children: WF("general:cancel")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1149-L1155` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L391-L394) · [Before (L1149-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1149-L1155)

```diff
-     const vD = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
+     var XF = pF(1324),
+       QF = pF(2007),
+       mF = pF(39141),
+       IF = pF(1252);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1158-L1183` → after: `L397-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L397-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L397-L417) · [Before (L1158-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1158-L1183)

```diff
-       return vD.map((lC => {
-         let {
-           group: oC,
-           title: aC
-         } = lC;
-         const PC = CC.filter((CC => CC.group === oC && void 0 === CC.parent)).map((lC => {
-           const oC = !0 === DC(lC) ? CC.filter((CC => CC.parent === lC.key)) : [];
-           return {
-             rule: lC,
-             children: oC
-           }
-         }));
-         return {
-           group: oC,
-           title: aC,
-           items: PC
- ... (10 more removed lines; see GitHub link above)
+       if ("devDownloadJson" !== FF) ! function(FF, jF) {
+         const pF = XF.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, vF.b)().websocketUrl);
+         let tF = !1;
+         const KF = async (FF, jF) => {
+           if (tF) return;
+           tF = !0;
+           const {
+             gameNameWithVariation: HF,
+             lobbyName: WF
+           } = (0, vF.b)(), KF = {
+             gameNameWithVariation: HF,
+             lobbyName: WF
+           };
+           return await (0, IF.postJsonWithMetricsCookiesAndJsonResponse)(`${pF}/schematic/${FF}`, oF.B[FF].toBuffer({
+             ...KF,
+             ...jF
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1185-L1186` → after: `L419-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L419-L423) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1185-L1186)

```diff
-             rule: DC,
-             children: lC
+             ownedSchematics: jF,
+             onChosenDownload: pF,
+             onChosenEdit: HF,
+             onChosenNew: oF,
+             onClose: vF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1188-L1226` → after: `L425-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L425-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L425-L456) · [Before (L1188-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1188-L1226)

```diff
-           return [DC, ...lC]
-         }))
-       }))
-     }
- 
-     function hD(CC) {
-       let {
-         manage: DC,
-         rowsShown: lC
-       } = CC;
-       const {
-         t: PC
-       } = (0, kC.E)(), AC = (0, RC.g)("hiddenPlayerNames"), {
-         rules: KC
-       } = DC.state, LC = bC(), vC = CC => {
-         const DC = LC.get(CC.key);
- ... (23 more removed lines; see GitHub link above)
+           qF.NotificationProvider.showCustomPopup({
+             body: FF => (0, ZF.jsx)(OF, {
+               ownedSchematics: jF,
+               onChosenDownload: pF,
+               onChosenEdit: HF,
+               onChosenNew: oF,
+               onClose: FF
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: vF,
+             unlockPointerKey: "schematicSaverPopup"
+           })
+         }({
+           ownedSchematics: jF,
+           onChosenDownload: (FF, jF) => {
+             KF("download-schematic", {
+ ... (16 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1228-L1229` → after: `L458-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L458-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L458-L472) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1228-L1229)

```diff
-           ...void 0 === oC ? {} : {
-             op: oC
+           onChosenEdit: (FF, jF, pF, HF) => {
+             KF("save-to-profile", {
+               schematicId: FF,
+               name: jF,
+               description: pF,
+               includeLobbyCode: HF
+             })
+           },
+           onChosenNew: (FF, jF, pF) => {
+             KF("save-to-profile", {
+               schematicId: null,
+               name: FF,
+               description: jF,
+               includeLobbyCode: pF
+             })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1231-L1246` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L474-L475) · [Before (L1231-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1231-L1246)

```diff
-         }, `rule:${CC.key}`, void 0 === oC ? PC("lobbyManage:setJustNow") : void 0)
-       }), [DC, PC]), xC = CC => {
-         const lC = `rule:${CC.key}`;
-         return (0, TC.jsx)(KD, {
-           rule: CC,
-           value: vC(CC),
-           status: DC.statusOf(lC),
-           pending: DC.isPending(lC),
-           hiddenNames: AC,
-           Aq: XC,
-           onAction: EC
-         }, CC.key)
-       };
-       return (0, TC.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: cC.map((CC => {
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === FF) ! function(FF) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1248-L1250` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L477-L480) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1248-L1250)

```diff
-             group: DC,
-             title: lC,
-             items: aC
+             ownedSchematics: jF,
+             onChosenFile: pF,
+             onChosenPreset: HF,
+             onClose: oF
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1252-L1862` → after: `L482-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L482-L487) · [Before (L1252-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1252-L1862)

```diff
-           const AC = aC.filter((CC => {
-             let {
-               rule: DC
-             } = CC;
-             return rC(DC)
-           }));
-           return 0 === AC.length ? null : (0, TC.jsxs)(oC.Fragment, {
-             children: [(0, TC.jsx)(yC.c, {
-               label: PC(lC)
-             }), AC.map((CC => {
-               let {
-                 rule: DC,
-                 children: lC
-               } = CC;
-               return 0 === lC.length ? xC(DC) : (0, TC.jsxs)("div", {
-                 className: "SettingBoxGroup",
- ... (595 more removed lines; see GitHub link above)
+           qF.NotificationProvider.showCustomPopup({
+             body: FF => (0, ZF.jsx)(JF, {
+               ownedSchematics: jF,
+               onChosenFile: pF,
+               onChosenPreset: HF,
+               onClose: FF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1864-L1939` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L489-L491) · [Before (L1864-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1864-L1939)

```diff
-             "aria-pressed": AC,
-             tabIndex: AC ? 0 : -1,
-             onKeyDown: CC => {
-               ((CC, DC) => {
-                 const lC = "ArrowRight" === CC.key || "ArrowDown" === CC.key ? 1 : "ArrowLeft" === CC.key || "ArrowUp" === CC.key ? -1 : 0;
-                 var oC;
-                 0 !== lC && (CC.preventDefault(), null === (oC = cC.current[(DC + lC + bC.length) % bC.length]) || void 0 === oC || oC.focus())
-               })(CC, oC)
-             },
-             onClick: () => {
-               lC(CC)
-             },
-             children: [(0, LC.jsx)("span", {
-               className: "WorldSocialTileIcon",
-               children: (0, LC.jsx)(KC.b, {
-                 name: vC[CC]
- ... (60 more removed lines; see GitHub link above)
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: oF,
+             unlockPointerKey: "schematicLoaderPopup"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1941-L2012` → after: `L493-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L493-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L493-L511) · [Before (L1941-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L1941-L2012)

```diff
-         })
-       })
-     }
-   },
-   38836: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => QC
-     });
-     var oC = lC(81),
-       aC = lC(1312),
-       PC = lC(2139),
-       AC = lC(125),
-       KC = lC(22),
-       LC = lC(1727),
-       vC = lC(3963),
-       bC = lC(35711),
- ... (56 more removed lines; see GitHub link above)
+         }({
+           ownedSchematics: jF,
+           onChosenFile: async FF => {
+             const jF = HF.oq.from(await FF.arrayBuffer()),
+               {
+                 gameNameWithVariation: WF,
+                 lobbyName: tF
+               } = (0, vF.b)();
+             await (0, IF.postBinaryWithMetricsCookiesAndCustomResponse)(`${pF}/schematic/upload-schematic`, oF.B["upload-schematic"].toBuffer({
+               gameNameWithVariation: WF,
+               lobbyName: tF,
+               schematic: jF
+             }), {
+               retries: 1
+             }, IF.HttpPayloadType.json)
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2015-L2292` → after: `L514-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L514-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/263.js#L514-L542) · [Before (L2015-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/263.js#L2015-L2292)

```diff
-           children: [(0, kC.jsx)(hC.b, {
-             name: XC ? "check" : nC ? "up-from-bracket" : "copy"
-           }), " ", QC(XC ? "general:copied" : nC ? "worldSocial:share" : "general:copy")]
-         })]
-       })
-     }
-   },
-   38842: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => kC,
-       i: () => hC,
-       l: () => cC
-     });
-     var oC = lC(682),
-       aC = lC(1312),
-       PC = lC(1887),
- ... (262 more removed lines; see GitHub link above)
+           onClose: () => {
+             KF("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === FF)(0, WF.f)({
+           ownedSchematics: Array.isArray(jF) ? jF : jF.schematics,
+           currentWorldSchematicId: Array.isArray(jF) ? null : jF.currentWorldSchematicId,
+           onClose: () => {
+             KF("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === FF) {
+           var zF;
+           const FF = null !== (zF = jF.schematic) && void 0 !== zF ? zF : jF;
+           (0, RF.h)({
+             schematic: FF,
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [63, 264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   38983: (CC, DC, lC) => {
+   40937: (FF, jF, pF) => {
+     var HF = {
+       "./combat_1.png": 40943,
+       "./dungeon_crumbling_crypt.png": 40948,
+       "./dungeon_frozen_hollow.png": 40954,
+       "./dungeon_wildwood_grove.png": 40963,
+       "./dungeons.png": 40967,
+       "./farming_1.png": 40971,
+       "./fishing_1.png": 40978,
+       "./hub.png": 40981,
+       "./island.png": 40989,
+       "./mining_1.png": 40998,
+       "./mining_1_bridge.png": 41006,
+       "./mining_1_gallery.png": 41015,
+       "./mining_1_hollow.png": 41017,
+       "./mining_1_village.png": 41022
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L6-L7` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L56) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L6-L7)

```diff
-       d: () => xC,
-       h: () => EC
+       e: () => HF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L26` → after: `L58-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L58-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L58-L8486) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L26)

```diff
-     var oC = lC(3333),
-       aC = lC(1692),
-       PC = lC(81),
-       AC = lC(7668),
-       KC = lC(3183),
-       LC = lC(1438),
-       vC = lC(2215),
-       bC = lC(2186),
-       cC = lC(1700),
-       hC = lC(1312),
-       kC = lC(38991),
-       QC = lC(1214),
-       rC = lC.n(QC),
-       yC = lC(1523),
-       iC = lC(1581),
-       XC = lC(1413),
- ... (2 more removed lines; see GitHub link above)
+     class HF {
+       constructor(FF, jF, pF) {
+         this.Hq = FF, this.beforeOpen = jF, this.afterClose = pF, this.open = !1, this.xl = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.xl && (this.open = !0, this.beforeOpen(this), this.emit())
+         }, this.close = () => {
+           this.closePanel(!1)
+         }, this.dismiss = () => {
+           this.closePanel(!0)
+         }
+       }
+       isOpen() {
+         return this.open
+       }
+       showOrRefresh() {
+         this.open ? this.emit() : this.show()
+       }
+ ... (8413 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L28` → after: `L8488-L8695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8488-L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L8488-L8695) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L28)

```diff
-     function xC() {
+     function LW(FF) {
+       let {
+         controller: jF
+       } = FF;
+       const pF = (0, io.j)(rH, jF.getSnapshot()),
+         {
+           t: HF
+         } = (0, go.C)(),
+         oF = Qo();
+       return pF.enabled ? (0, so.jsx)(Oo.b, {
+         show: pF.open,
+         close: jF.dismiss,
+         togglePointerLock: !1,
+         className: "SkyblockSkillsOverlay",
+         children: (0, so.jsxs)("section", {
+           className: "SkyblockSkillsPanel SkyblockAutographsPanel",
+ ... (192 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L31-L64` → after: `L8698-L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8698-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L8698-L8822) · [Before (L31-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L31-L64)

```diff
-       } = (0, hC.E)(), [DC, lC] = (0, PC.useState)(!1), [QC, xC] = (0, PC.useState)(null), [wC, uC] = (0, PC.useState)(1), [jC, SC] = (0, PC.useState)(!1), [BC, sC] = (0, PC.useState)(!1), ZC = (0, PC.useRef)(0), UC = (0, PC.useRef)(!1), TC = (0, PC.useRef)(!1), dC = (0, PC.useRe … [truncated]
- 
-       function IC() {
-         const CC = null !== QC && void 0 !== QC ? QC : "Rested Speed";
-         vC.gameBridge.send("wakeUp", BC ? CC : null), MC.current = null, lC(!1), xC(null), uC(1), SC(!1), sC(!1)
-       }
- 
-       function eC() {
-         return !jC && (IC(), !0)
-       }
-       return (0, aC.h)("PlayerPhysicsTypeUpdate", (CC => {
-         CC !== MC.current && (MC.current = CC, CC === AC.k.SLEEPING ? (TC.current || (ZC.current = vC.gameBridge.lookup("cameraZoom", null), TC.current = !0), UC.current = !0, vC.gameBridge.send("setCameraZoom", 3), lC(!0), uC(function() {
-           for (const CC of vC.gameBridge.lookup("blocksStandingOn", null)) {
-             if (kC.c.leafBeds.includes(CC)) return console.log(`Found leaf bed: ${CC}`), 1;
-             if (kC.c.woolBeds.includes(CC)) return console.log(`Found woold bed: ${CC}`), 2;
-             if (kC.c.strongBeds.includes(CC)) return console.log(`Found strong bed ${CC}`), 3
- ... (18 more removed lines; see GitHub link above)
+       } = (0, go.C)(), HF = (0, io.j)(Rp, jF.getSnapshot());
+       if (!HF) return null;
+       const oF = "arrival" === HF.phase;
+       return (0, so.jsxs)("div", {
+         className: oo()("SkyblockPortalTransit", {
+           Departure: !oF,
+           Arrival: oF
+         }),
+         style: {
+           "--portal-rgb": dW(HF.colour),
+           "--portal-duration": `${HF.durationMs}ms`
+         },
+         role: "status",
+         "aria-live": "polite",
+         children: [(0, so.jsx)("div", {
+           className: "SkyblockPortalTransitVeil",
+ ... (109 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L66-L67` → after: `L8824-L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8824-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L8824-L9183) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L66-L67)

```diff
-           children: (0, RC.jsxs)("div", {
-             className: "SleepingOverlayBody",
+           children: (0, so.jsx)(zo.c, {
+             itemName: "Gold Coin",
+             amount: 0
+           })
+         }, vF))
+       }
+       return (0, so.jsx)("div", {
+         className: "SkyblockDailyRewardCoins",
+         children: oF
+       })
+     }
+ 
+     function wW(FF) {
+       let {
+         day: jF
+       } = FF;
+ ... (344 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L69-L87` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9185) · [Before (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L69-L87)

```diff
-               className: "SleepingOverlayPerkList",
-               children: KC.i.map((DC => (0, RC.jsxs)(nC, {
-                 restedEffect: DC,
-                 WK: QC,
-                 setChosenRestedEffect: xC,
-                 children: [(0, RC.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, RC.jsx)(bC.b, {
-                     text: [{
-                       icon: DC
-                     }]
-                   }), KC.g[DC].shortName]
-                 }), (0, RC.jsx)("div", {
-                   className: "SleepingOverlayPerkDescription",
-                   children: CC(KC.g[DC].description, {
-                     time: KC.g[DC].effectLevelDurations[wC] / 6e4
- ... (3 more removed lines; see GitHub link above)
+               className: "SkyblockMagmawardLowGlow"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L89` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9187) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L89)

```diff
-               className: "SleepingOverlayPerkBottom",
+               className: oo()("SkyblockMagmawardFuelCounter", HF.pulse && `SkyblockMagmawardFuelCounter-${HF.pulse}`),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L91-L133` → after: `L9189-L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9189-L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9189-L9507) · [Before (L91-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L91-L133)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, RC.jsxs)(cC.f, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: CC => {
-                   BC ? IC() : (SC(!0), (0, yC.ab)((() => {
-                     SC(!1), sC(!0)
-                   }), !0)), CC.stopPropagation()
-                 },
-                 loading: jC,
-                 children: [!BC && (0, RC.jsxs)(RC.Fragment, {
-                   children: [(0, RC.jsx)(iC.b, {
-                     name: "film"
-                   }), " ", CC("classicGame:watchAdToGetRestedPerk")]
-                 }), BC && CC("classicGame:wakeUp")]
-               }), (0, RC.jsxs)("div", {
-                 className: "SleepingOverlayPerkBottomSide",
- ... (27 more removed lines; see GitHub link above)
+                 className: "SkyblockMagmawardFuelIcon",
+                 children: (0, so.jsx)(zo.c, {
+                   itemName: "Magmaward Fuel",
+                   amount: 0
+                 })
+               }), (0, so.jsx)("span", {
+                 className: "SkyblockMagmawardFuelCount SmallTextBold",
+                 children: HF.fuel
+               })]
+             }, `counter:${HF.pulseToken}`), "burn" === HF.pulse && (0, so.jsx)("span", {
+               className: "SkyblockMagmawardEmber SmallTextBold",
+               children: "-1"
+             }, `ember:${HF.pulseToken}`)]
+           }), oF && (0, so.jsx)("div", {
+             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${oF.tone} SmallTextBold`,
+             children: oF.text
+ ... (303 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L137` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9511) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L137)

```diff
-           })
+           })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L141-L150` → after: `L9623-L9773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9623-L9773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9623-L9773) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L141-L150)

```diff
-     const nC = (0, PC.memo)((function(CC) {
-       let {
-         children: DC,
-         restedEffect: lC,
-         WK: oC,
-         setChosenRestedEffect: aC
-       } = CC;
-       return lC === oC ? (0, RC.jsx)(cC.k, {
-         onClick: CC => {
-           CC.stopPropagation()
+     var it = pF(38723);
+     const lt = Vp + ep;
+ 
+     function st(FF, jF) {
+       const pF = [{
+         sound: "rpgKnifeSlice1",
+         beat: Vp,
+         lead: 260,
+         volume: .5,
+         rate: 1
+       }, {
+         sound: "sweep6",
+         beat: Vp,
+         lead: 140,
+         volume: .35,
+         rate: .85
+ ... (135 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L152-L155` → after: `L9775-L9778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9775-L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9775-L9778) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L152-L155)

```diff
-         children: DC
-       }) : (0, RC.jsx)(cC.h, {
-         onClick: CC => {
-           aC(lC), CC.stopPropagation()
+         2: {
+           count: 40,
+           rise: 3.5,
+           colour: [245, 209, 66]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L157-L187` → after: `L9780-L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9780-L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9780-L9785) · [Before (L157-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L157-L187)

```diff
-         children: DC
-       })
-     }))
-   },
-   43089: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => NC
-     });
-     var oC = lC(22),
-       aC = lC(29),
-       PC = lC(5218),
-       AC = lC(368),
-       KC = lC(1885),
-       LC = lC(9583),
-       vC = lC(5251),
-       bC = lC(10099),
- ... (15 more removed lines; see GitHub link above)
+         3: {
+           count: 64,
+           rise: 5,
+           colour: [206, 145, 206]
+         }
+       };
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L189-L190` → after: `L9787-L9801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9787-L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9787-L9801) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L189-L190)

```diff
-       constructor() {
-         this.lostAtMs = null
+       constructor(FF) {
+         this.deps = FF, this.tell = null
+       }
+       receiveTell(FF) {
+         let {
+           biteTellTier: jF
+         } = FF;
+         this.tell = {
+           tier: jF,
+           atMs: this.deps.now(),
+           burst: !1
+         }, this.burstAtHook()
+       }
+       onLocalHookSettled() {
+         null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L192-L193` → after: `L9803-L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9803-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9803-L9807) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L192-L193)

```diff
-       update(CC, DC) {
-         return CC ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DC, DC - this.lostAtMs >= 250)
+       onLocalWaitEnded(FF) {
+         const jF = this.tell;
+         if (this.tell = null, !FF) return;
+         const pF = null !== jF && this.deps.now() - jF.atMs <= 3e3 ? jF.tier : 0;
+         this.deps.vibrate(Jt[pF])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L195-L196` → after: `L9809-L9854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9809-L9854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9809-L9854) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+       burstAtHook() {
+         const FF = this.tell,
+           jF = this.deps.getLocalHookPosition();
+         null === FF || FF.burst || null === jF || (FF.burst = !0, this.deps.playParticles(function(FF, jF) {
+           let [pF, HF, oF] = jF;
+           const {
+             count: vF,
+             rise: WF,
+             colour: tF
+           } = Rt[FF], [KF, zF, CF] = tF;
+           return {
+             texture: "glint",
+             pos1: [pF - .3, HF, oF - .3],
+             pos2: [pF + .3, HF + .2, oF + .3],
+             dir1: [-.6, WF, -.6],
+             dir2: [.6, 1.4 * WF, .6],
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L200-L201` → after: `L9864-L9865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9864-L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9864-L9865) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L200-L201)

```diff
-       constructor(CC, DC) {
-         this.press = CC, this.release = DC, this.downAtMs = null, this.token = null, this.latched = !1
+       constructor(FF) {
+         this.host = FF, this.lava = [], this.loop = null, this.nextUpdateAt = 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L203-L205` → after: `L9867-L9868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9867-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9867-L9868) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L203-L205)

```diff
-       update(CC, DC, lC, oC) {
-         if (CC && null === this.downAtMs) return this.downAtMs = lC, this.latched = oC, void(this.token = this.press(oC));
-         null !== this.downAtMs && (this.latched ? CC && this.end() : !DC && lC - this.downAtMs >= 40 && this.end())
+       Qq(FF) {
+         this.lava = FF, this.nextUpdateAt = 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L207-L208` → after: `L9870-L9879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9870-L9879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9870-L9879) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+       Mq() {
+         var FF;
+         const jF = this.host.now();
+         if (jF < this.nextUpdateAt) return;
+         this.nextUpdateAt = jF + 250;
+         const pF = this.host.playerPosition(),
+           HF = pF && this.findNearest([pF[0], pF[1] + Qt, pF[2]]);
+         if (!HF || HF.distance >= 40) return void this.stop();
+         const oF = .5 * Math.min(1, (40 - HF.distance) / 8);
+         this.loop ? this.loop.setRelativeVolume(oF) : this.loop = this.host.play("lavaFlow", oF, HF.position, 40 + Qt, 9, !0), null === (FF = this.loop) || void 0 === FF || FF.setPosition(HF.position)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L210-L211` → after: `L9881-L9882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9881-L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9881-L9882) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       dispose() {
+         this.stop(), this.lava = []
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L213-L214` → after: `L9884-L9886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9884-L9886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9884-L9886) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       stop() {
+         var FF;
+         null === (FF = this.loop) || void 0 === FF || FF.stop(), this.loop = null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L216-L218` → after: `L9888-L9901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9888-L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9888-L9901) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L216-L218)

```diff
-       end() {
-         const CC = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(CC)
+       findNearest(FF) {
+         let jF = -1,
+           pF = 1 / 0;
+         for (let HF = 0; HF < this.lava.length; HF += 3) {
+           const oF = this.lava[HF] - FF[0],
+             vF = this.lava[HF + 1] - FF[1],
+             WF = this.lava[HF + 2] - FF[2],
+             tF = oF * oF + vF * vF + WF * WF;
+           tF < pF && (pF = tF, jF = HF)
+         }
+         return jF < 0 ? null : {
+           position: [this.lava[jF], this.lava[jF + 1], this.lava[jF + 2]],
+           distance: Math.sqrt(pF)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L222-L302` → after: `L9907-L9912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9907-L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9907-L9912) · [Before (L222-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L222-L302)

```diff
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       ZC = CC => {
-         let DC = null;
-         const lC = new jC.b,
-           oC = () => {
-             DC && (((CC, DC, lC) => {
-               switch (lC.kind) {
-                 case "reload":
-                   return void DC.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void DC.specialActionUp(lC.action);
-                 case "customButton":
-                   return void xC.gameBridge.send("pressCustomButton", {
-                     id: lC.id,
- ... (65 more removed lines; see GitHub link above)
+       "Grey Portal": "Gray"
+     };
+     for (const nt of qF.Uc) Tt[`${nt} Portal`] = nt;
+     const Lt = Object.keys(Tt),
+       xt = Object.fromEntries(Lt.map((FF => [FF, (0, qF.W)(qF.H[`${(0,qF.De)(Tt[FF])}Team`])])));
+     Object.fromEntries(Lt.map((FF => [FF, qF.H[`${(0,qF.De)(Tt[FF])}UiText`]])));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L304-L311` → after: `L9914-L9915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9914-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9914-L9915) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L304-L311)

```diff
-       constructor(CC) {
-         this.bodies = CC, this.gesture = new jC.b, this.zoomBodies = null
-       }
-       update(CC, DC, lC, oC, aC) {
-         if (!aC) return this.release(), CC.wasPressed(DC);
-         if (null !== this.zoomBodies) return CC.isHeld(DC) || this.endZoom(), !1;
-         const PC = this.gesture.update(CC.wasPressed(DC), CC.isHeld(DC), lC, oC);
-         return "hold" === PC && CC.isHeld(DC) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === PC
+       constructor(FF, jF) {
+         this.presentation = FF, this.portal = jF, this.unlocked = void 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L313-L314` → after: `L9917-L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9917-L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9917-L9954) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       Qq(FF) {
+         const jF = !1 === this.unlocked && FF;
+         this.unlocked = FF, this.Mq();
+         const {
+           min: pF,
+           max: HF,
+           unlockedBlock: oF
+         } = this.portal;
+         if (jF && this.presentation.hasChunk(...pF)) {
+           const [FF, jF, vF] = xt[oF];
+           this.presentation.playParticles({
+             pos1: [...pF],
+             pos2: HF.map((FF => FF + 1)),
+             dir1: [-1, 0, -1],
+             dir2: [1, 1, 1],
+             texture: "glint",
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L316` → after: `L9956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9956) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L316)

```diff
-       endZoom() {
+       Mq() {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L318` → after: `L9958-L9965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9958-L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9958-L9965) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L318)

```diff
-         null === (CC = this.zoomBodies) || void 0 === CC || CC.zoom(!1), this.zoomBodies = null
+         const jF = this.unlocked ? this.portal.unlockedBlock : null !== (FF = this.portal.lockedBlock) && void 0 !== FF ? FF : "Light Gray Portal",
+           {
+             min: pF,
+             max: HF
+           } = this.portal;
+         for (let oF = pF[0]; oF <= HF[0]; oF++)
+           for (let FF = pF[1]; FF <= HF[1]; FF++)
+             for (let vF = pF[2]; vF <= HF[2]; vF++) this.presentation.hasChunk(oF, FF, vF) && this.presentation.QJ(oF, FF, vF) !== jF && this.presentation.PZ(oF, FF, vF, jF)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L321-L329` → after: `L9968-L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9968-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9968-L9977) · [Before (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L321-L329)

```diff
-     var mC = lC(10057),
-       fC = lC(10118);
-     const GC = () => mC.c[(0, hC.k)().tapHoldTime].wheelMs,
-       gC = () => ((0, bC.e)(), (0, fC.e)("controllerMenuKey")),
-       zC = (CC, DC, lC) => new BC((lC => {
-         const oC = CC.bodies();
-         return {
-           bodies: oC,
-           press: DC(oC, lC)
+     var Vt = pF(40914);
+     pF(40897);
+     const Et = {
+         farming_1: {
+           raises: FF => "NPC" === FF.type && "chef" === FF.variation,
+           rise: .4
+         },
+         fishing_1: {
+           raises: FF => "Draugr Warper" === FF.type,
+           rise: .4
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L331` → after: `L9979-L9980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9979-L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9979-L9980) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L331)

```diff
-       }), (CC => {
+       },
+       dt = (FF, jF, pF, oF) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L333-L334` → after: `L9982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9982) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L333-L334)

```diff
-           bodies: DC,
-           press: oC
+           localPlayerId: vF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L336-L388` → after: `L9984-L9988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9984-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9984-L9988) · [Before (L336-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L336-L388)

```diff
-         lC(DC, oC)
-       })),
-       YC = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       NC = CC => {
-         const DC = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
- ... (37 more removed lines; see GitHub link above)
+         const WF = new po({
+           translate: (FF, jF) => (0, go.v)(ht.h.get().getCurrentLanguageCode(), FF, jF),
+           translateWithIcons: (FF, jF) => (0, go.t)(ht.h.get().getCurrentLanguageCode(), FF, jF),
+           setMenuOpen: FF => {
+             FF ? (0, GF.E)() : (0, GF.k)()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L390-L428` → after: `L9990-L9992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9990-L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9990-L9992) · [Before (L390-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L390-L428)

```diff
-           rD = function() {
-             let oC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             QD(), KD = !1, oC || (PD = !1, lC = YC, Object.assign(DC, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), CC.stopMoving())
-           };
-         let yD = !1;
-         const iD = function(oC, PC, AC) {
-             let KC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (23 more removed lines; see GitHub link above)
+           dismissMenu: GF.n,
+           publishSkills: FF => {
+             SF.l.Hq(Aj, FF, !0)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L430-L434` → after: `L9994-L9995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9994-L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9994-L9995) · [Before (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L430-L434)

```diff
-           XD = (CC, DC) => {
-             const lC = (0, LC.i)("chat");
-             if ("off" === (0, hC.k)().quickChat) return void(CC.wasPressed(lC) && (cC.c.consumeButton(lC), aC.h.zb(dC.c)));
-             const oC = pC.update(CC.wasPressed(lC), CC.isHeld(lC), DC, GC());
-             "tap" === oC || "hold" === oC && null === (0, rC.b)() ? aC.h.zb(dC.c) : "hold" === oC && (cC.c.consumeButton(lC), aC.h.zb(RC.n))
+           publishQuests: FF => {
+             SF.l.Hq(Sj, FF, !0)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L436-L446` → after: `L9997-L10038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9997-L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L9997-L10038) · [Before (L436-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L436-L446)

```diff
-           RD = (DC, lC) => {
-             ((CC, DC) => {
-               const lC = (0, XC.c)(),
-                 oC = (0, LC.i)("emoteWheel");
-               if ("wheel" === (0, hC.k)().emoteButton) return CC.wasPressed(oC) && (cC.c.consumeButton(oC), aC.h.zb("requestEmoteWheelPadOpen", !0)), (0, XC.c)() !== lC;
-               const PC = CD.update(CC.wasPressed(oC), CC.isHeld(oC), DC, GC());
-               return "tap" === PC ? aC.h.zb("requestEmoteRepeatLast") : "hold" === PC && (cC.c.consumeButton(oC), aC.h.zb("requestEmoteWheelPadOpen", !1)), (0, XC.c)() !== lC
-             })(DC, lC) || XD(DC, lC), DC.wasPressed((0, LC.i)("inventory")) && (cC.c.consumeButton((0, LC.i)("inventory")), (0, KC.H)(gC(), "inventory", CC.hasFullInventory())), DC.wasPressed((0, LC.i)("pause")) && (cC.c.consumeButton((0, LC.i)("pause")), (0, vC.e)() === AC.n.SOC … [truncated]
-               if ("shop" === (0, IC.e)()) return aC.h.zb(eC.m), void(0, KC.G)(CC, AC.n.SHOP, !0);
-               (0, KC.L)(CC, DC, (0, MC.m)())
-             })(gC(), CC.hasLobbyTab()))
+           publishQuestNotification: FF => {
+             SF.l.Hq(wj, FF, !0)
+           },
+           publishDungeons: FF => {
+             SF.l.Hq(rj, FF, !0)
+           },
+           publishCollections: FF => {
+             SF.l.Hq(yp, FF, !0)
+           },
+           publishMap: FF => {
+             SF.l.Hq(zF, FF, !0)
+           },
+           publishHud: FF => {
+             SF.l.Hq(NH, FF, !0)
+           },
+           publishPortalTransit: FF => {
+ ... (26 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L449-L480` → after: `L10129-L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10129-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10129-L10134) · [Before (L449-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L449-L480)

```diff
-             const oC = CC.bodies();
-             ((DC, lC) => {
-               const oC = (0, LC.i)("attack"),
-                 aC = DC.wasPressed(oC);
-               aC && !oD.isLatched() && (sC = CC.targetsBlock()), oD.update(aC, DC.isHeld(oC), lC, "toggle" === (0, hC.k)().attackMode), oD.isLatched() && sC ? fC.update(CC.targetsBlock(), lC) && oD.unlatch() : fC.reset(), (0, VC.g)(oD.isLatched())
-             })(DC, lC), aD.update(DC.wasPressed((0, LC.i)("use")), DC.isHeld((0, LC.i)("use")), lC, !1), vD.update(DC.isHeld((0, LC.i)("hotbarPrevious")), lC) && CC.scrollHotbar(-1), bD.update(DC.isHeld((0, LC.i)("hotbarNext")), lC) && CC.scrollHotbar(1), ((DC, lC, oC) => {
-               const aC = (0, LC.i)("perspective"),
-                 PC = (0, LC.i)("pickBlock"),
-                 AC = CC.pickBlockAllowed();
-               (0, HC.d)(AC && !hD && CC.targetsBlock());
-               const KC = () => {
-                 lC.pickBlock() && (hD = !0, (0, HC.d)(!1))
-               };
-               if (!AC || PC !== aC) return cD.release(), DC.wasPressed(aC) && lC.swapCameraZoom(), void(AC && DC.wasPressed(PC) && KC());
-               const vC = cD.update(DC.wasPressed(PC), DC.isHeld(PC), oC, GC());
-               "tap" === vC ? KC() : "hold" === vC && lC.swapCameraZoom()
- ... (16 more removed lines; see GitHub link above)
+             null !== EF && void 0 !== EF && EF.raises(jF) && TF.setNametagOffset(FF, EF.rise)
+           },
+           AF = new Dt({
+             getLocalHookPosition: () => {
+               const FF = cF.getLocalHook();
+               return null !== FF && TF.checkValid(FF) ? TF.LJ(FF) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L482-L487` → after: `L10136-L10137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10136-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10136-L10137) · [Before (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L482-L487)

```diff
-             onFrame: CC => {
-               const DC = performance.now(),
-                 lC = (0, hC.k)(),
-                 oC = (0, qC.p)(CC, (0, qC.i)(lC, (0, LC.i)("pause"), (0, tC.b)().isSupported())),
-                 aC = (0, qC.h)(oC, lC.swapSticks);
-               return (0, kC.k)() ? (KD = !1, (0, yC.e)() ? (LD = !1, NC.update(aC.look, lC, oC.isHeld((0, LC.i)("use"))), iD(oC, aC.move, DC), void ED(oC, DC)) : (LD || (LD = !0, bC.lostToPadScreen(), rD()), void XD(oC, DC))) : (KD || (QD(), KD = !0), void iD(oC, aC.move, DC))
+             playParticles: FF => {
+               TF.playParticleEffect(FF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L489-L490` → after: `L10139-L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10139-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10139-L10140) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L489-L490)

```diff
-             onDeactivate: CC => {
-               (0, kC.k)() && bC.lostToPadScreen(), rD(CC)
+             vibrate: FF => {
+               wF.e.play("fishBite", FF)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L492-L494` → after: `L10142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10142) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L492-L494)

```diff
-             onPeekFrame: DC => {
-               (0, kC.k)() && (0, yC.e)(TC.g) && CC.hasPlayer() ? iD(DC, (0, qC.h)(DC, (0, hC.k)().swapSticks).move, performance.now(), !0) : rD()
-             }
+             now: () => performance.now()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L496-L504` → after: `L10144-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10144-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10144-L10291) · [Before (L496-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L496-L504)

```diff
-           nD = (0, TC.e)(CC),
-           wD = (() => {
-             const CC = aC.h.subscribe(UC.b, (CC => {
-               !CC && (0, kC.k)() && "inGame" === oC.e.get("gameState") && aC.h.zb("showBottomMessage", {
-                 message: [{
-                   translationKey: "controller:disconnected"
-                 }],
-                 timeoutLength: 3e3,
-                 type: "Warning"
+           cF = new Zt({
+             getLineOwner: FF => TF.checkValid(FF) ? TF.getLineOwner(FF) : null,
+             isLocalPlayer: FF => TF.isLocalPlayer(FF),
+             getHookPosition: FF => {
+               const [jF, , pF] = TF.LJ(FF);
+               return [jF, pF]
+             },
+             isHushWaiting: () => {
+               var FF;
+               return "waiting" === (null === (FF = WF.hushWait.getSnapshot()) || void 0 === FF ? void 0 : FF.phase)
+             },
+             onCastLanded: (FF, jF) => {
+               WF.tideCharts.castLanded(FF, jF)
+             },
+             onLocalHookSettled: () => {
+               AF.onLocalHookSettled()
+ ... (132 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L507-L508` → after: `L10349-L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10349-L10351) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L507-L508)

```diff
-             return () => {
-               aC.h.unsubscribe(CC)
+             if ("skyblockBurrowDoor" === FF) {
+               for (const [FF, pF, HF, oF] of jF) TF.PZ(FF, pF, HF, oF);
+               return
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L510-L512` → after: `L10353-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10353-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10353-L10449) · [Before (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L510-L512)

```diff
-           })();
-         return () => {
-           rD(), CC.uninstall(), (0, JC.d)(!1), (0, HC.d)(!1), aC.h.unsubscribe(xC), aC.h.unsubscribe(lD), xD(), nD(), wD(), NC.uninstall()
+             if ("skyblockHud" === FF) WF.receiveHud(jF);
+             else if ("skyblockMap" === FF) WF.map.Qq(jF);
+             else if (FF === eF.f) WF.skills.Qq(jF);
+             else if (FF === mF && "dialogue" === jF.kind) WF.dialogue.Qq(jF);
+             else if (FF === mF) WF.quests.Qq(jF);
+             else if ("skyblockDungeons" === FF) WF.dungeons.Qq(jF);
+             else if ("sbCollections" === FF) WF.collections.Qq(jF);
+             else if ("skyblockQuestGraph" === FF) WF.questGraph.Qq(jF);
+             else {
+               if ("skyblockAutographs" !== FF) return;
+               WF.autographs.Qq(jF)
+             }
+             if (!KF && WF.map.getSnapshot().enabled) {
+               const FF = (0, bF.s)({
+                   id: "skyblockMap",
+                   order: 3,
+ ... (81 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L516` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10453) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L516)

```diff
-   43082: (CC, DC, lC) => {
+   40879: (FF, jF, pF) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L518-L520` → after: `L10455-L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10455-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10455-L10456) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L518-L520)

```diff
-       d: () => QC,
-       e: () => yC,
-       g: () => kC
+       b: () => vF,
+       c: () => oF
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L522-L547` → after: `L10458-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10458-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10458-L10472) · [Before (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L522-L547)

```diff
-     var oC = lC(1438),
-       aC = lC(5218),
-       PC = lC(10181),
-       AC = lC(38983),
-       KC = lC(1980),
-       LC = lC(1304),
-       vC = lC(9628),
-       bC = lC(10107),
-       cC = lC(10198);
-     const hC = {
-         emoteWheel: PC.g,
-         quickChatWheel: bC.d,
-         actionWheel: cC.o
-       },
-       kC = Object.keys(hC),
-       QC = "dead",
- ... (10 more removed lines; see GitHub link above)
+     var HF = pF(362);
+     const oF = (0, HF.Hb)([0, 0, -1]),
+       vF = [{
+         name: "S",
+         bearing: (0, HF.Hb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, HF.Hb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: oF
+       }, {
+         name: "W",
+         bearing: (0, HF.Hb)([1, 0, 0])
+       }]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L549` → after: `L10474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10474) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L549)

```diff
-   43075: (CC, DC, lC) => {
+   40870: (FF, jF, pF) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L552-L558` → after: `L10477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10477) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L552-L558)

```diff
-       g: () => LC,
-       h: () => KC,
-       i: () => bC,
-       l: () => AC,
-       n: () => PC,
-       o: () => vC,
-       p: () => cC
+       i: () => vF
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L560-L574` → after: `L10479-L10489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10479-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10479-L10489) · [Before (L560-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L560-L574)

```diff
-     var oC = lC(9572);
-     class aC {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(CC, DC, lC) {
-         const aC = (0, oC.m)(CC, DC.lookDeadzone);
-         if (Math.hypot(aC.x, aC.y) < .9 || Math.abs(aC.x) < Math.abs(aC.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = lC);
-         const PC = (AC = DC.lookSensitivityX, Math.min(1, 100 / AC));
-         var AC;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (lC - this.fullTiltSinceMs - 250 * PC) / (200 * PC)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
+     var HF = pF(40879);
+ 
+     function oF(FF, jF, pF) {
+       return [100 * (pF.mapMaxX - FF) / (pF.mapMaxX - pF.mapMinX), 100 * (jF - pF.mapMinZ) / (pF.mapMaxZ - pF.mapMinZ)]
+     }
+ 
+     function vF(FF, jF, pF, vF) {
+       const [WF, tF] = oF(FF, jF, vF), KF = HF.c - pF;
+       return {
+         rotation: KF,
+         transform: `rotate(${KF}rad) translate(-${WF}%, -${tF}%)`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L660` → after: `L10493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10493) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L660)

```diff
-   43097: (CC, DC, lC) => {
+   38681: (FF, jF, pF) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L662` → after: `L10495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10495) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L662)

```diff
-       b: () => aC,
+       c: () => oF,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L665-L705` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10498-L10499) · [Before (L665-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L665-L705)

```diff
-     const oC = CC => {
-       let {
-         mode: DC,
-         sneakHeld: lC,
-         sneakPressed: oC,
-         sneakTogglePressed: aC,
-         descending: PC,
-         canCrouch: AC,
-         toggled: KC
-       } = CC;
-       return AC ? PC ? {
-         crouchHeld: lC,
-         toggled: !1
-       } : "hold" === DC ? {
-         crouchHeld: lC,
-         toggled: aC ? !KC : KC
- ... (25 more removed lines; see GitHub link above)
+     const HF = "skyblockSkills",
+       oF = "skills_test_gym"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L707-L708` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10501-L10502) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L707-L708)

```diff
-   43067: (CC, DC, lC) => {
-     lC(10238)
+   40943: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/combat_1.72ac23641446e4f80923.png"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L710-L801` → after: `L10504-L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10504-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/264.js#L10504-L10541) · [Before (L710-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/264.js#L710-L801)

```diff
-   43072: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => RC
-     });
-     var oC = lC(29),
-       aC = lC(10181),
-       PC = lC(10193),
-       AC = lC(9583),
-       KC = lC(9612),
-       LC = lC(9589),
-       vC = lC(43075),
-       bC = lC(43082),
-       cC = lC(9628),
-       hC = lC(9572),
-       kC = lC(10107),
-       QC = lC(10198);
- ... (76 more removed lines; see GitHub link above)
+   40948: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
+   },
+   40954: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
+   },
+   40963: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
+   },
+   40967: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/dungeons.6836b40c30687755a545.png"
+   },
+   40971: (FF, jF, pF) => {
+     FF.exports = pF.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
+   },
+   40978: (FF, jF, pF) => {
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6)

```diff
-   40543: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => QC
+   38684: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => YF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L607` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L21) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L607)

```diff
-     var oC = lC(226),
-       aC = lC(39732);
-     const PC = 1.2,
-       AC = {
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
-         MA: .5,
- ... (584 more removed lines; see GitHub link above)
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(1742),
+       WF = pF(1230),
+       tF = pF(930),
+       KF = pF(1314),
+       zF = pF(1665),
+       CF = pF(1730),
+       qF = pF(5189),
+       gF = pF(1550),
+       iF = pF(5115),
+       lF = pF(3802),
+       sF = pF(1429);
+     const ZF = 2;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L610-L773` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L24-L29) · [Before (L610-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L610-L773)

```diff
-       return kC[CC]
-     }
-   },
-   39121: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
-     const oC = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
- ... (148 more removed lines; see GitHub link above)
+       return "firstPartyGame" === FF.type ? {
+         type: "game",
+         gameNameWithVariation: FF.gameNameWithVariation
+       } : {
+         type: "preview",
+         preview: FF.preview
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L788-L804` → after: `L33-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L33-L48) · [Before (L788-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L788-L804)

```diff
-     function iC(...CC) {
-       return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
-         for (sC(CC[yC[12]] = yC[2], CC[yC[5]] = '"kOFGfsToYc[;mCd{n0]?X,u<Vv8ry>4Jb7.!qS*}:|(egp@H&MB^=U56A1z)l2w~+KILDjNQ9Rx%a$/P`_W3ZitEh#', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[8]] = yC[1], CC[yC[9]] = yC[1], CC[-yC[7]] = -yC … [truncated]
-           if (CC[-yC[6]] = CC[yC[5]].indexOf(CC[yC[0]][CC[yC[3]]]), CC[-yC[6]] !== -yC[2])
-             if (CC[-yC[7]] < yC[1]) CC[-yC[7]] = CC[-yC[6]];
-             else {
-               sC(CC[-yC[7]] += CC[-yC[6]] * yC[30], CC[yC[8]] |= CC[-yC[7]] << CC[yC[9]], CC[yC[9]] += (CC[-yC[7]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
-               do {
-                 sC(CC[yC[10]].push(CC[yC[8]] & yC[11]), CC[yC[8]] >>= yC[3], CC[yC[9]] -= yC[3])
-               } while (CC[yC[9]] > yC[22]);
-               CC[-yC[7]] = -yC[2]
-             } return CC[-yC[7]] > -yC[2] && CC[yC[10]].push((CC[yC[8]] | CC[-yC[7]] << CC[yC[9]]) & yC[11]), XC(CC[yC[10]])
-       }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
-     }
- 
-     function XC(...CC) {
- ... (1 more removed lines; see GitHub link above)
+     function JF(FF) {
+       let {
+         game: jF,
+         disabled: pF,
+         showPlaceholder: HF
+       } = FF;
+       return null !== jF ? (0, sF.jsx)(iF.f, {
+         source: yF(jF),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: pF,
+         entrySource: "customGamePlace"
+       }) : HF ? (0, sF.jsx)(iF.c, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L807-L862` → after: `L51-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L51-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L51-L98) · [Before (L807-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L807-L862)

```diff
-     function RC() {}
-     sC(KC = {}, LC = ["^H1oNMQ1B]S", "2z|Qn%Psg0JnodAy^AnJ5B*@o+<2.Ss", "eB=%[5|p~=HD#Sk(9uxfdA*]F)*49<}SCk", 'I|3v>Z@:i]zCOfq]JAO8LpC!"Kxo4S*0)rlT"*<oUm', 'S(D4P2"', 'Hs`U5qZTHAZ`$VjVn(gT$%|>t?tINd3}")R=>@7OLAS/>Sr>^}QY&6"', "IH7xb.iiW]_y8C)|[0w%FiooFU(CZHK0.Hho+/&kq~Xq@OX8jLhB< … [truncated]
-       sC(CC[yC[12]] = yC[1], CC[-yC[13]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], CC[yC[2]] = yC[16], CC[yC[0]] = []);
-       try {
-         sC(CC[yC[2]] = Object, CC[yC[0]][yC[24]]("".__proto__.constructor.name))
-       } catch (LC) {}
-       CC: for (CC[yC[10]] = yC[1]; CC[yC[10]] < CC[-yC[13]][yC[12]]; CC[yC[10]]++) try {
-         for (CC[yC[2]] = CC[-yC[13]][CC[yC[10]]](), CC[yC[14]] = yC[1]; CC[yC[14]] < CC[yC[0]][yC[12]]; CC[yC[14]]++)
- ... (40 more removed lines; see GitHub link above)
+     function RF(FF) {
+       var jF;
+       let {
+         category: pF,
+         title: HF,
+         tintColour: oF,
+         layout: vF,
+         gameCount: WF,
+         games: tF,
+         landscape: KF = !1
+       } = FF;
+       const {
+         followsLeader: zF
+       } = (0, lF.f)(), qF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.slice(0, WF)) && void 0 !== jF ? jF : [], iF = {
+         "--custom-game-place-tint": oF
+       }, yF = vF.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RF = vF.bigTiles ? 1 : ZF;
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L864-L1175` → after: `L100-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L100-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L100-L124) · [Before (L864-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L864-L1175)

```diff
-     AC = (...CC) => {
-       function DC(...CC) {
-         return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
-           for (sC(CC[yC[12]] = yC[2], CC[-yC[48]] = 'FrNhHtjUnB%?f(7G,:l$XK5}*+x1D|YWIbZ68=!;{c]4)MO>PVkL[w&3gmR"iS2zsq~T.#yd_/voA0eu@9JEQpC^`a<', CC[yC[45]] = "" + (CC[yC[1]] || ""), CC[yC[47]] = CC[yC[45]].length, CC[yC[14]] = [], CC[yC[51]] = yC[1], CC[yC[52]] = yC[1], CC[-yC[ … [truncated]
-             if (CC[yC[49]] = CC[-yC[48]].indexOf(CC[yC[45]][CC[yC[46]]]), CC[yC[49]] !== -yC[2])
-               if (CC[-yC[50]] < yC[1]) CC[-yC[50]] = CC[yC[49]];
-               else {
-                 sC(CC[-yC[50]] += CC[yC[49]] * yC[30], CC[yC[51]] |= CC[-yC[50]] << CC[yC[52]], CC[yC[52]] += (CC[-yC[50]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
-                 do {
-                   sC(CC[yC[14]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[yC[52]] -= yC[3])
-                 } while (CC[yC[52]] > yC[22]);
-                 CC[-yC[50]] = -yC[2]
-               } return CC[-yC[50]] > -yC[2] && CC[yC[14]].push((CC[yC[51]] | CC[-yC[50]] << CC[yC[52]]) & yC[11]), XC(CC[yC[14]])
-         }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
-       }
-       CC[yC[12]] = yC[3], iC(99) + "l" in RC && function(...CC) {
- ... (296 more removed lines; see GitHub link above)
+     const DF = {
+       parkourPlace: FF => (0, sF.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, sF.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, sF.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, sF.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [FF(0), FF(2)]
+             }), FF(1)]
+           }), FF(4)]
+         }), (0, sF.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [FF(3), FF(5)]
+         })]
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1177-L1197` → after: `L126-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L126-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L126-L137) · [Before (L1177-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L1177-L1197)

```diff
-         function tC(...CC) {
-           return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = qC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
-         }
-         let FC = CC[yC[0]][DC(173) + tC(174)] * kC;
-         vC || (FC *= CC[yC[0]][tC(175) + tC(yC[28])]);
-         let JC = CC[yC[0]][tC(yC[104]) + tC(178) + "ss"] * hC;
-         if (hC < .3) {
-           function OC(...CC) {
-             sC(CC[yC[12]] = yC[1], CC[yC[19]] = function(...CC) {
-               for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = yC[1], CC[yC[0]] = {}, CC[yC[17]] = yC[1], CC[-yC[26]] = yC[1], CC[yC[51]] = yC[1], CC[yC[52]] = CC[yC[1]].length), CC[yC[44]] = yC[1]; CC[yC[44]] < CC[yC[52]]; CC[yC[44]]++) {
-                 for (sC(CC[yC[0]] = {}, CC[yC[17]] = yC[1], CC[-yC[26]] = yC[2]), CC[yC[3]] = CC[yC[44]] + yC[2]; CC[yC[3]] < CC[yC[52]]; CC[yC[3]]++) CC[yC[1]][CC[yC[44]]].x !== CC[yC[1]][CC[yC[3]]].x || CC[yC[1]][CC[yC[44]]].y !== CC[yC[1]][CC[yC[3]]].y ? (CC[yC[1]][CC[yC[44]]] … [truncated]
-                 sC(CC[yC[17]] += CC[-yC[26]], CC[yC[19]] = Math.max(CC[yC[19]], CC[yC[17]]))
-               }
-               return CC[yC[19]]
-             }, console.log(CC[yC[19]]))
-           }
- ... (5 more removed lines; see GitHub link above)
+     function hF(FF) {
+       let {
+         place: jF,
+         categories: pF
+       } = FF;
+       return DF[jF]((FF => {
+         const jF = pF[FF];
+         return (0, sF.jsx)(RF, {
+           ...jF,
+           landscape: !0
+         }, jF.id)
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1199-L1247` → after: `L139-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L139-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L139-L160) · [Before (L1199-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L1199-L1247)

```diff
-   },
-   39732: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => LC,
-       c: () => KC
-     });
-     var oC = lC(39740),
-       aC = lC(2178);
-     const PC = 2,
-       AC = 1,
-       KC = {
-         MA: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
- ... (33 more removed lines; see GitHub link above)
+     const bF = {
+       parkourPlace: [{
+         columnCount: 2
+       }, {
+         columnCount: 6
+       }, {
+         columnCount: 4
+       }, {
+         columnCount: 3
+       }, {
+         columnCount: 1
+       }, {
+         columnCount: 4
+       }],
+       holidayPlace: [{
+         columnCount: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1249-L1259` → after: `L162-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L162-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/265.js#L162-L215) · [Before (L1249-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/265.js#L1249-L1259)

```diff
-     function LC(CC, DC, lC, KC, LC, vC, bC) {
-       if (LC.speed) return (0, oC.b)(DC, lC, KC, LC, vC, bC, CC), void(LC.ticksToReachMaxIdleFriction = PC);
-       const cC = KC.isOnGround(),
-         hC = DC.bloxd.getSyncedClientOptions(DC.bloxd.getPlayerReader(lC)),
-         kC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "groundFrictionScale") : hC.groundFrictionScale,
-         QC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "airFrictionScale") : hC.airFrictionScale,
-         rC = cC ? kC : QC,
-         yC = Math.max(AC, rC),
-         iC = LC.ticksToReachMaxIdleFriction / PC,
-         XC = (0, aC.B)(yC, rC, iC);
-       vC.friction = CC.standingFriction * ((null === hC ? DC.bloxd.getClientPredictedOption(lC, "airMomentumConservation") : hC.airMomentumConservation) ? XC : rC), LC.ticksToReachMaxIdleFriction > 0 && LC.ticksToReachMaxIdleFriction--
+     function YF() {
+       var FF;
+       const {
+         t: jF
+       } = (0, KF.C)(), pF = (0, vF.v)(), HF = (0, OF.g)(), gF = (0, qF.e)({
+         refresh: !0
+       }), iF = pF.customGamePlace;
+       if (!(0, WF.j)(iF)) return (0, sF.jsx)(CF.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const lF = tF.c[iF],
+         ZF = WF.c[iF],
+         yF = null !== (FF = null === gF || void 0 === gF ? void 0 : gF[iF]) && void 0 !== FF ? FF : null,
+         JF = bF[iF],
+         DF = ZF.map(((FF, pF) => {
+           var HF;
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L10)

```diff
-   42331: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       getBlockFaces: () => hC,
-       getIngameIconUrl: () => rC,
-       getItemIconUrl: () => QC,
-       getItemTextureUrl: () => kC,
-       getParticleTextureUrl: () => yC
+   38706: (FF, jF, pF) => {
+     pF.d(jF, {
+       showInterestPopup: () => KF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L12-L18` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L13) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/266.js#L12-L18)

```diff
-     var oC = lC(5510),
-       aC = lC(39094),
-       PC = lC(10700),
-       AC = lC(4603);
-     const KC = new Set,
-       LC = new Set;
-     let vC = null;
+     pF(5799);
+     var HF = pF(51),
+       oF = pF(1571),
+       vF = pF(5808),
+       WF = pF(5385),
+       tF = pF(1429);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L20-L31` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/266.js#L15-L32) · [Before (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/266.js#L20-L31)

```diff
-     function bC(CC) {
-       KC.has(CC) || (KC.add(CC), LC.add(CC), vC ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${LC.size} names`, [...LC]), LC.clear(), vC = null
-       }), 1e3))
-     }
- 
-     function cC(CC, DC) {
-       try {
-         return (0, PC.getDefaultTexture)(CC, DC).url
-       } catch {
-         return bC(CC), null
-       }
+     function KF() {
+       const FF = {
+         saved: !1
+       };
+       return oF.NotificationProvider.showCustomPopup({
+         body: jF => (0, tF.jsx)(zF, {
+           onSave: pF => {
+             FF.saved = !0, (0, WF.m)(pF), jF()
+           },
+           onSkip: jF
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           FF.saved || (0, WF.p)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L35-L236` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/266.js#L36-L46) · [Before (L35-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/266.js#L35-L236)

```diff
-       var DC, lC;
-       const PC = aC.s[CC];
-       if (!PC || PC.itemTexture || !PC.textureInfo) return null;
-       const {
-         textureInfo: KC,
-         texturePerSide: LC
-       } = PC, vC = CC => {
-         return "string" === typeof(DC = LC && Array.isArray(KC) ? KC[LC[CC]] : KC) ? cC(DC, AC.e.BLOCK) : DC && "object" === typeof DC && "animTextures" in DC ? cC((0, oC.j)(DC), AC.e.BLOCK) : null;
-         var DC
-       }, bC = vC(2);
-       return bC ? {
-         top: bC,
-         left: null !== (DC = vC(4)) && void 0 !== DC ? DC : bC,
-         right: null !== (lC = vC(0)) && void 0 !== lC ? lC : bC
-       } : null
-     }
- ... (186 more removed lines; see GitHub link above)
+       let {
+         onSave: jF,
+         onSkip: pF
+       } = FF;
+       return (0, HF.useEffect)((() => {
+         (0, WF.k)()
+       }), []), (0, tF.jsx)(vF.d, {
+         onSave: jF,
+         onSkip: pF,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   39147: (CC, DC, lC) => {
+   38723: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L7-L8` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L7-L14) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L7-L8)

```diff
-       e: () => oC,
-       i: () => aC
+       f: () => Rj,
+       h: () => ij,
+       i: () => Cj,
+       l: () => lj,
+       m: () => gj,
+       n: () => Dj,
+       q: () => qj,
+       s: () => Zj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L10-L57` → after: `L16-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L16-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L16-L145) · [Before (L10-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L10-L57)

```diff
-     const oC = 1 / 2.2,
-       aC = 2.2;
-     Math.sqrt(5);
-     let PC = .001
-   },
-   39177: (CC, DC, lC) => {
-     function oC(CC) {
-       return parseInt(CC.toString().replace(/\W/g, ""))
-     }
- 
-     function aC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(CC - DC) <= lC
-     }
- 
-     function PC(CC, DC, lC) {
- ... (32 more removed lines; see GitHub link above)
+     const HF = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       oF = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       vF = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       WF = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       tF = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       KF = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       zF = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       CF = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       qF = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       gF = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       iF = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       lF = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       sF = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       ZF = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       yF = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       JF = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (114 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L60-L62` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L148-L150) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L60-L62)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(lC, Math.max(DC, CC))
+       const jF = tj.get(FF);
+       if (void 0 === jF) throw new Error(`Invalid sound name ${FF} (not in any sound group)`);
+       return jF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L66` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L154) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L66)

```diff
-       return CC -= 2 * Math.PI * Math.floor((CC + Math.PI) / (2 * Math.PI))
+       return zj(FF).group
```
