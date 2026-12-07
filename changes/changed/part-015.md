# Changed — Bundle Modifications Report (Part 015 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `15 / 84` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 37. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L559-L577` → after: `L746-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L746-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L746-L794) · [Before (L559-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L559-L577)

```diff
-         return this.callCore("setBlockColours", !1, (FF => FF.KuF(cF, IF, KF)))
-       }
-       terrainTextureNames() {
-         return this.callCore(mF, [], (FF => FF.ibF()))
-       }
-       setTerrainTextures(FF, cF, IF, KF) {
-         return this.callCore(mF, !1, (sF => sF.FbF(FF, IF, cF, KF)))
-       }
-       setShaderPack(FF, cF, IF, KF, sF, AF) {
-         return this.callCore("setShaderPack", !1, (uF => {
-           var iF, bF;
-           return null !== (iF = null === (bF = uF.WiF) || void 0 === bF ? void 0 : bF.call(uF, FF, cF, IF, KF, sF, AF)) && void 0 !== iF && iF
-         }))
-       }
-       warmBeforeJoin(FF, cF) {
-         cF !== jF.Joined && (0, rF.h)(this.webGpu) || this.callCore(ZF, void 0, (IF => {
- ... (3 more removed lines; see GitHub link above)
+         const fb = this.hT.MG();
+         return new((0, HL.d)().VertexBuffer)(fb, bb, Qb, !1, void 0, Vb, void 0, Yb, Hb, Sb, rb, !0, void 0, !0)
+       }
+       load(bb, Lb, Qb) {
+         const Yb = (0, SL.c)(Qb),
+           Vb = bb => {
+             Yb || (Qb._delayInfo = Qb._delayInfo || [], -1 === Qb._delayInfo.indexOf(bb) && Qb._delayInfo.push(bb))
+           },
+           Hb = Lb.draco;
+         if (Hb) {
+           for (const bb in Hb.attributeIds) Vb(bb);
+           let Sb = this.dracoGeometry.get(Hb.bufferView.index);
+           return Sb || (Sb = this.viewBytes(Hb.bufferView).then((async () => {
+             let Vb;
+             try {
+               Vb = await Ob(Lb, this.decode)
+ ... (33 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L579-L583` → after: `L796-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L796-L815) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L579-L583)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(ZF, null, (FF => {
-           var cF, IF;
-           return null !== (cF = null === (IF = FF.AiF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
-         }))
+     }
+     var FL, wL = Qb(40838),
+       XL = Qb(40620),
+       GL = Qb(41502),
+       TL = Qb(40736),
+       kL = Qb(40822),
+       iL = Qb(2962),
+       aL = Qb(40780);
+ 
+     function lL(bb, Lb) {
+       bb.metadata = bb.metadata || {};
+       const Qb = bb._internalMetadata = bb._internalMetadata || {},
+         Yb = Qb.jR = Qb.jR || {};
+       (Yb.pointers = Yb.pointers || []).push(Lb)
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L585-L589` → after: `L817-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L817-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L817-L835) · [Before (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L585-L589)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(nF, null, (FF => {
-           var cF, IF;
-           return null !== (cF = null === (IF = FF.KbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
-         }))
+     }
+ 
+     function sL(bb, Lb) {
+       Lb.position = bb.translation ? XL.jG.FromArray(bb.translation) : XL.jG.Zero(), Lb.rotationQuaternion = bb.rotation ? XL.Quaternion.FromArray(bb.rotation) : XL.Quaternion.Identity(), Lb.gF = bb.scale ? XL.jG.FromArray(bb.scale) : XL.jG.One()
+     }
+     class xL {
+       constructor(bb, Lb) {
+         if (this.hT = bb, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Lb) {
+           const Lb = bb.MG(),
+             Qb = bb.x_.add((() => {
+               this.dispose()
+             })),
+             Yb = Lb.pG.add((() => {
+               for (const bb of [...this.geometries, ...this.meshes, ...this.textures]) bb._rebuild()
+             }));
+           this.release = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L591-L595` → after: `L837-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L837-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L837-L848) · [Before (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L591-L595)

```diff
-       setSunShadowTexture(FF, cF, IF, KF, sF) {
-         this.callCore(nF, void 0, (AF => {
-           var uF;
-           null === (uF = AF.viF) || void 0 === uF || uF.call(AF, FF, cF, IF, KF, sF)
-         }))
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
+       }
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const bb of this.meshes) this.hT.Mrb(bb);
+           for (const bb of this.materials) this.hT.addMaterial(bb);
+           for (const bb of this.geometries) this.hT.addGeometry(bb);
+           for (const bb of this.transformNodes) this.hT.addTransformNode(bb);
+           for (const bb of this.textures) this.hT.addTexture(bb)
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L597-L601` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L850-L856) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L597-L601)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(nF, [], (FF => {
-           var cF, IF;
-           return null !== (cF = null === (IF = FF.AbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : []
-         }))
+       dispose() {
+         var bb;
+         for (const Lb of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const bb of Lb.slice()) bb.dispose();
+           Lb.length = 0
+         }
+         null === (bb = this.release) || void 0 === bb || bb.call(this), this.release = null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L603-L607` → after: `L858-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L858-L861) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L603-L607)

```diff
-       sunShadowsHeld() {
-         return this.callCore(nF, null, (FF => {
-           var cF, IF;
-           return null !== (cF = null === (IF = FF.sbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
-         }))
+     }
+     class zL {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         this.asset = bb, this.hT = Lb, this.tree = Qb, this.geometryData = Vb, this.materials = Hb, this.lite = Sb, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Yb ? Qb : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L609-L610` → after: `L863-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L863-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L863-L866) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L609-L610)

```diff
-       callCore(FF, cF, IF) {
-         if (this.stopped) return cF;
+       create(bb) {
+         if (this.lite) return bb();
+         const Lb = this.hT;
+         Lb._blockEntityCollection = !!this.container;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L612-L614` → after: `L868-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L868-L871) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L612-L614)

```diff
-           return IF(this.core)
-         } catch (KF) {
-           return this.crash(FF, KF), cF
+           const Lb = bb();
+           return this.container && (Lb._parentContainer = this.container), Lb
+         } finally {
+           Lb._blockEntityCollection = !1
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L617-L722` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L874-L875) · [Before (L617-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L617-L722)

```diff
-       readEvents(FF) {
-         this.netOffsets.length = 0;
-         const cF = this.headerView(),
-           IF = cF[KF.ob.EventsPtr],
-           sF = cF[KF.ob.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sF) return UF;
-         const AF = [],
-           uF = this.memory().buffer;
-         if (IF % 4 !== 0 || IF + sF > uF.byteLength) return this.crash(OF, `events of ${sF} bytes at ${IF} outside ${uF.byteLength} bytes of memory`), UF;
-         const iF = new DataView(uF, IF, sF),
-           bF = this.rings.net,
-           oF = (cF, IF) => cF + IF <= FF ? bF.copyWritten(cF, IF) : null;
-         let rF = 0;
-         for (; rF < sF;) {
-           const FF = rF + KF.$,
-             cF = FF <= sF ? iF.getUint32(rF, !0) : -1,
- ... (90 more removed lines; see GitHub link above)
+       node(bb, Lb) {
+         return this.create((() => this.lite ? Lb ? (0, GL.h)(this.lite, bb) : (0, GL.u)(this.lite, bb) : Lb ? new((0, HL.d)().Mesh)(bb, this.hT) : new((0, HL.d)().TransformNode)(bb, this.hT)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L724-L725` → after: `L877-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L877-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L877-L883) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L724-L725)

```diff
-       takeSends(FF) {
-         this.atSendsStop = !0;
+       async load() {
+         var bb;
+         this.asset.model.json.nodes && this.createRoot();
+         const Lb = this.lite ? null : this.hT,
+           Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.blockMaterialDirtyMechanism) && void 0 !== bb && bb;
+         let Yb;
+         Lb && (Lb.blockMaterialDirtyMechanism = !0);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L727-L729` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L885) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L727-L729)

```diff
-           FF()
-         } catch (cF) {
-           this.crashOn(aF, cF)
+           Yb = this.loadScene()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L731` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L887) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L731)

```diff
-           this.atSendsStop = !1
+           null === Lb || void 0 === Lb || Lb._forceBlockMaterialDirtyMechanism(Qb)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L733-L771` → after: `L889-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L889-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L889-L903) · [Before (L733-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L733-L771)

```diff
-         return !this.stopped
-       }
-       forEachNetOut(FF) {
-         this.forEachOut(pF, "net-out", KF.ob.NetOutPtr, KF.ob.NetOutLen, KF.Xb, 0, ((cF, IF, sF, AF) => {
-           const uF = (0, KF.ge)(IF);
-           uF === KF.Yb.Frame ? FF((0, KF.ce)(IF), sF) : this.crash(pF, `net-out record at ${AF} is kind ${uF}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(FF) {
-         this.forEachOut(fF, "worker-out", KF.ob.WorkerOutPtr, KF.ob.WorkerOutLen, KF.yd, 4, ((cF, IF, sF, AF) => {
-           const uF = 255 & cF,
-             iF = uF === KF.Rd.Init ? this.initOf(sF, AF) : sF;
-           null !== iF && FF(uF, cF >>> 8 & 16777215, iF)
-         }))
-       }
-       initOf(FF, cF) {
- ... (23 more removed lines; see GitHub link above)
+         await Yb;
+         const {
+           root: Vb,
+           tree: Hb
+         } = this;
+         Vb && (Vb.NK(!0), Hb.meshes.push(Vb), Hb.rootNodes.push(Vb));
+         for (const rb of this.asset.model.nodes) {
+           const bb = this.nodeObjects.get(rb.index);
+           bb && ["TransformNode", "LiteNode"].includes(bb.getClassName()) && Hb.transformNodes.push(bb);
+           for (const Lb of null !== (Sb = this.nodePrimitives.get(rb.index)) && void 0 !== Sb ? Sb : []) {
+             var Sb;
+             Hb.meshes.push(Lb);
+             const bb = Lb.geometry;
+             bb && !Hb.geometries.includes(bb) && Hb.geometries.push(bb)
+           }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L774-L789` → after: `L906-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L906-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L906-L939) · [Before (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L774-L789)

```diff
-       forEachEvent(FF) {
-         if (this.stopped || null === this.lastHeader) return;
-         const cF = this.headerView(),
-           IF = cF[KF.ob.EventsPtr],
-           sF = cF[KF.ob.EventsLen];
-         if (0 === sF) return;
-         const AF = this.memory().buffer;
-         if (IF % 4 !== 0 || IF + sF > AF.byteLength) return void this.crash(OF, `events of ${sF} bytes at ${IF} outside ${AF.byteLength} bytes of memory`);
-         const uF = new DataView(AF, IF, sF);
-         let iF = 0;
-         for (; iF < sF;) {
-           const cF = iF + KF.$,
-             IF = cF <= sF ? uF.getUint32(iF, !0) : -1,
-             AF = IF >>> 16;
-           if (IF < 0 || AF > sF - cF) return void this.crash(OF, `event record at ${iF} overruns its ${sF} bytes`);
-           FF(65535 & IF, uF, cF, AF), iF = cF + (0, KF.oe)(AF)
+       createRoot() {
+         const bb = this.node("__root__", !0);
+         this.root = bb, bb.NK(!1), this.hT.useRightHandedSystem || sL(Ub, bb)
+       }
+       loadScene() {
+         const bb = [];
+         for (const Lb of this.asset.model.rootNodes) bb.push(this.loadNode(this.asset.model.nodes[Lb], (bb => {
+           bb.parent = this.root
+         })));
+         return bb.push(Promise.resolve()), Promise.all(bb).then((() => {}))
+       }
+       loadNode(bb, Lb) {
+         const Qb = `/nodes/${bb.index}`,
+           Yb = [],
+           Vb = Vb => {
+             if (lL(Vb, Qb), sL(bb, Vb), bb.hasCamera && !this.hT.useRightHandedSystem) {
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L791-L799` → after: `L941-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L941-L946) · [Before (L791-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L791-L799)

```diff
-       }
-       crashOn(FF, cF) {
-         cF instanceof sF.c ? this.crash(OF, cF.message) : this.crash(FF, cF)
-       }
-       crash(FF, cF) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: FF,
-           error: cF,
-           header: this.lastHeader
+         return Promise.all(Yb).then((() => {
+           for (const Qb of null !== (Lb = this.nodePrimitives.get(bb.index)) && void 0 !== Lb ? Lb : []) {
+             var Lb;
+             mL(Qb)
+           }
+           return this.nodeObjects.get(bb.index)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L802-L819` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L949-L967) · [Before (L802-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L802-L819)

```diff
-       headerWord(FF) {
-         return this.headerReadable() ? this.headerView()[FF] : 0
-       }
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
-       }
-       readLoadCounts(FF) {
-         const cF = this.loadCountWords();
-         return null !== cF && (FF.chunksReceived = cF[KF.Kb.ChunksReceived], FF.chunksCancelled = this.headerView()[KF.ob.ChunksCancelled], FF.chunksStored = cF[KF.Kb.ChunksStored], FF.jobsSent = cF[KF.Kb.JobsSent], FF.jobsDone = cF[KF.Kb.JobsDone], FF.jobsInFlight = cF[KF.Kb.Job … [truncated]
-       }
-       readViewQueuedPrograms() {
-         var FF, cF;
-         const IF = null !== (FF = null === (cF = this.loadCountWords()) || void 0 === cF ? void 0 : cF[KF.Kb.ViewQueuedPrograms]) && void 0 !== FF ? FF : 0;
-         return 0 === IF ? null : IF - 1
-       }
-       readFirstViewWait(FF, cF) {
- ... (2 more removed lines; see GitHub link above)
+       loadMesh(bb, Lb, Qb, Yb) {
+         const Vb = [],
+           Hb = Db(Lb);
+         if (1 === Qb.primitives.length) {
+           const Yb = Qb.primitives[0];
+           Vb.push(this.loadPrimitive(`${bb}/primitives/${Yb.index}`, Hb, Yb, (bb => {
+             this.nodeObjects.set(Lb.index, bb), this.nodePrimitives.set(Lb.index, [bb])
+           })))
+         } else {
+           const Yb = this.node(Hb, !1);
+           this.nodeObjects.set(Lb.index, Yb);
+           const Sb = [];
+           this.nodePrimitives.set(Lb.index, Sb);
+           for (const Lb of Qb.primitives) Vb.push(this.loadPrimitive(`${bb}/primitives/${Lb.index}`, `${Hb}_primitive${Lb.index}`, Lb, (bb => {
+             bb.parent = Yb, Sb.push(bb)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L821-L826` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L969-L985) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L821-L826)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const FF = this.core.kJ();
-         if (0 === FF) return null;
-         const cF = this.memory().buffer;
-         return cF !== this.loadCountsBuffer && (this.loadCountsBuffer = cF, this.loadCounts = new Uint32Array(cF, FF, KF.Bb)), this.loadCounts
+       loadPrimitive(bb, Lb, Qb, Yb) {
+         const Vb = [],
+           Hb = this.node(Lb, !0);
+         if (Hb.sideOrientation = this.hT.useRightHandedSystem ? TL.b.CounterClockWiseSideOrientation : TL.b.ClockWiseSideOrientation, Vb.push(this.geometryData.load(bb, Qb, Hb).then((bb => {
+             if ((0, SL.c)(Hb)) {
+               var Lb, Qb;
+               const Yb = bb;
+               Hb.replaceModel(Yb, Int32Array.of(0, null !== (Lb = null === (Qb = Yb.indexData) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : Yb.vertexCount, 0, Yb.vertexCount))
+             } else this.create((() => (bb.applyToMesh(Hb), bb)))
+           }))), this.materials) {
+           const bb = 0 === Qb.mode ? TL.b.PointListDrawMode : TL.b.TriangleFillMode,
+             Lb = null === Qb.material ? null : this.asset.model.materials[Qb.material];
+           Vb.push(this.loadMaterial(Lb, bb, (bb => {
+             Hb.material = bb
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L828-L830` → after: `L987-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L987-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L987-L1026) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L828-L830)

```diff
-       headerView() {
-         const FF = this.memory().buffer;
-         return FF !== this.headerBuffer && (this.headerBuffer = FF, this.header = new Uint32Array(FF, this.core.WQ(), KF.nb)), this.header
+       loadMaterial(bb, Lb, Qb) {
+         var Yb;
+         const Vb = `${null!==(Yb=null===bb||void 0===bb?void 0:bb.index)&&void 0!==Yb?Yb:"default"}:${Lb}`;
+         let Hb = this.materialData.get(Vb);
+         return Hb || (Hb = this.createMaterial(bb, Lb), this.materialData.set(Vb, Hb)), Qb(Hb.material), Hb.promise
+       }
+       createMaterial(bb, Lb) {
+         const Qb = bb ? bb.name || `material${bb.index}` : "__GLTFLoader._default",
+           {
+             style: Yb,
+             unlit: Vb
+           } = this.materials;
+         let Hb;
+         const Sb = this.create((() => {
+           const Sb = (0, aL.e)({
+             name: Qb,
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L842-L845` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1030-L1033) · [Before (L842-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L842-L845)

```diff
-     function AF(FF) {
-       sF = {
-         scanned: !1
-       };
+     function PL() {
+       wL.e.dracoDecodes = xb.decodes, wL.e.dracoWorkersStarted = xb.workersStarted, wL.e.dracoMostWorkers = xb.mostWorkers
+     }
+     async function gL(bb, Lb, Qb, Vb, Hb) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L847` → after: `L1035-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1035-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1035-L1042) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L847)

```diff
-         return FF()
+         return await async function(bb, Lb, Qb, Vb, Hb, Sb) {
+           var rb;
+           let fb;
+           const mb = null === (rb = (0, iL.i)()) || void 0 === rb ? void 0 : rb.eF,
+             Ab = null !== mb && void 0 !== mb && mb.dG && Lb === mb.N_() ? mb : null,
+             Fb = Hb && !Ab;
+           return await VL(bb, Lb, Qb, Vb, Yb.b, (bb => (fb = new xL(Lb, Fb), new zL(bb, Lb, fb, Fb, new AL(Lb, Vb), Sb, Ab).load())), !Hb), fb
+         }(bb, Lb, Qb, Kb, Vb, Hb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L849` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1044) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L849)

```diff
-         sF = null
+         PL()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L852-L880` → after: `L1047-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1047-L1052) · [Before (L852-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L852-L880)

```diff
- 
-     function uF() {
-       const FF = sF;
-       if (null === FF) return (0, KF.d)();
-       const cF = (0, KF.d)(!FF.scanned);
-       return FF.scanned = !0, cF
-     }
-   },
-   39171: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF
-     });
-     const KF = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
- ... (13 more removed lines; see GitHub link above)
+     async function JL(bb, Lb, Qb, Vb) {
+       try {
+         return await VL(bb, Lb, Qb, Kb, Yb.b, (bb => Vb(bb, new AL(Lb, Kb))))
+       } finally {
+         PL()
+       }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L882-L885` → after: `L1054-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1054-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1054-L1056) · [Before (L882-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L882-L885)

```diff
-     IF.d(cF, {
-       b: () => AF,
-       c: () => KF,
-       g: () => sF
+     FL = rb, ib || (ib = {
+       scriptUrl: new URL(FL.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(FL.wasmBinaryUrl, location.href).href
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L888-L930` → after: `L1059-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1059-L1061) · [Before (L888-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L888-L930)

```diff
-   38748: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF,
-       h: () => oF,
-       k: () => uF,
-       n: () => GF
-     });
-     var KF = IF(38735),
-       sF = IF(13);
-     const AF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function uF(FF) {
-       if (FF instanceof WebAssembly.RuntimeError) return !0;
-       const cF = FF instanceof Error ? FF.stack : void 0;
-       return "string" === typeof cF && AF.test(cF)
-     }
- ... (27 more removed lines; see GitHub link above)
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L932-L939` → after: `L1063-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1063-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1063-L1079) · [Before (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L932-L939)

```diff
-         cF = String(FF)
-       } catch {}
-       if ("[object Object]" !== cF) return cF;
-       try {
-         var IF, KF;
-         return null !== (IF = null === (KF = JSON.stringify(FF)) || void 0 === KF ? void 0 : KF.slice(0, rF)) && void 0 !== IF ? IF : cF
-       } catch {
-         return cF
+         try {
+           var Hb;
+           try {
+             Hb = new Vb.Blob([bb])
+           } catch (mb) {
+             (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
+           }
+           var Sb = Vb.URL || Vb.webkitURL,
+             rb = Sb.createObjectURL(Hb),
+             fb = new Vb[Lb](rb, Qb);
+           return Sb.revokeObjectURL(rb), fb
+         } catch (mb) {
+           return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
+         }
+       } catch (mb) {
+         if (!Yb) throw Error("Inline worker is not supported");
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L943-L947` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1083-L1084) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L943-L947)

```diff
-   38920: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   38928: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   57156: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L949-L988` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L1086-L1087) · [Before (L949-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L949-L988)

```diff
-   38735: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF,
-       h: () => AF,
-       l: () => bF,
-       m: () => uF,
-       n: () => sF
-     });
-     const KF = /^alloc_failed (\d+) bytes$/;
- 
-     function sF(FF, cF) {
-       return AF(FF, cF) ? `trap=alloc_failed ${cF} bytes` : `trap=${FF}`
-     }
- 
-     function AF(FF, cF) {
-       return "unreachable" === FF && cF > 0
- ... (24 more removed lines; see GitHub link above)
+   57151: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   38784: (FF, cF, IF) => {
+   57162: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/267.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => iF,
-       ITEM_SPRITES: () => AF,
-       ITEM_SPRITES_WITHOUT_FILE: () => uF,
-       ITEM_SPRITE_RUNS: () => sF,
-       MAX_SPRITE_ITEM_ID: () => KF
+       default: () => Hb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/267.js#L12-L16)

```diff
-     const KF = 10200,
-       sF = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       AF = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       uF = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       iF = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
+ 
+     function Hb() {
+       return Vb()('/*! For license information please see c6caxy.procGen.worker.41b2b556.worker.js.LICENSE.txt */\n(()=>{var bb={68:bb=>{const Lb="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Qb=()=>Lb.now(),Yb=bb=>bb===1/0||(bb= … [truncated]
+     }
+   },
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
+       try {
+         try {
+           var Hb;
+           try {
+             Hb = new Vb.Blob([bb])
+           } catch (mb) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L7)

```diff
-   44227: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => uF,
-       i: () => AF
+   57177: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L10)

```diff
-     var KF = IF(2639),
-       sF = IF(759);
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L12-L19` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L11-L12) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L12-L19)

```diff
-     function AF(FF, cF) {
-       return null !== FF.gameSource && (0, KF.m)(cF, FF.gameSource)
-     }
- 
-     function uF(FF, cF) {
-       if (null === FF.gameSource || "" === FF.gameSource || null === cF) return !0;
-       const IF = (0, sF.l)(cF) ? (0, sF.q)(cF) : null;
-       return null !== IF && AF(FF, IF)
+     function Hb() {
+       return Vb()('(()=>{var bb={14:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_bg.f79e172d7f70f1472379.wasm"},23:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_textures_bg.3a1d080c53eb1007c983.wasm"},12:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L22-L36` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L15-L17) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L22-L36)

```diff
-   44208: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => iF
-     });
-     var KF = IF(730),
-       sF = IF(44213),
-       AF = IF(39157);
-     async function uF(FF) {
-       const cF = await (0, sF.k)({
-         Helmet: IF(40943),
-         Chestplate: IF(40951),
-         Gauntlets: IF(40966),
-         Leggings: IF(40958),
-         Boots: IF(40963)
-       } [KF.e[FF]]);
+   39088: bb => {
+     bb.exports = function(bb, Lb, Qb, Yb) {
+       var Vb = self || window;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L68-L286` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L20) · [Before (L68-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L68-L286)

```diff
-           bF = await createImageBitmap(iF, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (oF) {
-           throw new sF.d("decode", `grayscale armour ${KF.e[FF]}`, {
-             cause: oF
-           })
-         }
-         return {
-           id: this.register(bF),
-           width: IF,
-           height: AF
-         }
-       }
-       part(FF) {
- ... (203 more removed lines; see GitHub link above)
+           var Hb;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L288` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L22) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L288)

```diff
-             IF = fF(await this.fetchFile(KF))
+             Hb = new Vb.Blob([bb])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L290-L292` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L24) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L290-L292)

```diff
-             throw new AF.d("fetch", KF, {
-               cause: sF
-             })
+             (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L294-L520` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L29) · [Before (L294-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L294-L520)

```diff
-           this.glbTakenCount.get(FF.word) === cF && this.glbImages.set(FF.word, IF)
-         }
-         const KF = null === (cF = IF) || void 0 === cF ? void 0 : cF[FF.index];
-         if (!KF) throw new AF.d("decode", `image ${FF.index} of file ${2147483647&FF.word}`, {
-           cause: null
-         });
-         return KF
-       }
-     }
- 
-     function JF(FF) {
-       let {
-         kind: cF,
-         index: IF,
-         word: KF
-       } = FF;
- ... (211 more removed lines; see GitHub link above)
+           var Sb = Vb.URL || Vb.webkitURL,
+             rb = Sb.createObjectURL(Hb),
+             fb = new Vb[Lb](rb, Qb);
+           return Sb.revokeObjectURL(rb), fb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L522` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L31) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L522)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", KF), window.onbeforeunload = null
+           return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L776-L950` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/268.js#L34-L35) · [Before (L776-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/268.js#L776-L950)

```diff
-         throw new iF("fetch", FF, {
-           cause: IF
-         })
-       }
-     }
-     async function rF(FF, cF, IF) {
-       try {
-         const cF = new Blob([FF.slice()], {
-           type: "image/png"
-         });
-         return await createImageBitmap(cF, {
-           premultiplyAlpha: "none",
-           colorSpaceConversion: "none",
-           imageOrientation: IF
-         })
-       } catch (KF) {
- ... (159 more removed lines; see GitHub link above)
+         if (!Yb) throw Error("Inline worker is not supported");
+         return new Vb[Lb](Yb, Qb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   38941: (FF, cF, IF) => {
+   39461: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L7)

```diff
-       d: () => iF,
-       h: () => uF
+       e: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L32` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L11) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L9-L32)

```diff
-     var KF = IF(5078);
-     let sF = null,
-       AF = null;
- 
-     function uF() {
-       return AF ??= IF.e(267).then((() => IF(38784))).then((FF => {
-         let {
-           ITEM_SPRITES: cF,
-           ITEM_SPRITES_WITHOUT_FILE: IF,
-           ITEM_FILES_WITHOUT_SPRITE: AF
-         } = FF;
-         sF = function(FF, cF, IF) {
-           const sF = new Set,
-             AF = (0, KF.v)(cF);
-           let uF = 0;
-           for (const [KF, iF] of FF.entries()) KF === AF[uF] ? uF++ : sF.add(iF);
- ... (8 more removed lines; see GitHub link above)
+     const Yb = 1 << 20,
+       Vb = 1 << 21,
+       Hb = 1024,
+       Sb = 2048;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L34-L36` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L13-L17) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L34-L36)

```diff
-     function iF(FF) {
-       var cF, IF;
-       return null !== (cF = null === (IF = sF) || void 0 === IF ? void 0 : IF.has(FF)) && void 0 !== cF && cF
+     function rb(bb, Lb, Qb) {
+       const rb = bb + Yb,
+         fb = Lb + Hb,
+         mb = Qb + Yb;
+       return rb < 0 || rb >= Vb || mb < 0 || mb >= Vb || fb < 0 || fb >= Sb ? -1 : (rb * Vb + mb) * Sb + fb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L39` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L20) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L39)

```diff
-   38837: (FF, cF, IF) => {
+   39452: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L41` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L22) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L41)

```diff
-       c: () => pF,
+       e: () => Yb,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L44` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L25-L29) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L44)

```diff
-       j: () => xF
+       k: () => Hb,
+       n: () => Ab,
+       r: () => mb,
+       t: () => fb,
+       u: () => rb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L46-L83` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L31-L32) · [Before (L46-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L46-L83)

```diff
-     var KF = IF(38846),
-       sF = IF(8728),
-       AF = IF(8806),
-       uF = IF(38851),
-       iF = IF(38855),
-       bF = IF(38858),
-       oF = IF(9134),
-       rF = IF(9258),
-       GF = IF(38867),
-       kF = IF(9453),
-       QF = IF(8583),
-       YF = IF(9729),
-       zF = IF(38876),
-       BF = IF(38879),
-       JF = IF(9753),
-       SF = IF(38884),
- ... (22 more removed lines; see GitHub link above)
+     Qb(4855);
+     Qb(39461);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L85-L104` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L34) · [Before (L85-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L85-L104)

```diff
-     function fF(FF) {
-       return `team-${FF.iconName}`
-     }
-     const MF = new Map;
-     for (const [aF, qF] of Object.entries(RF)) {
-       const FF = fF(qF),
-         cF = tF.M[aF];
-       cF && MF.set(cF.toLowerCase(), {
-         icon: FF,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
- ... (4 more removed lines; see GitHub link above)
+     function Yb(bb) {}
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L106-L111` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L36) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L106-L111)

```diff
-     function LF(FF) {
-       if (FF !== eF) {
-         eF = FF;
-         for (const FF of DF) FF()
-       }
-     }
+     function Vb(bb) {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L113-L116` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L38) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L113-L116)

```diff
-     function CF(FF) {
-       var cF;
-       return "string" === typeof FF && eF && null !== (cF = MF.get(FF.toLowerCase())) && void 0 !== cF ? cF : null
-     }
+     function Hb(bb) {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L118-L129` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L40) · [Before (L118-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L118-L129)

```diff
-     function xF(FF) {
-       return DF.add(FF), () => {
-         DF.delete(FF)
-       }
-     }
-   },
-   38825: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => sF,
-       g: () => uF
-     });
-     var KF = IF(9839);
+     function Sb(bb) {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L131-L141` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L42) · [Before (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L131-L141)

```diff
-     function sF(FF) {
-       const [cF, IF, , , KF] = FF.icon;
-       return {
-         width: cF,
-         height: IF,
-         path: "string" === typeof KF ? KF : KF.join(" ")
-       }
-     }
-     const AF = new Map([
-       ["trophy", sF(KF.c)]
-     ]);
+     function rb(bb) {}
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L143-L158` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L44) · [Before (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L143-L158)

```diff
-     function uF(FF) {
-       var cF;
-       return null !== (cF = AF.get(FF)) && void 0 !== cF ? cF : null
-     }
-   },
-   38913: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => rF,
-       h: () => bF,
-       i: () => iF,
-       j: () => oF
-     });
-     var KF = IF(2313);
-     let sF = null,
-       AF = 0;
-     const uF = new Set;
+     function fb(bb, Lb, Qb) {}
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L160-L162` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L46) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L160-L162)

```diff
-     function iF() {
-       return sF
-     }
+     function mb(bb) {}
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L164-L175` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L48) · [Before (L164-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L164-L175)

```diff
-     function bF() {
-       return AF
-     }
- 
-     function oF(FF) {
-       sF = FF, AF++, (0, KF.b)();
-       for (const cF of uF) cF()
-     }
- 
-     function rF(FF) {
-       uF.add(FF)
-     }
+     function Ab(bb) {}
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L177` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L50) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L177)

```diff
-   38935: (FF, cF, IF) => {
+   39437: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L180-L203` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L53-L68) · [Before (L180-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L180-L203)

```diff
-       h: () => iF
-     });
-     var KF = IF(38941);
-     let sF = null,
-       AF = null;
- 
-     function uF() {
-       return sF ??= IF.e(81).then((() => IF(44577))).catch((FF => {
-         throw sF = null, FF
-       })), sF
-     }
- 
-     function iF() {
-       return AF ??= Promise.all([uF(), (0, KF.h)()]).then((FF => {
-         let [cF] = FF;
-         return cF
- ... (8 more removed lines; see GitHub link above)
+       i: () => kb,
+       j: () => nb,
+       l: () => pb,
+       o: () => Db,
+       s: () => jb,
+       t: () => Ib,
+       u: () => Nb,
+       x: () => ab,
+       B: () => lb,
+       D: () => Kb,
+       H: () => cb,
+       K: () => Pb,
+       N: () => tb,
+       O: () => Zb,
+       R: () => Eb,
+       V: () => Bb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L205-L243` → after: `L70-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L70-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L70-L166) · [Before (L205-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L205-L243)

```diff
-     var KF = IF(5798),
-       sF = IF(1467),
-       AF = IF(718),
-       uF = IF(2367),
-       iF = IF(38837),
-       bF = IF(38820);
-     const oF = 10,
-       rF = 3,
-       GF = 3,
-       kF = [{
-         healthFraction: .25,
-         colour: "#ff0000"
-       }, {
-         healthFraction: .5,
-         colour: "#ffaa00"
-       }, {
- ... (23 more removed lines; see GitHub link above)
+     var Yb = Qb(6814),
+       Vb = Qb(39446),
+       Hb = (Qb(39452), Qb(7));
+     class Sb {
+       constructor(bb, Lb) {
+         this.memory = bb, this.access = Lb, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Hb.j(0), this.f32 = new Hb.g(0), this.u8 = new Hb.d(0), this.dataView = new Hb.i(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Hb.G)(this.memory()), this.u32 = new Hb.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Hb.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Hb.d(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, Hb.G)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L247-L248` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L171-L174) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L247-L248)

```diff
-       const cF = SF(FF);
-       return "glow" === FF.style ? cF * GF : Math.ceil(cF / 2) + 1
+       if (0 === bb) return rb;
+       const Lb = new Hb.d(Yb.Sb);
+       for (let Qb = 0; Qb < Yb.Sb; Qb++) Lb[Qb] = bb >>> 8 * Qb & 255;
+       return Lb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L250-L279` → after: `L176-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L176-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L176-L193) · [Before (L250-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L250-L279)

```diff
- 
-     function RF(FF, cF, IF) {
-       var KF, rF;
-       const RF = null !== (KF = zF(FF.info)) && void 0 !== KF ? KF : {},
-         pF = "string" === typeof FF.name ? FF.name : "",
-         fF = RF.subtitle;
-       if (Array.isArray(RF.content) && 0 === RF.content.length && !(Array.isArray(fF) && fF.length > 0)) return null;
-       const MF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
-         eF = "" === pF || !0 === FF.mesh ? pF : (0, sF.d)(pF, !IF.canSeeRealPlayerNames, MF);
-       if (!eF && !RF.content) return null;
-       const DF = "string" === typeof FF.colour ? FF.colour : "default",
-         LF = Object.hasOwn(AF.C, DF) ? AF.C[DF] : void 0,
-         CF = RF.content ? (0, bF.i)(RF.content, bF.e.DEFAULT_FONT_SIZE, IF, LF) : [{
-           kind: "text",
-           text: eF,
-           size: bF.e.DEFAULT_FONT_SIZE,
- ... (14 more removed lines; see GitHub link above)
+     class mb {
+       constructor(bb, Lb) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Sb(Lb, {
+           ptr: () => bb.rw(),
+           capacity: () => bb.zfb(),
+           reserve: Lb => bb.Zfb(Lb)
+         }), this.net = new Sb(Lb, {
+           ptr: () => bb.Efb(),
+           capacity: () => bb.Ifb(),
+           reserve: Lb => bb.nfb(Lb)
+         }), this.worker = new Sb(Lb, {
+           ptr: () => bb.gmb(),
+           capacity: () => bb.Pmb(),
+           reserve: Lb => bb.vfb(Lb)
+         }), this.cmd = new Sb(Lb, {
+           ptr: () => bb.Sfb(),
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L282-L392` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L196-L197) · [Before (L282-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L282-L392)

```diff
-       xF.push(...CF);
-       const PF = aF && "" !== pF ? IF.socialBadge(pF) : null;
-       null !== PF && xF.push({
-         kind: "rank",
-         rank: uF.h[PF]
-       }), "number" === typeof FF.wr && xF.push({
-         kind: "text",
-         text: ` ${FF.wr}m`,
-         size: bF.e.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const TF = fF ? (0, bF.i)(fF, bF.e.DEFAULT_SUBTITLE_FONT_SIZE, IF) : null,
-         dF = "string" === typeof RF.backgroundColor ? RF.backgroundColor : "#22283b",
-         XF = "string" === typeof RF.subtitleBackgroundColor ? RF.subtitleBackgroundColor : "#1a1e2d",
-         yF = zF(RF.healthbar),
-         lF = zF(RF.border),
- ... (95 more removed lines; see GitHub link above)
+       reset(bb, Lb, Qb) {
+         this.input.consume(bb), this.worker.consume(Lb), this.cmd.consume(Qb)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L395-L428` → after: `L200-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L200-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L200-L223) · [Before (L395-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L395-L428)

```diff
-   },
-   38820: (FF, cF, IF) => {
-     IF.d(cF, {
-       B: () => QF,
-       e: () => iF,
-       g: () => tF,
-       i: () => zF,
-       m: () => fF,
-       q: () => pF,
-       u: () => RF,
-       x: () => GF
-     });
-     var KF = IF(718),
-       sF = IF(440),
-       AF = IF(2464),
-       uF = IF(38825);
- ... (18 more removed lines; see GitHub link above)
+     var Ab = Qb(5046),
+       Fb = Qb(39109),
+       wb = Qb(3796),
+       Xb = Qb(6811),
+       Gb = Qb(39465);
+     const Tb = 1 << 24,
+       kb = "coreFrame",
+       ib = "fatalStatus",
+       ab = "otherCall",
+       lb = "coreRings",
+       Nb = "netIn",
+       sb = "abi",
+       xb = "netOut",
+       zb = "workerOut",
+       Pb = "worldgenHost",
+       gb = "eventWalker",
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L431-L432` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L226-L238) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L432)

```diff
-       const IF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
-       return Number.isFinite(IF) && IF > 0 ? IF : cF
+       bb.forEachWorkerOut(((Qb, Vb, Hb) => {
+         if ((0, Yb.pe)(Qb)) try {
+           var Sb;
+           null === (Sb = Lb.worldgen) || void 0 === Sb || Sb.take(Qb, Hb)
+         } catch (fb) {
+           bb.crash(Pb, fb)
+         } else try {
+           var rb;
+           null === (rb = Lb.mesh) || void 0 === rb || rb.take(Qb, Vb, Hb)
+         } catch (fb) {
+           bb.crash(Ib, fb)
+         }
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L435-L436` → after: `L242-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L242-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L242-L249) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L435-L436)

```diff
-     function kF(FF) {
-       return rF(FF) ? FF : void 0
+     function Bb(bb, Lb) {
+       let Qb = !1;
+       const Yb = () => {
+         Qb = !1, Lb()
+       };
+       return () => {
+         !Qb && bb.cursor >= Ob && (Qb = !0, queueMicrotask(Yb))
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L440-L442` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L254-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L254-L267) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L440-L442)

```diff
-       const cF = "number" === typeof FF ? KF.F[FF] : FF;
-       return "string" === typeof cF && Object.hasOwn(KF.n, cF) ? KF.n[cF] : void 0
-     }
+       return ob.has(bb.site) ? bb.error instanceof WebAssembly.RuntimeError || (0, Vb.h)(bb.error) : !hb.has(bb.site) && bb.error instanceof Error
+     }
+     const Cb = "events",
+       qb = [],
+       ub = "debugLog",
+       cb = "terrainTextures",
+       yb = "sunShadowTextures",
+       Wb = "joinWarm",
+       Db = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       Ub = new TextDecoder;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L445` → after: `L270-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L270-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L270-L283) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L445)

```diff
-       return "string" === typeof FF ? FF : rF(FF) ? "string" === typeof FF.translationKey ? cF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? cF.shownPlayerName(FF.entityName) : "" : void 0 … [truncated]
+       const {
+         site: Qb,
+         error: Vb,
+         header: Hb
+       } = bb, Sb = Hb ? (0, Yb.he)(Hb.lastError) : "noFrame", rb = `CORE-${Qb===ib?Sb:Qb}`, fb = null === Vb || void 0 === Vb ? "" : ` ${(0,Fb.i)(Vb)}`, mb = {
+         site: Qb,
+         wasmBuild: Lb.wasm,
+         clientVersion: Lb.client
+       };
+       return Hb && (mb.status = String(Hb.status), mb.lastError = Sb, mb.lastErrorCode = String(Hb.lastError), mb.lastErrorDetail = String(Hb.lastErrorDetail), mb.errorCount = String(Hb.errorCount), mb.frameIndex = String(Hb.frameIndex), mb.tickIndex = String(Hb.tickIndex)), {
+         code: rb,
+         message: `core ${Qb}, last error ${Sb};${fb}`,
+         details: mb
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L447-L451` → after: `L285-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L285-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L285-L381) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L447-L451)

```diff
- 
-     function zF(FF, cF, IF, KF) {
-       if (!Array.isArray(FF)) return [];
-       const AF = [];
-       for (const oF of FF) {
+     class nb {
+       constructor(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = bb, this.memory = Lb, this.handlers = Qb, this.webGpu = Yb, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
+           ptr: 0,
+           len: 0,
+           net: qb,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new mb(bb, Lb)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L453-L458` → after: `L383-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L383-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L383-L401) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L453-L458)

```diff
-         if (rF(oF) && "chatTag" in oF) {
-           AF.push({
-             kind: "rank",
-             rank: oF
-           });
-           continue
+         null !== Mb && null !== Eb && wb === Yb.F.Errors && (null === (Ob = (Bb = this.handlers).onErrors) || void 0 === Ob || Ob.call(Bb, Mb));
+         const hb = null === Eb ? qb : this.readEvents(Ab);
+         if (rb.consume(Ab - (null !== Eb && void 0 !== Eb ? Eb : 0)), this.netKept = null !== Eb && void 0 !== Eb ? Eb : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== xb) return this.crash(kb, void 0 === sb || sb instanceof Vb.b ? xb.error : sb), !1;
+         if (void 0 !== sb || null === Mb) return this.crashOn(kb, sb), !1;
+         if (Kb) return this.crash(ib, null), !1;
+         const tb = this.headerView()[Yb.cb.FrameDraw];
+         if (this.lastFrameKind = (0, Xb.f)(Fb, tb), wb === Yb.F.Fatal) return this.crash(ib, null), !1;
+         if (null === Eb) return this.crash(Nb, `the core kept ${Ib} of ${Ab} net-in bytes`), !1;
+         if (this.eventWalker) {
+           if (this.stopped) return !1;
+           const bb = this.frameEvents,
+             Lb = this.headerView();
+           bb.ptr = Lb[Yb.cb.EventsPtr], bb.len = Lb[Yb.cb.EventsLen], bb.net = hb, bb.kind = this.lastFrameKind;
+           try {
+             this.eventWalker(bb)
+           } catch (cb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L460-L468` → after: `L403-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L403-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L403-L464) · [Before (L460-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L460-L468)

```diff
-         if (rF(oF) && "icon" in oF && !("mainRGB" in oF)) {
-           const FF = kF(oF.style);
-           AF.push({
-             kind: "icon",
-             icon: String(oF.icon),
-             size: GF(null === FF || void 0 === FF ? void 0 : FF.fontSize, iF.DEFAULT_FONT_SIZE),
-             colour: (0, sF.kc)(FF)
-           });
-           continue
+         for (const Yb of hb) {
+           if (this.stopped) return !1;
+           try {
+             var Cb, ub;
+             null === (Cb = (ub = this.handlers).onNetEvent) || void 0 === Cb || Cb.call(ub, Yb)
+           } catch (cb) {
+             return this.crashOn(Jb, cb), !1
+           }
+         }
+         return this.handEnvEvents()
+       }
+       handEnvEvents() {
+         for (const Hb of this.graceEvents) {
+           if (this.stopped) return !1;
+           try {
+             var bb, Lb;
+ ... (46 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L470-L477` → after: `L466-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L466-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L466-L473) · [Before (L470-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L470-L477)

```diff
-         if (rF(oF) && (0, sF.Hb)(oF)) {
-           AF.push({
-             kind: "text",
-             text: "",
-             size: cF,
-             colour: KF
-           });
-           continue
+         return !0
+       }
+       setHoldDraws(bb) {
+         this.drawsHeld = bb
+       }
+       setUiPrefs(bb) {
+         this.unsentUiPrefs = {
+           ...bb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L479-L494` → after: `L475-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L475-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L475-L643) · [Before (L479-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L479-L494)

```diff
-         let FF, QF;
-         rF(oF) && (0, sF.Db)(oF) ? (FF = IF.keyBindingText(String(oF.action)), QF = kF(oF.style)) : rF(oF) && "str" in oF ? (FF = oF.str, QF = kF(oF.style)) : FF = oF;
-         const zF = GF(null === (uF = QF) || void 0 === uF ? void 0 : uF.fontSize, cF),
-           BF = null !== (bF = (0, sF.kc)(QF)) && void 0 !== bF ? bF : KF;
-         if (rF(FF) && "string" === typeof FF.translationKey) {
-           const cF = IF.translate(FF.translationKey, FF.params);
-           if (cF.some((FF => "string" !== typeof FF))) {
-             for (const FF of cF) AF.push("string" === typeof FF ? {
-               kind: "text",
-               text: FF,
-               size: zF,
-               colour: BF
-             } : {
-               kind: "icon",
-               icon: FF.icon,
-               size: zF
+       }
+       setEnvPrefs(bb) {
+         this.unsentEnvPrefs = {
+           ...bb
+         }
+       }
+       setLookPrefs(bb) {
+         this.unsentLookPrefs = {
+           ...bb
+         }
+       }
+       queueOptions(bb, Lb) {
+         return !this.isStopped && (Lb.byteLength > Yb.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+           aux: bb,
+           payload: Lb
+         }), !0))
+ ... (153 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L496` → after: `L645-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L645-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L645-L703) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L496)

```diff
-             continue
+             null === (Fb = (wb = this.handlers).onCoreErrors) || void 0 === Fb || Fb.call(wb, Lb, Kb(1 + 2 * bb))
+           } else if (eb === Yb.Q.RenderReload) {
+             var Xb, Gb;
+             if (fb !== Yb.ed.BYTES) return this.crash(Cb, `RenderReload at ${Ab} of ${fb} bytes`), qb;
+             null === (Xb = (Gb = this.handlers).onRenderReload) || void 0 === Xb || Xb.call(Gb, Kb(0), Kb(1), Kb(2))
+           } else if (eb === Yb.Q.JoinPreloadEnded) {
+             var Tb, kb;
+             if (fb !== Yb.tb.BYTES) return this.crash(Cb, `JoinPreloadEnded at ${Ab} of ${fb} bytes`), qb;
+             null === (Tb = (kb = this.handlers).onJoinPreloadEnded) || void 0 === Tb || Tb.call(kb, {
+               chunks: Kb(Yb.tb.CHUNKS),
+               bytes: Kb(Yb.tb.BYTES_HELD),
+               asked: Kb(Yb.tb.ASKED),
+               replaced: Kb(Yb.tb.REPLACED),
+               dropped: Kb(Yb.tb.DROPPED)
+             })
+           } else if (eb === Yb.Q.Images) {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L499-L504` → after: `L707-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L707-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L707-L815) · [Before (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L499-L504)

```diff
-         AF.push({
-           kind: "text",
-           text: YF(FF, IF),
-           size: zF,
-           colour: BF
-         })
+         return Hb
+       }
+       takeSends(bb) {
+         this.atSendsStop = !0;
+         try {
+           bb()
+         } catch (Lb) {
+           this.crashOn(Mb, Lb)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(bb) {
+         this.forEachOut(xb, "net-out", Yb.cb.NetOutPtr, Yb.cb.NetOutLen, Yb.Wb, 0, ((Lb, Qb, Vb, Hb) => {
+           const Sb = (0, Yb.we)(Qb);
+ ... (93 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L510` → after: `L828-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L828-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L828-L835) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L510)

```diff
-       return void 0 !== FF && "rank" !== FF.kind
+       Vb = {
+         scanned: !1
+       };
+       try {
+         return bb()
+       } finally {
+         Vb = null
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L513-L516` → after: `L838-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L838-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L838-L842) · [Before (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L513-L516)

```diff
-     function JF(FF, cF) {
-       const IF = BF(FF),
-         KF = BF(cF);
-       return void 0 === FF && !KF || !IF && void 0 === cF ? 0 : IF !== KF ? .5 * iF.HORIZONTAL_PADDING : 0
+     function Sb() {
+       const bb = Vb;
+       if (null === bb) return (0, Yb.e)();
+       const Lb = (0, Yb.e)(!bb.scanned);
+       return bb.scanned = !0, Lb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L520` → after: `L867-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L867-L869) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L520)

```diff
-       return "rank" === FF.kind ? iF.DEFAULT_FONT_SIZE : FF.size
+       if (bb instanceof WebAssembly.RuntimeError) return !0;
+       const Lb = bb instanceof Error ? bb.stack : void 0;
+       return "string" === typeof Lb && Hb.test(Lb)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L524-L527` → after: `L873-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L873-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L873-L879) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L524-L527)

```diff
-       return "icon" === FF.kind ? FF.size : "rank" === FF.kind ? FF.rank.icon === KF.r ? AF.e + iF.HORIZONTAL_PADDING : function(FF, cF) {
-         const IF = cF.rankIcon(FF.rank.icon);
-         return IF ? bF * (IF.width / IF.height) : bF
-       }(FF, IF) + iF.HORIZONTAL_PADDING : (IF.glyphsShown(FF.text), cF.font = oF(FF.size), cF.measureText(FF.text).width)
+       var Vb;
+       const Sb = bb instanceof Error ? bb.name : "thrown",
+         rb = (bb instanceof Error && null !== (Vb = bb.stack) && void 0 !== Vb ? Vb : "").split("\n").filter((bb => Hb.test(bb))).slice(0, 8).map((bb => bb.trim())),
+         fb = null === Lb ? "wasm memory unknown" : `wasm memory ${Math.round(Lb/2**20)} MB`,
+         mb = null === Qb.panic ? "" : `, panic: ${(0,Yb.f)(Qb.panic)}`,
+         Ab = `${Sb}: ${bb instanceof Error?bb.message:String(bb)}`;
+       return `${(0,Yb.l)(Qb.kind,Qb.refusedBytes)} ${Ab} (${fb})${mb}${rb.length>0?` | ${rb.join(" < ")}`:""}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L530-L534` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L883-L888) · [Before (L530-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L530-L534)

```diff
-     function tF(FF, cF, IF) {
-       if (0 === FF.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
+     function mb(bb) {
+       var Lb;
+       let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(bb instanceof Error) || !fb.test(bb.message)) return {};
+       if (!("detached" in Qb)) return {
+         arrayBufferDetached: "absent"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L548-L550` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L891) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L548-L550)

```diff
-         width: AF,
-         height: KF + iF.VERTICAL_PADDING,
-         sizes: sF
+         arrayBufferDetached: (0, Vb.V)(null === (Lb = (0, Vb.O)(Qb, "detached")) || void 0 === Lb ? void 0 : Lb.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L554-L558` → after: `L896-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L896-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L896-L906) · [Before (L554-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L554-L558)

```diff
-     function RF(FF, cF, IF, KF, sF, AF, uF) {
-       cF += JF(void 0, FF[0]);
-       for (let iF = 0; iF < FF.length; iF++) {
-         const bF = pF(FF[iF], cF, IF, KF, sF, AF, uF);
-         cF += 0 === bF ? 0 : bF + JF(FF[iF], FF[iF + 1])
+     function Fb(bb) {
+       let Lb = "[object Object]";
+       try {
+         Lb = String(bb)
+       } catch {}
+       if ("[object Object]" !== Lb) return Lb;
+       try {
+         var Qb, Yb;
+         return null !== (Qb = null === (Yb = JSON.stringify(bb)) || void 0 === Yb ? void 0 : Yb.slice(0, Ab)) && void 0 !== Qb ? Qb : Lb
+       } catch {
+         return Lb
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L632` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L910) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L632)

```diff
-   38910: (FF, cF, IF) => {
+   39099: (bb, Lb, Qb) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L638-L642` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L915-L916) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L638-L642)

```diff
-       i: () => vF,
-       m: () => Fc,
-       o: () => rc,
-       s: () => gF,
-       u: () => NF
+       j: () => Sb,
+       l: () => Vb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L644-L729` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L918) · [Before (L644-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L644-L729)

```diff
-     var KF = IF(5798),
-       sF = IF(5818),
-       AF = IF(36473),
-       uF = IF(5076),
-       iF = IF(5067),
-       bF = IF(1640),
-       oF = IF(38813),
-       rF = IF(120),
-       GF = IF(1460),
-       kF = IF(38837),
-       QF = IF(38913),
-       YF = IF(450),
-       zF = IF(38917);
-     const BF = "Jetbrains Mono",
-       JF = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       SF = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (70 more removed lines; see GitHub link above)
+     const Yb = /^alloc_failed (\d+) bytes$/;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L731-L802` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L920-L921) · [Before (L731-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L731-L802)

```diff
-     function gF() {
-       ZF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (MF.clear(), eF.clear(), DF = !1, jF = "all") : "none" === jF && (jF = "notBoards");
-       for (const FF of wF) FF()
-     }(0, kF.j)((() => {
-       gF(!1)
-     })), (0, bF.p)((() => {
-       (function() {
-         const FF = HF;
-         return HF = !1, FF
-       })() && gF(!1)
-     }));
-     const WF = new class {
-       constructor(FF) {
-         this.loaded = FF, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
- ... (56 more removed lines; see GitHub link above)
+     function Vb(bb, Lb) {
+       return Hb(bb, Lb) ? `trap=alloc_failed ${Lb} bytes` : `trap=${bb}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L805-L807` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L924-L925) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L805-L807)

```diff
-     function cc(FF) {
-       if ("none" === jF || null === FF) return;
-       FF(UF, "all" === jF ? 0 : hF, new Uint8Array(0)) && (jF = "none")
+     function Hb(bb, Lb) {
+       return "unreachable" === bb && Lb > 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L813-L818` → after: `L929-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L929-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L929-L935) · [Before (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L813-L818)

```diff
-       var KF;
-       const sF = IF ? `${FF}#${IF.join(",")}` : FF,
-         AF = Ic.get(sF);
-       if (AF) return AF.image;
-       const uF = {
-         image: null !== (KF = Kc.get(sF)) && void 0 !== KF ? KF : null
+       const Yb = function(bb) {
+         return bb instanceof WebAssembly.RuntimeError ? /unreachable/i.test(bb.message) ? "unreachable" : /out of bounds/i.test(bb.message) ? "out_of_bounds" : "runtime_error" : (bb instanceof RangeError || bb instanceof Error && "InternalError" === bb.name) && /call stack|recurs … [truncated]
+       }(bb);
+       if ("unreachable" !== Yb) return {
+         kind: Yb,
+         panic: null,
+         refusedBytes: 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L820-L854` → after: `L937-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L937-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L937-L943) · [Before (L820-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L820-L854)

```diff
-       return Ic.set(sF, uF), cF().then((async FF => {
-         if (null === FF) return null;
-         const cF = new Image;
-         cF.crossOrigin = "anonymous", cF.src = FF, await cF.decode();
-         const KF = await createImageBitmap(cF);
-         if (!IF) return KF;
-         try {
-           return function(FF, cF) {
-             let [IF, KF, sF] = cF;
-             const AF = (0, oF.g)(FF.width, FF.height),
-               {
-                 canvas: uF
-               } = AF;
-             return AF.drawImage(FF, 0, 0), AF.globalCompositeOperation = "multiply", AF.fillStyle = `rgb(${IF}, ${KF}, ${sF})`, AF.fillRect(0, 0, uF.width, uF.height), AF.globalCompositeOperation = "destination-in", AF.drawImage(FF, 0, 0), uF
-           }(KF, IF)
-         } finally {
- ... (19 more removed lines; see GitHub link above)
+       const Vb = Lb(),
+         Hb = Qb();
+       return {
+         kind: Yb,
+         panic: Hb > 0 ? null : Vb,
+         refusedBytes: Hb
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L858-L920` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/269.js#L948) · [Before (L858-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/269.js#L858-L920)

```diff
-       return Ac.has(FF) ? sc(`icon:${FF}`, (async () => {
-         var cF, IF;
-         return null !== (cF = null === (IF = (0, QF.i)()) || void 0 === IF ? void 0 : IF.textureUrl(FF)) && void 0 !== cF ? cF : (await (0, LF.e)()).ingameIconUrl(FF)
-       })) : null
-     }
-     let oc = "unasked";
-     const rc = {
-       get canSeeRealPlayerNames() {
-         return rF.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return rF.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return nF
-       },
- ... (47 more removed lines; see GitHub link above)
+       return bb.replace(/\s*\n\s*/g, " / ").slice(0, rb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L10368` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L16) · [Before (L4-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L10368)

```diff
-   56438: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => BF,
-       g: () => iF,
-       i: () => uF,
-       l: () => oF
-     });
-     var KF = IF(40175),
-       sF = IF(41742),
-       AF = IF(41739);
- 
-     function uF(FF, cF, IF, KF) {
-       const sF = AF.s;
-       cF.fill(0), FF.gravity.toArray(cF, sF.gravity), FF.colorDead.toArray(cF, sF.colorDead), IF[sF.ramp] = FF.useRampGradients ? 1 : 0;
-       const uF = FF.getColorGradients(),
-         iF = kF(FF, uF, "colour", KF);
- ... (10349 more removed lines; see GitHub link above)
+   39142: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       ITEM_FILES_WITHOUT_SPRITE: () => rb,
+       ITEM_SPRITES: () => Hb,
+       ITEM_SPRITES_WITHOUT_FILE: () => Sb,
+       ITEM_SPRITE_RUNS: () => Vb,
+       MAX_SPRITE_ITEM_ID: () => Yb
+     });
+     const Yb = 10217,
+       Vb = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Hb = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Sb = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       rb = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   39163: (FF, cF, IF) => {
+   39145: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       capturePreviewPicture: () => ab,
+       holdPreviewsLow: () => Hb.d,
+       openLiveFigure: () => ib,
+       pageRenderBackend: () => Xb.E,
+       rasterNametag: () => wb.rasterNametag,
+       yoursOnly: () => Gb
+     });
+     var Yb = Qb(36893),
+       Vb = Qb(36881),
+       Hb = Qb(39147),
+       Sb = Qb(39152),
+       rb = Qb(4768),
+       fb = Qb(5524);
+     var mb = Qb(39157),
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L12-L16` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/271.js#L141-L143) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/271.js#L12-L16)

```diff
-       k: () => iF,
-       l: () => uF,
-       o: () => oF,
-       p: () => KF,
-       q: () => AF
+       m: () => mb,
+       n: () => Yb,
+       o: () => Hb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L31-L32` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/271.js#L158-L159) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/271.js#L31-L32)

```diff
-         title: `wasmUnsupported:${FF}Title`,
-         help: `wasmUnsupported:${FF}Help${cF?"App":""}`,
+         title: `wasmUnsupported:${bb}Title`,
+         help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L51` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/271.js#L178) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/271.js#L51)

```diff
-         help: cF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L58` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/271.js#L185) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/271.js#L58)

```diff
-         title: `wasmUnsupported:${FF}Title`,
+         title: `wasmUnsupported:${bb}Title`,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   39181: (FF, cF, IF) => {
+   39186: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       CreateCustomLobby: () => xF
+       rasterNametag: () => Sb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L46` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L13) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L46)

```diff
-     IF(39187);
-     var KF = IF(5949),
-       sF = IF(83),
-       AF = IF(1955),
-       uF = IF(1294),
-       iF = IF.n(uF),
-       bF = IF(4942),
-       oF = IF(1322),
-       rF = IF(1400),
-       GF = IF(5910),
-       kF = IF(1714),
-       QF = IF(39191),
-       YF = IF(1393),
-       zF = IF(137),
-       BF = IF(1775),
-       JF = IF(26),
- ... (23 more removed lines; see GitHub link above)
+     var Yb = Qb(39189),
+       Vb = Qb(39195),
+       Hb = Qb(39291);
+     async function Sb(bb) {
+       var Lb;
+       await Hb.n.load();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L48-L51` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L15-L23) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L48-L51)

```diff
-         baseOptions: {
-           gameNameWithVariation: UF ? "classic" : aF,
-           name: "",
-           visibility: "unlisted"
+           name: bb.name,
+           info: null,
+           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
+           ranks: bb.ranks,
+           effects: [],
+           health: null,
+           CS: null,
+           hideNameSeed: null,
+           player: !bb.isYou && void 0 === bb.relation
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L53-L79` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L25-L27) · [Before (L53-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L53-L79)

```diff
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === aF ? "flat" : "default",
-           schematicIdList: []
-         },
-         worldOptions: null
-       };
-       UF && (ZF.worldOptions = {
-         defaultGamemode: PF,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
- ... (11 more removed lines; see GitHub link above)
+         Sb = document.createElement("canvas");
+       Sb.getContext("2d", {
+         willReadFrequently: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L81-L90` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L29-L33) · [Before (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L81-L90)

```diff
-       const [jF, NF] = (0, sF.useState)(ZF), [wF, EF] = (0, sF.useState)(null);
- 
-       function gF(FF, cF) {
-         NF({
-           ...jF,
-           baseOptions: {
-             ...jF.baseOptions,
-             [FF]: cF
-           }
-         })
+       const [rb, fb] = (0, Vb.e)((0, Vb.h)(Yb.b.Nametag, Qb), Sb, !0);
+       return 0 === rb || 0 === fb ? null : {
+         src: Sb.toDataURL("image/png"),
+         width: rb,
+         height: fb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L477-L705` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/272.js#L36) · [Before (L477-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/272.js#L477-L705)

```diff
-   },
-   39202: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => bF
-     });
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(83),
-       uF = IF(5901),
-       iF = IF(1490);
- 
-     function bF(FF) {
-       let {
-         locked: cF,
-         children: IF
-       } = FF;
- ... (213 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   39191: (FF, cF, IF) => {
+   39327: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L7)

```diff
-       c: () => rF,
-       f: () => kF
+       b: () => rb,
+       e: () => Sb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L15` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L9-L32) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L9-L15)

```diff
-     var KF = IF(83),
-       sF = IF(1590),
-       AF = IF(1393),
-       uF = IF(1722),
-       iF = IF(5296),
-       bF = IF(6627),
-       oF = IF(1490);
+     var Yb = Qb(5363);
+     let Vb = null,
+       Hb = null;
+ 
+     function Sb() {
+       return Hb ??= Qb.e(270).then((() => Qb(39142))).then((bb => {
+         let {
+           ITEM_SPRITES: Lb,
+           ITEM_SPRITES_WITHOUT_FILE: Qb,
+           ITEM_FILES_WITHOUT_SPRITE: Hb
+         } = bb;
+         Vb = function(bb, Lb, Qb) {
+           const Vb = new Set,
+             Hb = (0, Yb.u)(Lb);
+           let Sb = 0;
+           for (const [Yb, rb] of bb.entries()) Yb === Hb[Sb] ? Sb++ : Vb.add(rb);
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L18-L51` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L35-L43) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L18-L51)

```diff
-       let {
-         loading: cF,
-         schematics: IF,
-         onSchematicPicked: KF,
-         selectedSchematicIdList: sF = [],
-         disableAutoExport: bF
-       } = FF;
-       const {
-         t: rF
-       } = (0, AF.F)();
-       return (0, oF.jsxs)("div", {
-         className: "SchematicList",
-         children: [cF && (0, oF.jsx)(uF.b, {}), !cF && 0 === IF.length && (0, oF.jsx)("div", {
-           className: "NoSchematicsText",
-           children: rF("worldBuilder:noSavedSchematic")
-         }), !cF && IF.map((FF => (0, oF.jsx)(iF.f, {
- ... (18 more removed lines; see GitHub link above)
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = Vb) || void 0 === Qb ? void 0 : Qb.has(bb)) && void 0 !== Lb && Lb
+     }
+   },
+   39200: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
+       const Yb = document.createElement("canvas");
+       return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L55-L92` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L101-L115) · [Before (L55-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L55-L92)

```diff
-       let {
-         ownedSchematics: cF,
-         currentWorldSchematicId: IF,
-         onClose: sF
-       } = FF;
-       const {
-         t: uF
-       } = (0, AF.F)(), [iF, GF] = (0, KF.useState)(null);
-       return (0, oF.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === iF && (0, oF.jsxs)(oF.Fragment, {
-           children: [(0, oF.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: uF("worldBuilder:schematicList")
-           }), (0, oF.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (22 more removed lines; see GitHub link above)
+       return `team-${bb.iconName}`
+     }
+     const Pb = new Map;
+     for (const [Mb, ob] of Object.entries(sb)) {
+       const bb = zb(ob),
+         Lb = Nb.G[Mb];
+       Lb && Pb.set(Lb.toLowerCase(), {
+         icon: bb,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L97-L111` → after: `L122-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L122-L136) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L97-L111)

```diff
-       let {
-         ownedSchematics: cF,
-         currentWorldSchematicId: IF,
-         onClose: KF
-       } = FF;
-       sF.NotificationProvider.showCustomPopup({
-         body: FF => (0, oF.jsx)(GF, {
-           ownedSchematics: cF,
-           currentWorldSchematicId: IF,
-           onClose: FF
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: KF,
-         unlockPointerKey: "schematicListPopup"
-       })
+       if (bb !== gb) {
+         gb = bb;
+         for (const bb of Jb) bb()
+       }
+     }
+ 
+     function Kb(bb) {
+       var Lb;
+       return "string" === typeof bb && gb && null !== (Lb = Pb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : null
+     }
+ 
+     function pb(bb) {
+       return Jb.add(bb), () => {
+         Jb.delete(bb)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L114-L116` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L139-L142) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L114-L116)

```diff
-   56330: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       runClientGameMessage: () => xF
+   39211: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb,
+       e: () => Sb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L118-L131` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L144) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L118-L131)

```diff
-     var KF = IF(2782),
-       sF = IF(2811),
-       AF = IF(1582),
-       uF = IF(39191),
-       iF = IF(6672),
-       bF = IF(1294),
-       oF = IF.n(bF),
-       rF = IF(83),
-       GF = IF(1590),
-       kF = IF(1714),
-       QF = IF(450),
-       YF = IF(1393),
-       zF = IF(1625),
-       BF = IF(1490);
+     var Yb = Qb(10106);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L134-L194` → after: `L147-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L147-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L147-L258) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L134-L194)

```diff
-       let {
-         onFilePicked: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, YF.F)(), [KF, sF] = (0, rF.useState)(null), {
-         getRootProps: AF,
-         getInputProps: uF,
-         isDragActive: bF
-       } = (0, iF.b)({
-         onDrop: FF => {
-           FF.length > 0 && sF(FF[0])
-         },
-         useFsAccessApi: !1
-       }), GF = KF && KF.size > 1024 * QF.xd;
-       return (0, BF.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       const [Lb, Qb, , , Yb] = bb.icon;
+       return {
+         width: Lb,
+         height: Qb,
+         path: "string" === typeof Yb ? Yb : Yb.join(" ")
+       }
+     }
+     const Hb = new Map([
+       ["trophy", Vb(Yb.d)]
+     ]);
+ 
+     function Sb(bb) {
+       var Lb;
+       return null !== (Lb = Hb.get(bb)) && void 0 !== Lb ? Lb : null
+     }
+   },
+ ... (96 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L198-L234` → after: `L262-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L262-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L262-L360) · [Before (L198-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L198-L234)

```diff
-       let {
-         ownedSchematics: cF,
-         onClose: IF,
-         onChosenPreset: KF,
-         onChosenFile: sF
-       } = FF;
-       const {
-         t: AF
-       } = (0, YF.F)();
-       return (0, BF.jsxs)(BF.Fragment, {
-         children: [(0, BF.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: AF("worldBuilder:loadSchematic")
-         }), (0, BF.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: AF("worldBuilder:chooseOneOfYourSchematics")
- ... (21 more removed lines; see GitHub link above)
+       const Lb = ab(bb);
+       return "glow" === bb.style ? Lb * Fb : Math.ceil(Lb / 2) + 1
+     }
+ 
+     function sb(bb, Lb, Qb) {
+       var Yb, Ab;
+       const sb = null !== (Yb = Tb(bb.info)) && void 0 !== Yb ? Yb : {},
+         xb = "string" === typeof bb.name ? bb.name : "",
+         zb = sb.subtitle;
+       if (Array.isArray(sb.content) && 0 === sb.content.length && !(Array.isArray(zb) && zb.length > 0)) return null;
+       const Pb = "number" === typeof bb.hideNameSeed ? bb.hideNameSeed : null,
+         gb = "" === xb || !0 === bb.mesh ? xb : (0, Vb.d)(xb, !Qb.canSeeRealPlayerNames, Pb);
+       if (!gb && !sb.content) return null;
+       const Jb = "string" === typeof bb.colour ? bb.colour : "default",
+         eb = Object.hasOwn(Hb.t, Jb) ? Hb.t[Jb] : void 0,
+         Kb = sb.content ? (0, fb.l)(sb.content, fb.e.DEFAULT_FONT_SIZE, Qb, eb) : [{
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L237-L238` → after: `L363-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L363-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L363-L408) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L237-L238)

```diff
-         })]
-       })
+           if (hb) {
+             const Lb = [];
+             lb(hb, "nametag") && Lb.push({
+               x: QL,
+               y: YL,
+               width: LL,
+               height: qb.height + (Ib ? ub.height : 0)
+             }), Yb && lb(hb, "healthbar") && Lb.push(Yb), Lb.length > 0 && function(bb, Lb, Qb) {
+               const Yb = ab(Lb),
+                 Vb = Yb / 2,
+                 Hb = bb => bb.width > 0 && bb.height > 0,
+                 Sb = Qb.map((bb => ({
+                   x: bb.x + Vb,
+                   y: bb.y + Vb,
+                   width: bb.width - Yb,
+                   height: bb.height - Yb
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L240-L243` → after: `L410-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L410-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L410-L435) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L240-L243)

```diff
-     var VF = IF(6627),
-       tF = IF(1955),
-       RF = IF(5628),
-       pF = IF(432);
+   },
+   39208: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => rb,
+       i: () => Nb,
+       l: () => Tb,
+       o: () => zb,
+       q: () => xb,
+       u: () => sb,
+       v: () => Fb,
+       z: () => Xb
+     });
+     var Yb = Qb(717),
+       Vb = Qb(430),
+       Hb = Qb(2574),
+       Sb = Qb(39211);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L246-L305` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L438) · [Before (L246-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L246-L305)

```diff
-       var cF;
-       let {
-         ownedSchematics: IF,
-         onClose: KF,
-         onChosenEdit: sF,
-         onChosenNew: AF,
-         onChosenDownload: iF
-       } = FF;
-       const {
-         t: bF
-       } = (0, YF.F)(), [oF, GF] = (0, rF.useState)("choose"), [QF, zF] = (0, rF.useState)(null), [JF, SF] = (0, rF.useState)(null);
-       return (0, BF.jsxs)(BF.Fragment, {
-         children: [(0, BF.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: bF("worldBuilder:saveSchematic")
-         }), "choose" === oF && (0, BF.jsxs)(BF.Fragment, {
- ... (44 more removed lines; see GitHub link above)
+       return `bolder ${bb}px 'Jetbrains Mono'`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L309-L389` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L442) · [Before (L309-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L309-L389)

```diff
-       let {
-         type: cF,
-         prepopName: IF,
-         ownedSchematics: KF,
-         onSubmit: sF,
-         onBack: AF
-       } = FF;
-       const {
-         t: uF
-       } = (0, YF.F)(), [iF, bF] = (0, rF.useState)(""), [GF, QF] = (0, rF.useState)(""), [zF, JF] = (0, rF.useState)(null), [SF, VF] = (0, rF.useState)(!0), fF = FF => {
-         var sF;
-         FF = null !== (sF = FF) && void 0 !== sF ? sF : iF;
-         const AF = (0, pF.xb)(FF, "new" === cF || "existing" === cF && FF !== IF);
-         return AF ? (JF(uF(AF.translationKey, AF.params)), !1) : "new" === cF && KF.find((cF => cF.name === FF)) ? (JF(uF("worldBuilder:schematicAlreadyExists")), !1) : (JF(null), !0)
-       };
-       return (0, BF.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       return "object" === typeof bb && null !== bb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L397-L472` → after: `L446-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L446-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L446-L511) · [Before (L397-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L397-L472)

```diff
-       if ("devDownloadJson" !== FF) ! function(FF, cF) {
-         const IF = eF.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, AF.e)().websocketUrl);
-         let iF = !1;
-         const bF = async (FF, cF) => {
-           if (iF) return;
-           iF = !0;
-           const {
-             gameNameWithVariation: KF,
-             lobbyName: uF
-           } = (0, AF.e)(), bF = {
-             gameNameWithVariation: KF,
-             lobbyName: uF
-           };
-           return await (0, CF.postJsonWithMetricsCookiesAndJsonResponse)(`${IF}/schematic/${FF}`, sF.B[FF].toBuffer({
-             ...bF,
-             ...cF
- ... (60 more removed lines; see GitHub link above)
+       const Qb = "number" === typeof bb ? bb : "string" === typeof bb ? Number(bb.replace("px", "")) : NaN;
+       return Number.isFinite(Qb) && Qb > 0 ? Qb : Lb
+     }
+ 
+     function wb(bb) {
+       return Ab(bb) ? bb : void 0
+     }
+ 
+     function Xb(bb) {
+       const Lb = "number" === typeof bb ? Yb.w[bb] : bb;
+       return "string" === typeof Lb && Object.hasOwn(Yb.i, Lb) ? Yb.i[Lb] : void 0
+     }
+ 
+     function Gb(bb, Lb) {
+       return "string" === typeof bb ? bb : Ab(bb) ? "string" === typeof bb.translationKey ? Lb.translate(bb.translationKey, bb.params).map((bb => "string" === typeof bb ? bb : bb.icon)).join("") : "string" === typeof bb.entityName ? Lb.shownPlayerName(bb.entityName) : "" : void 0 … [truncated]
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L474-L480` → after: `L513-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L513-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L513-L599) · [Before (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L474-L480)

```diff
-         });
-         else if ("Plugin|WorldBuilder|LoadSchematic" === FF) ! function(FF) {
-           let {
-             ownedSchematics: cF,
-             onChosenFile: IF,
-             onChosenPreset: KF,
-             onClose: sF
+         }
+         Hb.push({
+           kind: "text",
+           text: Gb(bb, Qb),
+           size: Tb,
+           colour: kb
+         })
+       }
+       return Hb
+     }
+ 
+     function kb(bb) {
+       return void 0 !== bb && "rank" !== bb.kind
+     }
+ 
+     function ib(bb, Lb) {
+ ... (71 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L482-L496` → after: `L601-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L601-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L601-L844) · [Before (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L482-L496)

```diff
-           GF.NotificationProvider.showCustomPopup({
-             body: FF => (0, BF.jsx)(SF, {
-               ownedSchematics: cF,
-               onChosenFile: IF,
-               onChosenPreset: KF,
-               onClose: FF
-             }),
-             middleScreenPopupClassName: "SchematicPopup",
-             onClose: sF,
-             unlockPointerKey: "schematicLoaderPopup"
-           })
-         }({
-           ownedSchematics: cF,
-           onChosenFile: async FF => {
-             const cF = KF.zG.from(await FF.arrayBuffer()),
+           if (wb.icon === Yb.m) return void(0, Hb.f)(rb, Lb, Qb, Vb, Sb, ((bb, Lb, Qb, Yb, Vb, Hb) => {
+             Pb(rb, bb, Lb, Qb, Yb, Vb, Hb)
+           }));
+           rb.fillStyle = wb.mainRGB, rb.fillRect(Lb, Qb, Vb, Sb);
+           const Xb = mb.rankIcon(wb.icon);
+           if (!Xb) return;
+           const Gb = fb / Xb.height,
+             Tb = Lb + (Vb - Xb.width * Gb) / 2,
+             kb = Qb + (Sb - fb) / 2;
+           Pb(rb, new Path2D(Xb.path), Tb, kb, Gb, (null === (Ab = wb.nameTag) || void 0 === Ab ? void 0 : Ab.iconRGB) || "white", (null === (Fb = wb.nameTag) || void 0 === Fb ? void 0 : Fb.iconShadowRGB) || "black")
+         }(bb, Lb, Qb, Sb, Vb, Ab, Fb), Sb
+       }
+       if (0 === bb.text.length) return 0;
+       const kb = mb(bb.size);
+       Ab.font = kb;
+       const ib = null !== Xb && void 0 !== Xb ? Xb : Ab.measureText(bb.text).width;
+ ... (228 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L498-L542` → after: `L846-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L846-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/273.js#L846-L934) · [Before (L498-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/273.js#L498-L542)

```diff
-                 gameNameWithVariation: uF,
-                 lobbyName: iF
-               } = (0, AF.e)();
-             await (0, CF.postBinaryWithMetricsCookiesAndCustomResponse)(`${IF}/schematic/upload-schematic`, sF.B["upload-schematic"].toBuffer({
-               gameNameWithVariation: uF,
-               lobbyName: iF,
-               schematic: cF
-             }), {
-               retries: 1
-             }, CF.HttpPayloadType.json)
-           },
-           onChosenPreset: FF => {
-             bF("load-from-profile", {
-               schematicId: FF
-             })
-           },
- ... (29 more removed lines; see GitHub link above)
+                 canvas: Sb
+               } = Hb;
+             return Hb.drawImage(bb, 0, 0), Hb.globalCompositeOperation = "multiply", Hb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Hb.fillRect(0, 0, Sb.width, Sb.height), Hb.globalCompositeOperation = "destination-in", Hb.drawImage(bb, 0, 0), Sb
+           }(Yb, Qb)
+         } finally {
+           Yb.close()
+         }
+       })).then((bb => {
+         QL.get(Vb) === Sb && YL.delete(Vb), bb !== Sb.image && (Sb.image = bb, vb(!1))
+       }), (Lb => {
+         console.warn(`[bloxd-wasm-client] text icon ${bb} did not load`, Lb), QL.get(Vb) === Sb && (QL.delete(Vb), YL.delete(Vb), null !== Sb.image && vb(!1))
+       })), Sb.image
+     }(0, Xb.c)((() => {
+       YL.clear();
+       for (const [bb, {
+           image: Lb
+ ... (73 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [66, 274];
+ export const ids = [274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L6925` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L8) · [Before (L4-L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L6925)

```diff
-   41591: (FF, cF, IF) => {
-     var KF = {
-       "./combat_1.png": 41595,
-       "./dungeon_crumbling_crypt.png": 41600,
-       "./dungeon_frozen_hollow.png": 41607,
-       "./dungeon_wildwood_grove.png": 41610,
-       "./dungeons.png": 41616,
-       "./farming_1.png": 41624,
-       "./fishing_1.png": 41633,
-       "./hub.png": 41637,
-       "./island.png": 41642,
-       "./mining_1.png": 41648,
-       "./mining_1_bridge.png": 41650,
-       "./mining_1_gallery.png": 41656,
-       "./mining_1_hollow.png": 41661,
-       "./mining_1_village.png": 41665
- ... (6906 more removed lines; see GitHub link above)
+   39200: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
+       const Yb = document.createElement("canvas");
+       return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6929-L7178` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L12) · [Before (L6929-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L6929-L7178)

```diff
-       return cF.justBought ? FF.justBought : cF.soldOut ? FF.soldOut : FF.buy
-     }
- 
-     function lA(FF) {
-       let {
-         keys: cF,
-         deal: IF,
-         pending: KF,
-         boughtCount: sF,
-         onBuy: AF
-       } = FF;
-       const {
-         t: uF
-       } = (0, os.F)(), iF = function(FF) {
-         return FF.prices.every((FF => {
-           let {
- ... (234 more removed lines; see GitHub link above)
+       return bb.getContext("2d", Lb)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L7180-L7284` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L14-L19) · [Before (L7180-L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L7180-L7284)

```diff
- 
-     function jA(FF) {
-       let {
-         fish: cF
-       } = FF;
-       return (0, Gs.jsxs)("li", {
-         className: "SkyblockPassageFish",
-         children: [(0, Gs.jsx)("span", {
-           className: "SkyblockPassageFishIcon",
-           children: (0, Gs.jsx)(us.c, {
-             itemName: cF.itemName,
-             amount: 0
-           })
-         }), (0, Gs.jsxs)("span", {
-           className: "SkyblockPassageFishText",
-           children: [(0, Gs.jsx)("span", {
- ... (89 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       b: () => Vb,
+       d: () => Yb
+     })
+   },
+   39304: (bb, Lb, Qb) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L7286-L8237` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L21) · [Before (L7286-L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L7286-L8237)

```diff
-       return (0, Gs.jsx)("span", {
-         className: "SkyblockLampLightSparkle",
-         "aria-hidden": "true",
-         children: [0, 1, 2, 3, 4, 5].map((FF => (0, Gs.jsx)("i", {
-           style: {
-             "--sparkle-index": FF
-           }
-         }, FF)))
-       })
-     }
- 
-     function EA(FF) {
-       var cF;
-       let {
-         charm: IF,
-         view: KF,
- ... (936 more removed lines; see GitHub link above)
+       return Qb(39310)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8240-L8534` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L24-L25) · [Before (L8240-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8240-L8534)

```diff
-     function Mu(FF) {
-       var cF, IF;
-       let {
-         controller: KF,
-         regulars: sF,
-         hiddenWaters: AF
-       } = FF;
-       const uF = (0, rs.g)(rK, KF.getSnapshot()),
-         iF = function(FF) {
-           return (0, rs.g)(OK, FF.getSnapshot())
-         }(AF),
-         bF = (0, rs.g)(dK, sF.getSnapshot()),
-         {
-           t: oF
-         } = (0, os.F)(),
-         rF = fs();
- ... (279 more removed lines; see GitHub link above)
+     function Vb() {
+       return Qb(39319)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8571` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L29) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8571)

```diff
-       return "next" === FF.phase ? "\u2192" : au[FF.kind]
+       return ["pl", "ru", "tr", "uk", "vi"].includes(bb)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8573-L8639` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L31-L37) · [Before (L8573-L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8573-L8639)

```diff
-     const Pu = (0, MF.memo)((function(FF) {
-       let {
-         controller: cF,
-         display: IF
-       } = FF;
-       const KF = (0, rs.g)(jc, cF.getNotificationSnapshot()),
-         [sF, AF] = (0, MF.useState)(!1);
-       return (0, rs.e)("qteStateUpdated", (FF => {
-         AF(FF.isActive)
-       })), (0, Gs.jsxs)("div", {
-         className: "SkyblockQuestNotificationAnchor" + (sF ? " UnderQte" : ""),
-         role: "status",
-         "aria-live": "polite",
-         "aria-atomic": "true",
-         children: [KF && (0, Gs.jsxs)("div", {
-           className: `SkyblockQuestNotification ${KF.kind} ${KF.phase}`,
- ... (51 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Yb,
+       i: () => Vb
+     })
+   },
+   39571: (bb, Lb, Qb) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8641-L8642` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L39) · [Before (L8641-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8641-L8642)

```diff
-       const cF = parseInt(FF.replace("#", ""), 16);
-       return `${cF>>16&255}, ${cF>>8&255}, ${255&cF}`
+       return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8644-L8694` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L41-L69) · [Before (L8644-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8644-L8694)

```diff
-     const du = (0, MF.memo)((function(FF) {
-       let {
-         controller: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, os.F)(), KF = (0, rs.g)(VI, cF.getSnapshot());
-       if (!KF) return null;
-       const sF = "arrival" === KF.phase;
-       return (0, Gs.jsxs)("div", {
-         className: Is()("SkyblockPortalTransit", {
-           Departure: !sF,
-           Arrival: sF
-         }),
-         style: {
-           "--portal-rgb": Tu(KF.colour),
- ... (35 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       b: () => Vb,
+       c: () => fb,
+       e: () => Ab,
+       f: () => rb,
+       j: () => Sb,
+       m: () => mb,
+       n: () => Yb,
+       o: () => Hb
+     });
+     const Vb = "https://discord.gg/playbloxd";
+ 
+     function Hb(bb, Lb) {
+       return "download" === bb ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8696-L8713` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L71-L77) · [Before (L8696-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8696-L8713)

```diff
-         x: window.innerWidth - 48,
-         y: 48
-       }
-     }
- 
-     function yu(FF) {
-       return {
-         x: FF.left + FF.width / 2,
-         y: FF.top + FF.height / 2
-       }
-     }
- 
-     function lu() {
-       var FF;
-       const cF = null === (FF = document.querySelector(".HotBar")) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
-       return cF && cF.width > 0 ? yu(cF) : {
- ... (2 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: Lb ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: Lb ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === bb ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8750-L8780` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L83-L84) · [Before (L8750-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8750-L8780)

```diff
-         x: Math.cos(IF) * KF,
-         y: Math.sin(IF) * KF * .7
-       }
-     }
- 
-     function Uu(FF) {
-       let {
-         origin: cF,
-         target: IF,
-         count: KF
-       } = FF;
-       const sF = [];
-       for (let AF = 0; AF < KF; AF++) {
-         const FF = Ou(AF, KF);
-         sF.push((0, Gs.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
- ... (15 more removed lines; see GitHub link above)
+         ...Hb(bb, Lb),
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8964-L8965` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L90-L96) · [Before (L8964-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L8964-L8965)

```diff
-         "--letter-delay": `${Nu(FF)}ms`,
-         "--letter-land": `${Nu(FF)+300}ms`
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9577-L9728` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L101-L106) · [Before (L9577-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L9577-L9728)

```diff
-       const IF = [{
-         sound: "rpgKnifeSlice1",
-         beat: XI,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: XI,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: XI,
-         lead: 100,
- ... (136 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: bb.code
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9730-L9804` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L108-L110) · [Before (L9730-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L9730-L9804)

```diff
-         3: {
-           count: 64,
-           rise: 5,
-           colour: [206, 145, 206]
-         }
-       };
-     class Bi {
-       constructor(FF) {
-         this.deps = FF, this.tell = null
-       }
-       receiveTell(FF) {
-         let {
-           biteTellTier: cF
-         } = FF;
-         this.tell = {
-           tier: cF,
- ... (59 more removed lines; see GitHub link above)
+         discordLink: Lb,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9807-L9915` → after: `L113-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L113-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L113-L122) · [Before (L9807-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L9807-L9915)

```diff
-     var Ji = IF(1442),
-       Si = IF(2306),
-       Vi = IF(49),
-       ti = IF(41689),
-       Ri = IF(879);
-     const fi = Ri.g.MJ * Ri.g.playerEyeToHeightRatio;
-     class Mi {
-       constructor(FF) {
-         this.host = FF, this.lava = [], this.loop = null, this.nextUpdateAt = 0
-       }
-       OG(FF) {
-         this.lava = FF, this.nextUpdateAt = 0
-       }
-       mG() {
-         var FF;
-         const cF = this.host.now();
- ... (93 more removed lines; see GitHub link above)
+ 
+     function mb() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10454-L10455` → after: `L128-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L128-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L128-L136) · [Before (L10454-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L10454-L10455)

```diff
-         rotation: bF,
-         transform: `rotate(${bF}rad) translate(-${uF}%, -${iF}%)`
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Qb ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: bb.reason
+         },
+         discordLink: null === bb.name,
+         confirm: Lb ? "general:reconnect" : bb.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10459-L10504` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L140-L141) · [Before (L10459-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L10459-L10504)

```diff
-   39207: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF,
-       g: () => KF
-     });
-     const KF = "skyblockSkills",
-       sF = "skills_test_gym"
-   },
-   41595: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/combat_1.72ac23641446e4f80923.png"
-   },
-   41600: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
-   },
-   41607: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
- ... (30 more removed lines; see GitHub link above)
+   39310: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10506-L10507` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/274.js#L143-L144) · [Before (L10506-L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/274.js#L10506-L10507)

```diff
-   41665: (FF, cF, IF) => {
-     FF.exports = IF.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
+   39319: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L26` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L112) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L26)

```diff
-   39213: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => MF
-     });
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1786),
-       uF = IF(1292),
-       iF = IF(144),
-       bF = IF(1393),
-       oF = IF(1714),
-       rF = IF(1775),
-       GF = IF(5370),
-       kF = IF(1625),
-       QF = IF(5296),
-       YF = IF(4008),
- ... (7 more removed lines; see GitHub link above)
+   43536: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb,
+       d: () => Vb
+     });
+     const Yb = "The world isn't loaded, so no blocks can be seen.",
+       Vb = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42789: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return !(!bb.lobbyLeaderboardInfo && !bb.lobbyManage)
+     }
+     Qb.d(Lb, {
+       d: () => Yb
+     })
+   },
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L95` → after: `L114-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L114-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/275.js#L114-L143) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/275.js#L28-L95)

```diff
-         type: "preview",
-         preview: FF.preview
-       }
-     }
- 
-     function SF(FF) {
-       let {
-         game: cF,
-         disabled: IF,
-         showPlaceholder: KF
-       } = FF;
-       return null !== cF ? (0, zF.jsx)(QF.f, {
-         source: JF(cF),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: IF,
- ... (52 more removed lines; see GitHub link above)
+         ownerDbId: Qb,
+         cachedPasskey: Yb
+       }
+     }(0, mb.l)(Sb.d, (bb => {
+       const Lb = (0, fb.g)(Sb.d, bb);
+       if (!(0, fb.e)(Lb) || Lb.VL) return;
+       if (Gb++, !Lb.Rb || null === Lb.QL) return void(Xb = null);
+       const Qb = Fb(Lb.QL);
+       Xb = {
+         key: Qb,
+         type: Lb.LL
+       }, null !== Lb.YL && wb.set(Qb, {
+         sr: [...Lb.YL],
+         lastOpened: Date.now()
+       })
+     })), (0, mb.f)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L97-L160` → after: `L145-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L145-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/275.js#L145-L215) · [Before (L97-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/275.js#L97-L160)

```diff
-         })]
-       })
-     }
-     const tF = {
-       parkourPlace: FF => (0, zF.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, zF.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, zF.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, zF.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [FF(0), FF(2)]
-             }), FF(1)]
-           }), FF(4)]
-         }), (0, zF.jsxs)("div", {
- ... (48 more removed lines; see GitHub link above)
+         },
+         ironChestOpenRequested: {
+           watch: bb => (0, Yb.j)("OpenIronChest", (Lb => {
+             let {
+               pos: Qb
+             } = Lb;
+             bb(function(bb) {
+               return {
+                 pos: bb,
+                 ...ib(bb)
+               }
+             }(Qb))
+           }))
+         }
+       },
+       lb = {
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L165-L176` → after: `L615-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L615-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/275.js#L615-L720) · [Before (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/275.js#L165-L176)

```diff
-         t: cF
-       } = (0, bF.F)(), IF = (0, AF.E)(), KF = (0, fF.k)(), kF = (0, GF.c)({
-         refresh: !0
-       }), QF = IF.customGamePlace;
-       if (!(0, uF.l)(QF)) return (0, zF.jsx)(rF.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const YF = iF.d[QF],
-         BF = uF.d[QF],
-         JF = null !== (FF = null === kF || void 0 === kF ? void 0 : kF[QF]) && void 0 !== FF ? FF : null,
-         SF = pF[QF],
-         tF = BF.map(((FF, IF) => {
+         rootName: Hb
+       } = Qb.getMetaInfo(bb);
+       Hb !== bb && (Yb.rootName = Hb);
+       const Sb = Qb.getItemStat(bb, "armourReduction");
+       return void 0 !== Sb && null !== Sb && (Yb.armourReduction = Sb), Yb
+     }(0, Ab.q)((bb => {
+       kb = bb
+     }));
+     const Nb = (0, Sb.i)("DisplayName", "Description");
+ 
+     function sb() {
+       return Boolean(Hb.b.get("useInventory") && Hb.b.get("useFullInventory"))
+     }
+     let xb = null;
+     const zb = {
+         inventory: function() {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L178-L215` → after: `L722-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L722-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/275.js#L722-L888) · [Before (L178-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/275.js#L178-L215)

```diff
-           return {
-             id: FF.id,
-             category: FF.category,
-             title: cF(FF.displayTranslationKey),
-             tintColour: FF.tintColour,
-             layout: SF[IF],
-             gameCount: FF.maxGames,
-             games: null !== (KF = null === JF || void 0 === JF ? void 0 : JF[FF.id]) && void 0 !== KF ? KF : null
-           }
-         }));
-       return (0, zF.jsxs)("div", {
-         className: sF()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === QF
-         }),
-         children: [(0, zF.jsx)("div", {
-           className: "BackgroundImage",
- ... (22 more removed lines; see GitHub link above)
+           let {
+             pos: Qb,
+             sr: Yb
+           } = bb;
+           null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.ChangeIronChestPasskey, (0, Xb.k)({
+             QL: Qb,
+             sr: Yb
+           }))
+         },
+         openIronChest(bb) {
+           var Lb;
+           let {
+             pos: Qb,
+             sr: Yb
+           } = bb;
+           null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.OpenIronChest, (0, Xb.G)({
+ ... (151 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   44353: (FF, cF, IF) => {
+   57226: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       d: () => bF,
+       b: () => kb,
+       c: () => rb,
+       e: () => Sb,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L12` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L13) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L12)

```diff
-     var KF = IF(39241),
-       sF = IF(1393),
-       AF = IF(39262),
-       uF = IF(1490);
+     var Yb = Qb(40741),
+       Vb = Qb(42390),
+       Hb = Qb(42385);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L14-L15` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L15-L33) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L14-L15)

```diff
-     function iF(FF) {
-       return `AchievementDifficulty-${FF}`
+     function Sb(bb, Lb, Qb, Yb) {
+       const Vb = Hb.r;
+       Lb.fill(0), bb.gravity.toArray(Lb, Vb.gravity), bb.colorDead.toArray(Lb, Vb.colorDead), Qb[Vb.ramp] = bb.useRampGradients ? 1 : 0;
+       const Sb = bb.getColorGradients(),
+         rb = wb(bb, Sb, "colour", Yb);
+       Qb[Vb.colorCount] = rb;
+       for (let Hb = 0; Hb < rb; Hb++) {
+         var fb;
+         const bb = Sb[Xb(Sb, Hb)];
+         Lb[Vb.colorPositions + Hb] = bb.gradient, bb.color1.toArray(Lb, Vb.color1 + 4 * Hb), (null !== (fb = bb.color2) && void 0 !== fb ? fb : bb.color1).toArray(Lb, Vb.color2 + 4 * Hb)
+       }
+       const mb = bb.getVelocityGradients(),
+         Ab = wb(bb, mb, "Xk", Yb);
+       Qb[Vb.velocityCount] = Ab;
+       for (let Hb = 0; Hb < Ab; Hb++) ab(Lb, Vb.Xk + 4 * Hb, mb[Xb(mb, Hb)]);
+       const Fb = bb.useRampGradients ? bb.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L18-L38` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L36-L40) · [Before (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L18-L38)

```diff
-     function bF(FF) {
-       let {
-         difficulty: cF,
-         labelShown: IF = !0
-       } = FF;
-       const {
-         t: bF
-       } = (0, sF.F)(), oF = KF.e.indexOf(cF) + 1;
-       return (0, uF.jsxs)("span", {
-         className: `AchievementDifficultyPips ${iF(cF)}`,
-         children: [(0, uF.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: KF.e.map(((FF, cF) => (0, uF.jsx)("span", {
-             className: cF < oF ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, FF)))
- ... (5 more removed lines; see GitHub link above)
+     function rb() {
+       return {
+         key: [],
+         texels: new Uint8Array(4 * Hb.m)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L40-L56` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L42) · [Before (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L40-L56)

```diff
-   },
-   39237: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => JF
-     });
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(39247),
-       iF = IF(39251),
-       bF = IF(39241);
-     const oF = new Map([
-       [bF.ab, () => IF.e(341).then((() => IF(53856))).then((FF => FF.default))]
-     ]);
-     var rF = IF(1625),
-       GF = IF(1490);
- ... (1 more removed lines; see GitHub link above)
+     const fb = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L58-L77` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L44-L49) · [Before (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L58-L77)

```diff
-     function QF(FF) {
-       var cF;
-       const [IF, sF] = (0, KF.useState)(null);
-       return (0, KF.useEffect)((() => {
-         if (null === FF || kF.has(FF) || ! function(FF) {
-             return oF.has(FF)
-           }(FF)) return;
-         let cF = !0;
-         return async function(FF) {
-           const cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF).get(FF);
-           return cF ? cF().catch((cF => (console.error(`Failed to load achievement art for ${FF}`, cF), null))) : null
-         }(FF).then((IF => {
-           null !== IF && (kF.set(FF, IF), cF && sF({
-             scope: FF,
-             art: IF
-           }))
- ... (4 more removed lines; see GitHub link above)
+     function mb(bb, Lb) {
+       return Ab(bb, fb), !ib(fb, Lb.key) && (Lb.key.length = 0, Lb.key.push(...fb), Lb.key.length > 0 && function(bb, Lb) {
+         for (let Qb = 0; Qb < Hb.m; Qb++) Vb.j.GetCurrentGradient(Qb / Hb.m, bb, ((bb, Lb, Qb) => {
+           Yb.Color3.LerpToRef(bb.color, Lb.color, Qb, Fb)
+         })), Lb[4 * Qb] = 255 * Fb.r, Lb[4 * Qb + 1] = 255 * Fb.g, Lb[4 * Qb + 2] = 255 * Fb.b, Lb[4 * Qb + 3] = 255
+       }(bb.getRampGradients(), Lb.texels), !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L82-L138` → after: `L52-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L52-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L52-L85) · [Before (L82-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L82-L138)

```diff
-     function BF(FF) {
-       let {
-         src: cF,
-         silhouette: IF
-       } = FF;
-       const [sF] = (0, KF.useState)((() => zF++)), [AF, uF] = (0, KF.useState)(!1);
-       if (AF) return null;
-       const iF = `AchievementArtOutline${sF}${IF?"Silhouette":""}`;
-       return (0, GF.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, GF.jsxs)("filter", {
-           id: iF,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, GF.jsx)("feComponentTransfer", {
-             in: IF ? "SourceAlpha" : "SourceGraphic",
- ... (41 more removed lines; see GitHub link above)
+     function Ab(bb, Lb) {
+       Lb.length = 0;
+       const Qb = bb.useRampGradients ? bb.getRampGradients() : null;
+       if (null !== Qb && void 0 !== Qb && Qb.length) {
+         Lb.push(Qb.length);
+         for (const bb of Qb) Lb.push(bb.gradient, bb.color.r, bb.color.g, bb.color.b)
+       }
+     }
+     const Fb = new Yb.Color3;
+ 
+     function wb(bb, Lb, Qb, Yb) {
+       return Lb ? Lb.length > Hb.c ? (Yb(`particleStops:${Qb}`, `GPU particles use the first 2 and last ${Hb.c-2} of more than ${Hb.c} ${Qb} gradient stops (${bb.name})`), Hb.c) : Lb.length : 0
+     }
+ 
+     function Xb(bb, Lb) {
+       return Lb < 2 || bb.length <= Hb.c ? Lb : bb.length - Hb.c + Lb
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L178` → after: `L88-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L88-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L88-L112) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L178)

```diff
-   44372: (FF, cF, IF) => {
+   45262: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       const Yb = Lb * Lb * 4,
+         Vb = bb[0].layers,
+         Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
+         Sb = new Uint8Array(Hb * Yb);
+       bb.forEach(((Lb, Qb) => {
+         const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
+         Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
+       }));
+       const rb = Math.max(1, Math.min(Hb, Qb || Hb));
+       if (rb === Hb) return [{
+         pixels: Sb,
+         layers: Hb
+       }];
+       const fb = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L180` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L114-L115) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L180)

```diff
-       b: () => iF
+       b: () => Yb,
+       e: () => Hb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L182-L185` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L117) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L182-L185)

```diff
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1393),
-       uF = IF(1490);
+     const Vb = new WeakMap;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L187-L221` → after: `L119-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L119-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L119-L142) · [Before (L187-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L187-L221)

```diff
-     function iF(FF) {
-       let {
-         value: cF,
-         target: IF,
-         compact: KF = !1
-       } = FF;
-       const {
-         t: iF,
-         selectedLanguage: bF
-       } = (0, AF.F)(), oF = iF("achievements:progress", {
-         value: cF.toLocaleString(bF.code),
-         target: IF.toLocaleString(bF.code)
-       });
-       return (0, uF.jsxs)("div", {
-         className: sF()("AchievementProgress", {
-           Compact: KF
- ... (19 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb) {
+       var Yb, Hb;
+       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
+       Vb.set(bb, Sb);
+       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
+       Sb.set(Lb[0], rb);
+       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
+       if (fb) return fb.built;
+       const mb = {
+         urls: [...Lb],
+         built: Qb()
+       };
+       return rb.push(mb), mb.built.catch((() => {
+         rb.splice(rb.indexOf(mb), 1)
+       })), mb.built
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L224` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L148) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L224)

```diff
-   44323: (FF, cF, IF) => {
+   57273: (bb, Lb, Qb) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L226-L228` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L150-L152) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L226-L228)

```diff
-       e: () => GF,
-       g: () => oF,
-       h: () => QF
+       createLiteRendererAsync: () => UA,
+       liteBabylonBackend: () => tb,
+       setPipelineFailureHook: () => rL
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L230-L231` → after: `L154-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L154-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L154-L194) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L230-L231)

```diff
-     var KF = IF(83),
-       sF = IF(44299);
+     var Yb = Qb(40741),
+       Vb = Qb(41076),
+       Hb = Qb(41502),
+       Sb = Qb(40806),
+       rb = Qb(41512);
+     class fb extends rb.d {
+       constructor() {
+         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
+         super(...Lb), this.color = new Yb.Color3(1, 1, 1), this.alpha = 1, this.material = {
+           name: "colorShader",
+           uniqueId: Lb[0].N_().getUniqueId(),
+           shaderPath: "color",
+           fillMode: 4,
+           sideOrientation: null,
+           alphaMode: 2,
+           forceDepthWrite: !1,
+ ... (25 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L233-L246` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L196-L198) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L233-L246)

```diff
-     function AF(FF) {
-       let {
-         achRarities: cF
-       } = FF;
-       return new Map(Object.entries(cF).map((FF => {
-         let [cF, {
-           achPercent: IF,
-           achTier: KF
-         }] = FF;
-         return [cF, {
-           percent: IF,
-           tier: KF
-         }]
-       })))
+     function ib(bb, Lb, Qb, Yb) {
+       let Vb = 0;
+       return bb.isVerticesDataPresent("color") && (Vb |= Fb), "none" !== Lb && (Vb |= wb), "thin" === Lb && (Vb |= Xb, bb.isVerticesDataPresent("instanceColor") && (Vb |= Gb)), Yb.fogEnabled && bb.applyFog && 0 !== Yb.fogMode && (Vb |= Tb), Qb >= 1 && (Vb |= kb), Vb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L252-L256` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L201-L202) · [Before (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L252-L256)

```diff
-     function oF() {
-       const [FF, cF] = (0, KF.useState)((() => sF.achievementClientState.getSnapshot()));
-       return (0, KF.useEffect)((() => (cF(sF.achievementClientState.getSnapshot()), sF.achievementClientState.subscribe((() => {
-         cF(sF.achievementClientState.getSnapshot())
-       })))), []), FF
+     function ab(bb, Lb) {
+       bb.updateColor4("color", Lb.color, Lb.alpha)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L258-L261` → after: `L204-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L204-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L204-L220) · [Before (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L258-L261)

```diff
-     const rF = new class {
-       constructor(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = FF, this.now = cF, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+     var lb = Qb(41437),
+       Nb = Qb(40872);
+     var sb = Qb(40822),
+       xb = Qb(40765),
+       zb = Qb(41420),
+       Pb = Qb(41432),
+       gb = Qb(40792),
+       Jb = Qb(40800),
+       eb = Qb(40811);
+     const Kb = xb.d.GLSL;
+     class pb {
+       constructor(bb, Lb) {
+         this.name = bb, this.hT = Lb, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.x_ = {
+           addOnce: bb => {
+             this.disposers.push(bb)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L263-L264` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L222-L223) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L263-L264)

```diff
-       get() {
-         return this.rarities
+       get isFrozen() {
+         return this.checkReadyOnlyOnce
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L266-L269` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L225-L226) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L266-L269)

```diff
-       subscribe(FF) {
-         return this.listeners.add(FF), () => {
-           this.listeners.delete(FF)
-         }
+       N_() {
+         return this.hT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L271-L279` → after: `L228-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L228-L245) · [Before (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L271-L279)

```diff
-       load() {
-         const FF = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && FF - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = FF, this.fetchRarities().then((FF => {
-           this.mocked || this.set(AF(FF))
-         }), (FF => {
-           console.error("Failed to load achievement rarities", FF)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       getClassName() {
+         return "LiteMaterial"
+       }
+       freeze() {
+         this.checkReadyOnlyOnce = !0
+       }
+       unfreeze() {
+         this.checkReadyOnlyOnce = !1
+       }
+       markDirty() {}
+       get fillMode() {
+         return this.model.fillMode
+       }
+       needAlphaBlendingForMesh(bb) {
+         return (0, gb.X)(this.model, bb.visibility, bb.hasVertexAlpha)
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L281-L282` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L247-L249) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L281-L282)

```diff
-       setMock(FF) {
-         this.mocked = !0, this.set(AF(FF))
+       dispose() {
+         (0, Nb.n)(this);
+         for (const bb of this.disposers.splice(0)) bb()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L284-L286` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L251-L252) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L284-L286)

```diff
-       set(FF) {
-         this.rarities = FF;
-         for (const cF of this.listeners) cF()
+       get model() {
+         return (0, gb.cb)(this)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L288` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L254-L255) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L288)

```diff
-     }((async () => uF.d.makeSocialApiRequest("/social/get-achievement-rarity", await iF.userContextManager.getCurrentUserContext())));
+     }
+     const Mb = new WeakSet;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L290-L294` → after: `L257-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L257-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L257-L356) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L290-L294)

```diff
-     function GF() {
-       const [FF, cF] = (0, KF.useState)((() => rF.get()));
-       return (0, KF.useEffect)((() => (rF.load(), cF(rF.get()), rF.subscribe((() => {
-         cF(rF.get())
-       })))), []), FF
+     function ob(bb) {
+       return Mb.has(bb)
+     }
+ 
+     function jb(bb) {
+       Mb.add(bb)
+     }
+     const Ib = {
+       create: (bb, Lb) => ((0, sb.n)(bb, new pb(bb.name, Lb)), Jb.b.defines()),
+       write: () => {},
+       addFeature: (bb, Lb) => {
+         const Qb = bb.mirror;
+         Lb.feature === Pb.g && Lb.state.dirLightCount > 0 && (bb.disableLighting = !0, (0, gb.bb)(bb)), "BLOXD_LIGHTING" in Lb.defines && (0, Nb.j)(Qb), Lb.feature === zb.f && ((0, lb.g)(Lb.state, Kb), function(bb, Lb) {
+           const Qb = bb.N_().MG();
+           setTimeout((() => {
+             Qb.atlasArrays(Lb.sources).then((Qb => {
+ ... (84 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L299-L306` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L360) · [Before (L299-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L299-L306)

```diff
-       const FF = (0, KF.useContext)(kF),
-         {
-           gameState: cF
-         } = (0, bF.n)(["gameState"]),
-         {
-           hasRecord: IF
-         } = oF();
-       return null !== FF && void 0 !== FF ? FF : "inGame" === cF && IF
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L308-L330` → after: `L362-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L362-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L362-L413) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L308-L330)

```diff
-   },
-   39262: (FF, cF, IF) => {
-     IF.d(cF, {
-       B: () => QF,
-       D: () => iF,
-       F: () => rF,
-       G: () => GF,
-       H: () => oF,
-       J: () => pF,
-       c: () => SF,
-       d: () => VF,
-       g: () => zF,
-       j: () => kF,
-       l: () => RF,
-       o: () => BF,
-       s: () => JF,
- ... (7 more removed lines; see GitHub link above)
+     const tb = {
+       eSb: hb,
+       nAb: (bb, Lb) => {
+         const Qb = new Bb(bb.engine, Yb.c.FromArray(Lb.clearColor), Yb.Color3.FromArray(Lb.ambientColor));
+         (0, Sb.b)(Ib, Qb), bb.hT = Qb,
+           function(bb, Lb) {
+             const Qb = Object.assign((0, Eb.g)(bb, "camera"), {
+               layerMask: 268435455
+             });
+             bb.model.nodes.setWorldSource(Qb.row, bb.model.view.worldMatrix), bb.camera = Lb.activeCamera = Qb
+           }(bb, Qb), (0, Vb.j)(bb, ((bb, Lb, Qb) => (0, Hb.i)(bb, Lb, Qb, rb.d)))
+       },
+       WAb: () => {},
+       setBabylonFog: () => {},
+       RAb: hb,
+       YFb: () => {},
+ ... (36 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L332-L333` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L415-L416) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L332-L333)

```diff
-     function uF(FF, cF) {
-       return FF(`achievements:set_${cF}`)
+     function Db(bb) {
+       return Math.max(4, 4 * Math.ceil(bb / 4))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L337-L342` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L420-L424) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L337-L342)

```diff
-       const iF = KF.filter((FF => {
-         var cF;
-         return (null === (cF = (0, sF.l)(FF)) || void 0 === cF ? void 0 : cF.scope) === IF
-       })).length;
-       if (IF === AF.ab) return 1 === iF ? FF("achievements:toastBackfillAccountOne") : FF("achievements:toastBackfillAccountMany", {
-         count: iF.toLocaleString(cF)
+       const Vb = bb.createBuffer({
+         label: Yb,
+         size: Db(Lb.byteLength),
+         usage: Qb,
+         mappedAtCreation: !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L344-L359` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L426) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L344-L359)

```diff
-       const bF = uF(FF, IF);
-       return 1 === iF ? FF("achievements:toastBackfillOne", {
-         game: bF
-       }) : FF("achievements:toastBackfillMany", {
-         count: iF.toLocaleString(cF),
-         game: bF
-       })
-     }
- 
-     function bF(FF, cF, IF) {
-       const KF = IF.amount.toLocaleString(cF);
-       return 1 === IF.amount ? FF(`achievements:reward_${IF.currency}_one`, {
-         count: KF
-       }) : FF(`achievements:reward_${IF.currency}_many`, {
-         count: KF
-       })
+       return new Uint8Array(Vb.getMappedRange(), 0, Lb.byteLength).set(new Uint8Array(Lb.buffer, Lb.byteOffset, Lb.byteLength)), Vb.unmap(), Vb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L362-L366` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L429-L430) · [Before (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L362-L366)

```diff
-     function oF(FF, cF, IF) {
-       let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return IF <= 0 || null === (0, KF.f)(sF) ? null : FF("achievements:seasonPassXp", {
-         xp: IF.toLocaleString(cF)
-       })
+     function Zb(bb, Lb) {
+       return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L369-L372` → after: `L433-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L433-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L433-L488) · [Before (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L369-L372)

```diff
-     function rF(FF, cF, IF, KF) {
-       const sF = oF(FF, cF, IF),
-         AF = null === sF ? [] : [sF];
-       for (const uF of KF) AF.push(bF(FF, cF, uF));
+     function nb(bb, Lb, Qb, Yb, Vb, Hb) {
+       const Sb = bb.createTexture({
+           label: Hb,
+           size: {
+             width: Qb,
+             height: Yb,
+             depthOrArrayLayers: Vb
+           },
+           format: "rgba8unorm",
+           mipLevelCount: Zb(Qb, Yb),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+         }),
+         rb = (Lb, Qb, Yb, Hb) => {
+           bb.queue.writeTexture({
+             texture: Sb,
+             mipLevel: Qb
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L376-L386` → after: `L496-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L496-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L496-L523) · [Before (L376-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L376-L386)

```diff
-     function GF(FF, cF, IF, KF, sF) {
-       const AF = rF(FF, cF, IF, KF);
-       if (0 === AF.length) return null;
-       const iF = 1 === AF.length ? AF[0] : FF("achievements:claimAnd", {
-         first: AF.slice(0, -1).join(", "),
-         last: AF.at(-1)
-       });
-       return null === sF ? iF : FF("achievements:toastClaimIn", {
-         what: iF,
-         game: uF(FF, sF)
-       })
+     function Rb(bb) {
+       if (bb.startsWith("data:")) {
+         const Lb = bb.search(/[;,]/);
+         return `data:${Lb>5?bb.slice(5,Lb):""} URL of ${bb.length} characters`
+       }
+       return bb.length > 80 ? `${bb.slice(0,80)}...` : bb
+     }
+     async function db(bb) {
+       const Lb = await fetch(bb);
+       if (!Lb.ok) throw new Error(`${Rb(bb)}: ${Lb.status} ${Lb.statusText}`);
+       return createImageBitmap(await Lb.blob(), vb)
+     }
+     async function bL(bb) {
+       const Lb = await db(bb),
+         Qb = new OffscreenCanvas(Lb.width, Lb.height),
+         Yb = Qb.getContext("2d", {
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L390` → after: `L527-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L527-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L527-L558) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L390)

```diff
-       return FF(`achievements:difficulty_${cF}`)
+       return (0, yb.e)(bb, Lb.urls, (async () => {
+         const Qb = await Promise.all(Lb.urls.map((async (bb, Qb) => {
+             var Yb, Vb, Hb, Sb, rb;
+             return null !== (Sb = null !== (Vb = null === (Hb = Lb.pixels) || void 0 === Hb ? void 0 : Hb[Qb]) && void 0 !== Vb ? Vb : null, rb = Lb.layerWidth, Yb = null !== Sb && void 0 !== Sb && Sb.byteLength && rb && Sb.byteLength % (rb * rb * 4) === 0 ? {
+               pixels: Sb,
+               layerWidth: rb,
+               layers: Sb.byteLength / (rb * rb * 4)
+             } : null) && void 0 !== Yb ? Yb : await async function(bb) {
+               const {
+                 pixels: Lb,
+                 width: Qb
+               } = await bL(bb);
+               return {
+                 pixels: Lb,
+                 layerWidth: Qb,
+                 layers: Lb.byteLength / (Qb * Qb * 4)
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L393-L394` → after: `L591-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L591-L594) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L393-L394)

```diff
-     function QF(FF, cF) {
-       return cF.hidden ? FF("achievements:secretTitle") : cF.definition.title
+     function VL(bb) {
+       for (const Lb of (0, Wb.n)(bb))
+         if (!YL.has((0, Wb.j)(Lb))) return !1;
+       return !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L397-L400` → after: `L597-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L597-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L597-L605) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L397-L400)

```diff
-     function YF(FF, cF) {
-       return FF("achievements:tier", {
-         tier: `${cF.index}/${cF.count}`
-       })
+     function HL(bb) {
+       const Lb = YL.get(bb);
+       if (!Lb) return null;
+       const [Qb, Yb, Vb] = Lb;
+       return {
+         srcFactor: QL.get(Qb),
+         dstFactor: QL.get(Yb),
+         operation: Vb
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L403-L406` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L609-L610) · [Before (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L403-L406)

```diff
-     function zF(FF, cF) {
-       return cF.hidden ? cF.definition.hint ? FF("achievements:secretHint", {
-         hint: cF.definition.hint
-       }) : "" : cF.definition.description
+     function rL(bb) {
+       SL = bb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L409-L410` → after: `L614-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L614-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L614-L752) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L409-L410)

```diff
-     function BF(FF, cF) {
-       return null !== cF.unlockedAt || cF.hidden || null === cF.progressLimit ? null : FF(`achievements:progressLimit_${cF.progressLimit}`)
+     function mL(bb) {
+       return fL.has(bb)
+     }
+ 
+     function AL(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var Hb;
+       mL(bb) || (null === (Hb = SL) || void 0 === Hb || Hb(Lb, Qb, Yb, Vb))
+     }
+     class FL {
+       constructor(bb) {
+         this.resources = bb, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+ ... (123 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L414-L424` → after: `L763-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L763-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L763-L788) · [Before (L414-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L414-L424)

```diff
-       const KF = FF(`achievements:rarity_${IF.tier}`);
-       if (IF.percent > 0 && IF.percent < .1) return FF("achievements:rarityUnderTenth", {
-         tier: KF
-       });
-       const sF = IF.percent < 1 ? 1 : 0;
-       return FF("achievements:rarityLine", {
-         tier: KF,
-         percent: (Math.floor(IF.percent * 10 ** sF) / 10 ** sF).toLocaleString(cF, {
-           maximumFractionDigits: sF
-         })
-       })
+       var Yb;
+       let Vb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : iL;
+       const Sb = null !== (Yb = Lb._colorFormat) && void 0 !== Yb ? Yb : "bgra8unorm",
+         rb = Vb ? 15 : 0;
+       return Qb ? {
+         ...bb,
+         targets: [{
+           format: Sb,
+           blend: {
+             color: Qb,
+             alpha: Hb
+           },
+           writeMask: rb
+         }]
+       } : {
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L428-L431` → after: `L792-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L792-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L792-L823) · [Before (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L428-L431)

```diff
-       return new Date(1e3 * cF).toLocaleDateString(FF, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
+       bb._renderables.push(Lb)
+     }
+ 
+     function NL(bb) {
+       return bb._device
+     }
+ 
+     function sL(bb) {
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = bb._frameGraph) || void 0 === Qb ? void 0 : Qb._tasks) && void 0 !== Lb ? Lb : []
+     }
+ 
+     function xL(bb) {
+       return bb._currentEncoder
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L436-L440` → after: `L832-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L832-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L832-L876) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L436-L440)

```diff
-       return new Date(cF).toLocaleDateString(FF, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       let Qb = eL.get(bb);
+       if (!Qb) {
+         Qb = {
+           module: bb.createShaderModule({
+             label: "placeholder",
+             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
+           }),
+           pipelines: new Map
+         }, eL.set(bb, Qb)
+       }
+       const Yb = `${Lb._colorFormat}|${Lb._depthStencilFormat}|${Lb._sampleCount}`;
+       let Vb = Qb.pipelines.get(Yb);
+       if (!Vb) {
+         var Hb;
+         const {
+           module: Sb
+ ... (29 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L444-L446` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L880-L882) · [Before (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L444-L446)

```diff
-       return FF(`achievements:timeLeft_${IF.unit}`, {
-         count: IF.count.toLocaleString(cF)
-       })
+       const Yb = Lb.eye,
+         Vb = Lb.viewMatrix;
+       bb[0] = Yb[0] + Vb[2] * Qb, bb[1] = Yb[1] + Vb[6] * Qb, bb[2] = Yb[2] + Vb[10] * Qb
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L450-L452` → after: `L902-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L902-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L902-L917) · [Before (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L450-L452)

```diff
-       return FF("achievements:endsIn", {
-         time: tF(FF, cF, IF)
-       })
+       const {
+         up: Yb,
+         mieDirectionalG: Vb
+       } = bb, Hb = 1 - cL(1 - Math.exp(Lb[1] / 45e4), 0, 1), Sb = bb.rayleigh - (1 - Hb), rb = Math.hypot(Lb[0], Lb[1], Lb[2]), fb = rb > 0 ? 1 / rb : 0, mb = Qb.sunDir;
+       for (let Xb = 0; Xb < 3; Xb++) mb[Xb] = Lb[Xb] * fb;
+       const Ab = mb[0] * Yb[0] + mb[1] * Yb[1] + mb[2] * Yb[2],
+         Fb = 1e3 * Math.max(0, 1 - Math.exp(-(BL - Math.acos(cL(Ab, -1, 1))) / 1.5));
+       Qb.sunE = Fb;
+       const wb = .2 * bb.turbidity * 1e-17 * bb.mieCoefficient;
+       for (let Xb = 0; Xb < 3; Xb++) {
+         const bb = hL[Xb] * Sb,
+           Lb = tL[Xb] * wb,
+           Yb = Fb / (bb + Lb);
+         Qb.inScatterR[Xb] = bb * Yb, Qb.inScatterM[Xb] = Lb * Yb, Qb.extinctionBeta[Xb] = 8400 * bb + 1250 * Lb
+       }
+       return Qb.sunsetMix = cL(Math.pow(1 - Ab, 5), 0, 1), Qb.sunDiscE = 19e3 * Fb, Qb.mieScale = (1 - Vb * Vb) / (4 * OL), Qb.mieBase = 1 + Vb * Vb, Qb.mieSlope = 2 * Vb, Qb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L456-L460` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L940) · [Before (L456-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L456-L460)

```diff
-       return FF("achievements:levelProgress", {
-         value: IF.xpIntoLevel.toLocaleString(cF),
-         target: IF.xpForNextLevel.toLocaleString(cF),
-         next: (IF.level + 1).toLocaleString(cF)
-       })
+       return Math.min(Math.max(bb, Lb), Qb)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L462-L467` → after: `L942-L10370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L942-L10370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/276.js#L942-L10370) · [Before (L462-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/276.js#L462-L467)

```diff
-   },
-   39227: (FF, cF, IF) => {
-     const KF = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, IF(1393).d)(KF)
-   },
-   44392: () => {}
+     const yL = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
+       WL = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH:  … [truncated]
+       DL = WL.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);
+ 
+     function UL(bb, Lb) {
+       return Lb ? `${Lb}${bb[0].toUpperCase()}${bb.slice(1)}` : bb
+     }
+ 
+     function ZL(bb) {
+       return WL.replace(new RegExp(`\\b(${DL.join("|")})\\b`, "g"), (Lb => UL(Lb, bb)))
+     }
+ 
+     function nL(bb, Lb, Qb) {
+       return {
+         position: Lb,
+         exposure: `${bb}.exposure`,
+ ... (9413 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L11) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L8)

```diff
-   39253: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => rF,
-       c: () => kF,
-       e: () => GF
+   39580: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       capturePreviewPicture: () => ib,
+       holdPreviewsLow: () => Xb,
+       openLiveFigure: () => kb,
+       pageRenderBackend: () => wb,
+       rasterNametag: () => Ab.rasterNametag,
+       yoursOnly: () => Fb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L10` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L13-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L10)

```diff
-     var KF = IF(39241);
+     var Yb = Qb(36893),
+       Vb = Qb(36881),
+       Hb = Qb(4768),
+       Sb = Qb(5536),
+       rb = Qb(39157),
+       fb = Qb(39177),
+       mb = Qb(39181),
+       Ab = Qb(39186);
+     const Fb = !0;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L12-L13` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L23-L24) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L12-L13)

```diff
-     function sF(FF) {
-       return Number.isInteger(FF) && FF > 0 && FF <= KF.q
+     function wb() {
+       return "js"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L16-L23` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L27-L28) · [Before (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L16-L23)

```diff
-     function AF(FF, cF, IF, AF) {
-       const bF = (0, KF.mb)(cF);
-       return void 0 === cF.reward || AF && sF(cF.reward) || bF.push(`reward must be an integer 1-${KF.q}, in a set with a reward`), (0, KF.gb)(FF) || bF.push(`id must match ${KF.h} and not be a prototype key`), cF.progress && (Object.hasOwn(IF, cF.progress.counter) || bF.push(`pr … [truncated]
-     }
-     const uF = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function iF(FF) {
-       return void 0 === FF || /(Z|[+-]\d\d:\d\d)$/.test(FF) && !Number.isNaN(Date.parse(FF))
+     function Xb() {
+       return () => {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L26-L29` → after: `L31-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L31-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L31-L111) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L26-L29)

```diff
-     function bF(FF, cF) {
-       return void 0 === cF || void 0 !== FF.retiresAt && Date.parse(FF.retiresAt) <= Date.parse(cF) ? FF : {
-         ...FF,
-         retiresAt: cF
+     function Gb() {
+       return new Promise((bb => {
+         requestAnimationFrame((() => {
+           bb()
+         }))
+       }))
+     }
+     const Tb = {
+       resize: () => {},
+       turn: () => {},
+       readHitMask: () => {},
+       hitMask: () => null,
+       close: () => {}
+     };
+ 
+     function kb(bb, Lb, Qb, Ab) {
+ ... (65 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L699` → after: `L114-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/277.js#L114-L121) · [Before (L32-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/277.js#L32-L699)

```diff
-     const oF = function(FF) {
-         var cF, IF, oF, rF, GF;
-         const kF = null !== (cF = FF.counters) && void 0 !== cF ? cF : {},
-           QF = function(FF) {
-             const cF = [],
-               IF = FF.scope === KF.ab;
-             (0, KF.gb)(FF.scope) || cF.push(`scope must match ${KF.h} and not be a prototype key`), IF !== (FF.games === KF.y) ? cF.push(`games is "${KF.y}" exactly for the ${KF.ab} set`) : 0 === FF.games.length && cF.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: sF = null
-             } = FF;
-             null === sF || Number.isInteger(sF) && sF > 0 || cF.push("seedVersion must be a positive integer");
-             for (const AF in FF.counters) {
-               (0, KF.gb)(AF) || cF.push(`counter ${AF} must match ${KF.h} and not be a prototype key`);
-               const {
-                 kind: sF = "sum",
-                 mirrorsStat: uF,
- ... (652 more removed lines; see GitHub link above)
+     async function ib(bb, Lb) {
+       await Gb();
+       for (let Qb = mb.e; Qb > 0; Qb--) {
+         if (await Gb(), !Lb() || !bb.isConnected) return null;
+         const Qb = (0, rb.i)((0, rb.d)(bb));
+         if (null !== Qb) return Qb
+       }
+       return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   44383: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => bF
+   39587: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CreateCustomLobby: () => pb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L8)

```diff
-     var KF = IF(1294),
+     Qb(39596);
+     var Yb = Qb(6206),
+       Vb = Qb(73),
+       Hb = Qb(2100),
+       Sb = Qb(1385),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L10-L12` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L14-L34) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L10-L12)

```diff
-       AF = IF(1393),
-       uF = IF(39262),
-       iF = IF(1490);
+       fb = Qb(5169),
+       mb = Qb(1403),
+       Ab = Qb(1484),
+       Fb = Qb(6168),
+       wb = Qb(1811),
+       Xb = Qb(39605),
+       Gb = Qb(1477),
+       Tb = Qb(125),
+       kb = Qb(1889),
+       ib = Qb(23),
+       ab = Qb(1816),
+       lb = Qb(745),
+       Nb = Qb(6948),
+       sb = Qb(127),
+       xb = Qb(773),
+       zb = Qb(424),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L16-L17` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L39-L41) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L16-L17)

```diff
-         view: cF,
-         className: IF
+         gameNameWithVariation: Mb,
+         close: ob,
+         initialDefaultGamemode: jb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L21-L24` → after: `L45-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L45-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L45-L512) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L21-L24)

```diff
-       } = (0, AF.F)(), bF = (0, uF.o)(KF, cF);
-       return null !== bF && (0, iF.jsx)("span", {
-         className: sF()("AchievementProgressNote", IF),
-         title: KF("achievements:progressLimitDetail"),
+       } = (0, Gb.F)(), Eb = (0, kb.useNavigatePreserveSearch)(), [Ob, Bb] = (0, Vb.useState)("Enter"), [hb, tb] = (0, Vb.useState)(""), Cb = Vb.useRef(null), qb = null === (Lb = sb.d[Mb]) || void 0 === Lb ? void 0 : Lb.showWorldsInsteadOfCustomLobbies, ub = qb ? 1 : null === (Qb  … [truncated]
+       jb || (jb = "classic_creative" === Mb || "classic_creativeFlat" === Mb ? "creative" : "classic" === Mb ? "peaceful" : "survival");
+       const Wb = {
+         baseOptions: {
+           gameNameWithVariation: qb ? "classic" : Mb,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === Mb ? "flat" : "default",
+           schematicIdList: []
+ ... (452 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L29` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L517) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L29)

```diff
-   44378: (FF, cF, IF) => {
+   39605: (bb, Lb, Qb) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L31` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L519-L520) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L31)

```diff
-       c: () => oF
+       c: () => Ab,
+       f: () => wb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L33-L38` → after: `L522-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L522-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L522-L528) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L33-L38)

```diff
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1393),
-       uF = IF(1625),
-       iF = IF(39262),
-       bF = IF(1490);
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(1477),
+       Sb = Qb(1821),
+       rb = Qb(5576),
+       fb = Qb(6944),
+       mb = Qb(1569);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L42-L43` → after: `L532-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L532-L536) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L42-L43)

```diff
-         rarity: cF,
-         className: IF
+         loading: Lb,
+         schematics: Qb,
+         onSchematicPicked: Yb,
+         selectedSchematicIdList: Vb = [],
+         disableAutoExport: fb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L46-L47` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L539) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L46-L47)

```diff
-         t: KF,
-         selectedLanguage: oF
+         t: Ab
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L49-L53` → after: `L541-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L541-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L541-L623) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L49-L53)

```diff
-       return (0, bF.jsxs)("span", {
-         className: sF()("AchievementRarityLabel", `AchievementRarity-${cF.tier}`, IF),
-         children: [(0, bF.jsx)(uF.b, {
-           name: "gem"
-         }), (0, iF.s)(KF, oF.code, cF)]
+       return (0, mb.jsxs)("div", {
+         className: "SchematicList",
+         children: [Lb && (0, mb.jsx)(Sb.c, {}), !Lb && 0 === Qb.length && (0, mb.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Ab("worldBuilder:noSavedSchematic")
+         }), !Lb && Qb.map((bb => (0, mb.jsx)(rb.f, {
+           source: {
+             type: "schematic",
+             schematic: bb
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             Yb(bb)
+           },
+           isSelected: Vb.includes(bb.schematicId),
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L57` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L627) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L57)

```diff
-   44334: (FF, cF, IF) => {
+   39607: (bb, Lb, Qb) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L59-L69` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L629-L630) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L59-L69)

```diff
-       C: () => YF,
-       D: () => rF,
-       d: () => QF,
-       f: () => GF,
-       j: () => BF,
-       n: () => iF,
-       q: () => kF,
-       s: () => JF,
-       w: () => SF,
-       y: () => zF,
-       z: () => oF
+       e: () => mb,
+       f: () => Ab
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L71-L73` → after: `L632-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L632-L638) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L71-L73)

```diff
-     var KF = IF(39241),
-       sF = IF(44303),
-       AF = IF(44340);
+     Qb(73);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(6206),
+       Sb = Qb(430),
+       rb = Qb(1477),
+       fb = Qb(1569);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L76-L87` → after: `L641-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L641-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L641-L674) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L76-L87)

```diff
-       var cF, IF;
-       const KF = FF.filter((FF => null !== FF.unlockedAt)),
-         sF = null !== (cF = KF.at(-1)) && void 0 !== cF ? cF : FF[0],
-         AF = null !== (IF = FF.slice(null === sF.unlockedAt ? 0 : FF.indexOf(sF) + 1).find((FF => null === FF.unlockedAt))) && void 0 !== IF ? IF : null,
-         uF = KF.filter((FF => FF.toClaim));
-       return {
-         key: FF[0].key,
-         tiers: FF,
-         face: sF,
-         next: AF,
-         toClaim: uF
-       }
+       let {
+         value: Lb,
+         onChange: Qb,
+         showAll: Yb,
+         disabled: mb = !1
+       } = bb;
+       const {
+         t: Ab
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm GamemodeForm", {
+           BasicOptions: !Yb
+         }),
+         children: [(0, fb.jsx)("div", {
+           className: "SectionTitle",
+           children: Ab("classic:defaultGamemode")
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L91-L211` → after: `L678-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L678-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L678-L713) · [Before (L91-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L91-L211)

```diff
-       if (0 === FF.toClaim.length) return null;
-       const cF = FF.toClaim.filter((FF => FF.claimableHere)),
-         IF = cF.length > 0 ? cF : FF.toClaim;
-       let KF = 0;
-       for (const sF of IF) KF += sF.xp;
-       return {
-         keys: cF.map((FF => FF.key)),
-         xp: KF,
-         rewards: (0, sF.g)(IF.map((FF => FF.reward))),
-         here: cF.length > 0
-       }
-     }
- 
-     function bF(FF) {
-       let cF = null;
-       for (const IF of FF.toClaim) IF.claimableHere && (null === cF || IF.unlockedAt > cF) && (cF = IF.unlockedAt);
- ... (105 more removed lines; see GitHub link above)
+       let {
+         mapTypes: Lb,
+         value: Qb,
+         onChange: Yb,
+         showAll: mb,
+         disabled: Ab = !1,
+         children: Fb
+       } = bb;
+       const {
+         t: wb
+       } = (0, rb.F)();
+       return (0, fb.jsxs)("div", {
+         className: Vb()("BloxdForm MapTypeForm", {
+           BasicOptions: !mb
+         }),
+         children: [(0, fb.jsx)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L214-L657` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/278.js#L716) · [Before (L214-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/278.js#L214-L657)

```diff
-   44362: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => GF,
-       g: () => QF,
-       i: () => SF,
-       k: () => BF,
-       n: () => zF,
-       q: () => YF,
-       s: () => VF
-     });
-     var KF = IF(83),
-       sF = IF(39241),
-       AF = IF(44334),
-       uF = IF(39262),
-       iF = IF(44340);
-     const bF = 6e4,
- ... (428 more removed lines; see GitHub link above)
+   39596: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   39322: (FF, cF, IF) => {
+   39605: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/279.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/279.js#L6)

```diff
-       showInterestPopup: () => bF
+       c: () => Ab,
+       f: () => wb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L17` → after: `L9-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L9-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/279.js#L9-L322) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L17)

```diff
-     IF(5964);
-     var KF = IF(83),
-       sF = IF(1590),
-       AF = IF(5970),
-       uF = IF(5580),
-       iF = IF(1490);
- 
-     function bF() {
-       const FF = {
-         saved: !1
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(1477),
+       Sb = Qb(1821),
+       rb = Qb(5576),
+       fb = Qb(6944),
+       mb = Qb(1569);
+ 
+     function Ab(bb) {
+       let {
+         loading: Lb,
+         schematics: Qb,
+         onSchematicPicked: Yb,
+         selectedSchematicIdList: Vb = [],
+         disableAutoExport: fb
+       } = bb;
+ ... (298 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L19-L46` → after: `L324-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L324-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/279.js#L324-L543) · [Before (L19-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/279.js#L19-L46)

```diff
-       return sF.NotificationProvider.showCustomPopup({
-         body: cF => (0, iF.jsx)(oF, {
-           onSave: IF => {
-             FF.saved = !0, (0, uF.n)(IF), cF()
-           },
-           onSkip: cF
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           FF.saved || (0, uF.o)("popup")
-         }
-       })
-     }
- 
- ... (12 more removed lines; see GitHub link above)
+       return (0, kb.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, kb.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Sb("general:name")
+         }), (0, kb.jsx)(Nb.d, {
+           className: mb()("SaveSchematicName", {
+             Error: Tb
+           }),
+           forcedText: Qb,
+           onValueChange: bb => {
+             fb(bb), zb(bb)
+           },
+           placeholderText: Sb("worldBuilder:schematicNamePlaceholder"),
+           maxLength: xb.lb
+         }), (0, kb.jsx)("h2", {
+ ... (204 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [66, 280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   39344: (FF, cF, IF) => {
+   42220: (bb, Lb, Qb) => {
+     var Yb = {
+       "./combat_1.png": 42228,
+       "./dungeon_crumbling_crypt.png": 42232,
+       "./dungeon_frozen_hollow.png": 42239,
+       "./dungeon_wildwood_grove.png": 42248,
+       "./dungeons.png": 42252,
+       "./farming_1.png": 42259,
+       "./fishing_1.png": 42264,
+       "./hub.png": 42266,
+       "./island.png": 42271,
+       "./mining_1.png": 42274,
+       "./mining_1_bridge.png": 42276,
+       "./mining_1_gallery.png": 42282,
+       "./mining_1_hollow.png": 42289,
+       "./mining_1_village.png": 42295
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L14` → after: `L56-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L56-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L56-L137) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L14)

```diff
-       e: () => oc,
-       h: () => tc,
-       k: () => Yc,
-       l: () => Gc,
-       n: () => zc,
-       o: () => Qc,
-       p: () => Rc,
-       t: () => kc,
-       w: () => Jc
+       c: () => Yb
+     });
+     class Yb {
+       constructor(bb, Lb, Qb) {
+         this.YF = bb, this.beforeOpen = Lb, this.afterClose = Qb, this.open = !1, this.lG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.lG && (this.open = !0, this.beforeOpen(this), this.emit())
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
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L16-L126` → after: `L139-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L139-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L139-L606) · [Before (L16-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L16-L126)

```diff
-     const KF = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       sF = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       AF = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       uF = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       iF = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       bF = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       oF = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       rF = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       GF = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       kF = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       QF = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       YF = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       zF = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       BF = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       JF = JSON.parse('{"sounds":{"waterBubble1":{"src":["/sounds/generatedSounds/liquid/waterBubble1.b98fef77a5.ogg","/sounds/generatedSounds/liquid/waterBubble1.27831626a4.m4a"],"ms":500},"waterBubble2":{"src":["/sounds/generatedSounds/liquid/waterBubble2.7f830f35cb.ogg","/soun … [truncated]
-       SF = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (95 more removed lines; see GitHub link above)
+     var Yb = Qb(42085);
+     const Vb = "island";
+     var Hb = Qb(42156);
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = "local" === Lb,
+         Sb = bb.background,
+         fb = Lb => Sb ? (0, Hb.d)(Lb[0] - bb.mapOrigin[0], Lb[2] - bb.mapOrigin[2], Sb.bounds) : [50, 50],
+         mb = (bb.insideDungeon ? [] : bb.landmarks).map((bb => {
+           var Lb, Yb;
+           return {
+             id: bb.id,
+             name: Qb(bb.visited && bb.nameKey ? null !== (Lb = bb.mapLabelKey) && void 0 !== Lb ? Lb : bb.nameKey : "skyblockGame:mapUnknown"),
+             icon: bb.visited && null !== (Yb = bb.icon) && void 0 !== Yb ? Yb : "unknown",
+             visited: bb.visited,
+             current: !1,
+ ... (452 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L128-L140` → after: `L608-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L608-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L608-L1598) · [Before (L128-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L128-L140)

```diff
-       bc = new Map;
-     for (const [pc, {
-         sounds: fc
-       }] of Object.entries(ic))
-       for (const [FF, cF] of Object.entries(fc)) {
-         const IF = bc.get(FF);
-         if (void 0 !== IF) throw new Error(`duplicate sound name ${FF} in ${IF.group} and ${pc}`);
-         const KF = cF.src.map((FF => Ac.clientSideServerUrls.staticUrl + FF));
-         bc.set(FF, {
-           group: pc,
-           file: {
-             ...cF,
-             src: KF
+       Ob = "Compressed Messy Stone",
+       Bb = {
+         "Grass Block": "Useless Soil",
+         "Pine Grass Block": "Useless Soil",
+         "Jungle Grass Block": "Useless Soil",
+         "Dry Grass Block": "Useless Soil",
+         "Overgrown Grass Block": "Useless Soil",
+         "Overgrown Pine Grass Block": "Useless Soil",
+         "Overgrown Jungle Grass Block": "Useless Soil",
+         "Overgrown Dry Grass Block": "Useless Soil",
+         Dirt: "Messy Dirt",
+         Sand: "Sandstone",
+         Gravel: "Smooth Andesite"
+       },
+       hb = ["Stone", "Diorite", "Andesite", "Granite"],
+       tb = new Set(hb),
+ ... (975 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L143-L147` → after: `L7941-L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L7941-L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L7941-L7993) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L143-L147)

```diff
-       }
-     const oc = new Map([...uc].map((FF => {
-       const cF = Object.keys(ic).filter((cF => cF.startsWith(FF) && /^[A-Z]/.test(cF.slice(FF.length))));
-       return [FF, cF]
-     })));
+       })
+     }
+     const rS = [{
+         "--left": "12%",
+         "--tilt": "14deg",
+         "--duration": "11s",
+         "--delay": "-3s"
+       }, {
+         "--left": "62%",
+         "--tilt": "-10deg",
+         "--duration": "14s",
+         "--delay": "-9s"
+       }],
+       fS = Array.from({
+         length: 6
+       }, ((bb, Lb) => ({
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L150-L152` → after: `L7996-L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L7996-L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L7996-L8037) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L150-L152)

```diff
-       const cF = bc.get(FF);
-       if (void 0 === cF) throw new Error(`Invalid sound name ${FF} (not in any sound group)`);
-       return cF
+       let {
+         view: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, AV.F)();
+       if (null === Lb || 0 === Lb.total) return null;
+       const Yb = FS * Lb.aspect,
+         Vb = Qb("skyblockGame:hiddenWatersCount", {
+           found: Lb.found,
+           total: Lb.total
+         });
+       return (0, wV.jsxs)("div", {
+         className: "SkyblockHiddenWatersStrip",
+         title: `${Qb("skyblockGame:hiddenWatersTitle")}: ${Vb}`,
+         children: [(0, wV.jsxs)("svg", {
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L156` → after: `L8041-L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8041-L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8041-L8064) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L156)

```diff
-       return rc(FF).group
+       let {
+         view: Lb,
+         island: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, AV.F)(), Vb = null === Lb || void 0 === Lb ? void 0 : Lb.glimpses.get(Qb);
+       return void 0 === Vb || 0 === Vb.length ? null : (0, wV.jsxs)("div", {
+         className: "SkyblockHiddenWatersGlimpses",
+         children: [(0, wV.jsx)("span", {
+           className: "SkyblockHiddenWatersGlimpsesTitle",
+           children: Yb("skyblockGame:hiddenWatersGlimpsed")
+         }), (0, wV.jsx)("span", {
+           className: "SkyblockHiddenWatersGlimpsesRow",
+           children: Vb.map((bb => (0, wV.jsx)("span", {
+             className: "SkyblockHiddenWatersSilhouette",
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L160` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8083) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L160)

```diff
-       return rc(FF).file
+       return bb ? TS : kS
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L164` → after: `L8087-L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8087-L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8087-L8744) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L164)

```diff
-       return bc.has(FF)
+       let {
+         fish: Lb,
+         letGoShown: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, AV.F)();
+       return (0, wV.jsxs)("span", {
+         className: "SkyblockReachLogMarks",
+         children: [GS.map(((bb, Qb) => {
+           const Vb = Qb < Lb.marks;
+           return (0, wV.jsx)("span", {
+             className: YV()("SkyblockReachLogPip", bb, Vb && "Earned", Vb && Lb.fresh && Qb === Lb.marks - 1 && "Newest"),
+             title: Yb(wY[Qb])
+           }, bb)
+         })), (0, wV.jsx)("span", {
+ ... (642 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L168` → after: `L8748-L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8748-L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8748-L8753) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L168)

```diff
-       return zc(FF).includes(cF)
+       const Qb = -Math.PI / 2 + 1.25 * (bb / (Lb - 1) * 2 - 1),
+         Yb = 70 + bb % 3 * 22;
+       return {
+         x: Math.cos(Qb) * Yb,
+         y: Math.sin(Qb) * Yb * .7
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L172-L173` → after: `L8757-L8786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8757-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8757-L8786) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L172-L173)

```diff
-       if (!(FF in ic)) throw new Error(`Invalid sound group ${FF}`);
-       return Object.keys(ic[FF].sounds)
+       let {
+         origin: Lb,
+         target: Qb,
+         count: Yb
+       } = bb;
+       const Vb = [];
+       for (let Hb = 0; Hb < Yb; Hb++) {
+         const bb = tS(Hb, Yb);
+         Vb.push((0, wV.jsx)("span", {
+           className: "SkyblockDailyRewardCoin",
+           style: {
+             left: `${Lb.x}px`,
+             top: `${Lb.y}px`,
+             "--coin-bx": `${bb.x}px`,
+             "--coin-by": `${bb.y}px`,
+             "--coin-dx": Qb.x - Lb.x + "px",
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L178-L179` → after: `L8790-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8790-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8790-L8808) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L178-L179)

```diff
-       let cF = Bc.get(FF);
-       return void 0 === cF && (cF = [...bc.keys()].filter((cF => cF.startsWith(FF))), Bc.set(FF, cF)), cF
+       let {
+         day: Lb
+       } = bb;
+       const Qb = gb[Lb - 1];
+       return (0, wV.jsxs)(wV.Fragment, {
+         children: [(0, wV.jsxs)("span", {
+           className: "SkyblockDailyRewardFooterReward",
+           children: [(0, wV.jsx)(rV.c, {
+             itemName: "Gold Coin",
+             amount: 0
+           }), (0, mV.i)(Qb.dailyRewardCoins)]
+         }), Qb.dailyRewardItems.map((bb => (0, wV.jsxs)("span", {
+           className: "SkyblockDailyRewardFooterReward",
+           children: [(0, wV.jsx)(rV.c, {
+             itemName: bb.dailyRewardItemName,
+             amount: 0
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L185-L193` → after: `L8812-L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8812-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8812-L8966) · [Before (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L185-L193)

```diff
-       const cF = Jc(FF),
-         IF = cF[Math.floor(Math.random() * cF.length)];
-       if (cF.length > 1) {
-         const cF = function(FF, cF) {
-           const IF = `${cF}\n${FF}`;
-           let KF = Vc.get(IF);
-           return void 0 === KF && (KF = Jc(FF).filter((FF => bc.get(FF).group === cF)), Vc.set(IF, KF)), KF
-         }(FF, bc.get(IF).group);
-         cF.length > 1 ? Sc.set(IF, cF) : Sc.delete(IF)
+       let {
+         day: Lb
+       } = bb;
+       const Qb = eb(Lb);
+       return (0, wV.jsx)("ol", {
+         className: "SkyblockDailyRewardStrip",
+         children: gb.map(((bb, Yb) => {
+           const Vb = Yb + 1;
+           return (0, wV.jsxs)("li", {
+             className: YV()("SkyblockDailyRewardTile", {
+               Claimed: Vb < Lb && Vb !== Qb,
+               Today: Vb === Lb,
+               Tomorrow: Vb === Qb,
+               Jackpot: Vb === Jb
+             }),
+             children: [(0, wV.jsx)("span", {
+ ... (139 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L199` → after: `L8971-L9920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8971-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L8971-L9920) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L199)

```diff
-       return Sc.get(FF)
+       let {
+         letterCount: Lb
+       } = bb;
+       return (0, wV.jsxs)("div", {
+         className: "SkyblockMailboxArt",
+         "aria-hidden": "true",
+         children: [(0, wV.jsx)("img", {
+           className: "SkyblockMailboxFrame",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, wV.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, wV.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
+ ... (934 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L202` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L10426) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L202)

```diff
-   39346: (FF, cF, IF) => {
+   42160: (bb, Lb, Qb) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L207-L208` → after: `L10431-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10431-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L10431-L10758) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L207-L208)

```diff
-     const KF = "__default",
-       sF = ["end", "stop", "playerror"];
+     var Yb = Qb(445);
+     const Vb = (0, Yb.Nb)([0, 0, -1]),
+       Hb = [{
+         name: "S",
+         bearing: (0, Yb.Nb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, Yb.Nb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: Vb
+       }, {
+         name: "W",
+         bearing: (0, Yb.Nb)([1, 0, 0])
+       }]
+   },
+ ... (312 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L211-L216` → after: `L10761-L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10761-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L10761-L10775) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L211-L216)

```diff
-       const IF = () => {
-         if (function(FF) {
-             return "loaded" === FF.state() && !FF.playing() && !FF._playLock
-           }(FF)) {
-           for (const cF of sF) FF.off(cF, IF);
-           FF.unload(), null === cF || void 0 === cF || cF()
+       let Qb;
+       const Hb = new qb(bb, new Gb(bb, Lb));
+       return {
+         onCreate(bb) {
+           Qb = bb,
+             function() {
+               return "undefined" !== typeof window && (bb = (0, Vb.isMobile)(), Lb = (0, Yb.d)(), bb && null !== Lb && yb.has(Lb));
+               var bb, Lb
+             }() && Hb.drawNoParticles()
+         },
+         onAfterRender(bb) {
+           Hb.onAfterRender(Qb, bb)
+         },
+         onClose() {
+           Hb.dispose()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L218-L220` → after: `L10777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/280.js#L10777) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/280.js#L218-L220)

```diff
-       };
-       for (const KF of sF) FF.on(KF, IF);
-       IF()
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L6)

```diff
-   39461: (FF, cF, IF) => {
-     IF.d(cF, {
-       settleGuestBackupConflict: () => QF
+   39623: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Pb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L37` → after: `L8-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L89) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L37)

```diff
-     var KF = IF(1384),
-       sF = IF(2213),
-       AF = IF(1516),
-       uF = IF(2132),
-       iF = IF(26),
-       bF = IF(2588),
-       oF = IF(1400),
-       rF = IF(1177),
-       GF = IF(1322),
-       kF = IF(2603);
-     async function QF() {
-       try {
-         await uF.c;
-         const cF = await GF.userContextManager.getCurrentUserContext(),
-           IF = rF.d.heldConflict();
-         if (null === IF) return;
- ... (14 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1905),
+       Sb = Qb(1378),
+       rb = Qb(127),
+       fb = Qb(1477),
+       mb = Qb(1811),
+       Ab = Qb(1889),
+       Fb = Qb(5643),
+       wb = Qb(1729),
+       Xb = Qb(5576),
+       Gb = Qb(4129),
+       Tb = Qb(1569);
+     const kb = 2;
+ 
+     function ib(bb) {
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L39` → after: `L91-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L91-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/281.js#L91-L185) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/281.js#L39)

```diff
-             return "hasProgress" === cF.reason && (null === (IF = rF.d.heldConflict()) || void 0 === IF ? void 0 : IF.pageAccountId) !== FF.pageAccountId ? void zF("nu", FF) : (await rF.d.settle(), void zF("hasProgress" === cF.reason ? "SG" : cF.reason, FF))
+             return (0, Tb.jsx)(ab, {
+               game: null !== (Qb = Fb[Lb]) && void 0 !== Qb ? Qb : null,
+               disabled: mb,
+               showPlaceholder: !rb
+             }, Lb)
+           }))
+         })]
+       })
+     }
+     const Nb = {
+       parkourPlace: bb => (0, Tb.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, Tb.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, Tb.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L41-L78` → after: `L187-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L187-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/281.js#L187-L214) · [Before (L41-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/281.js#L41-L78)

```diff
-           if (!YF(await GF.userContextManager.getCurrentUserContext(), FF)) return void zF("nu", FF);
-           const {
-             backup: KF
-           } = FF;
-           zF("yielded", FF);
-           const {
-             gameAccountReleased: sF
-           } = cF, AF = await (0, kF.h)(KF, {
-             leftKeepsGameAccount: !sF,
-             gameAccountReleased: sF
-           });
-           if (AF !== KF.accountId) return void console.error(`The app's guest backup gave the device ${KF.accountId}, but it signed in as ${AF}`);
-           (0, bF.e)(await GF.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(IF, KF)
-       } catch (FF) {
-         console.error("Failed to settle the app's guest backup's conflict:", FF)
- ... (22 more removed lines; see GitHub link above)
+         }));
+       return (0, Tb.jsxs)("div", {
+         className: Vb()("CustomGamePlaceContainer", "AnimFadeIn", {
+           HolidayPlace: "holidayPlace" === Xb
+         }),
+         children: [(0, Tb.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${Xb}/${Gb.largePicture}.png)`
+           }
+         }), (0, Tb.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: Lb(Gb.title)
+         }), (0, Tb.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, Tb.jsx)(mb.c, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   42257: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       reportShaderPackCouldntRun: () => GF,
-       reportShaderPackFailedInGame: () => kF,
-       reportShaderPackSession: () => QF
+   39645: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => ib
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L10-L17` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L19) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L17)

```diff
-     var KF = IF(727),
-       sF = IF(867),
-       AF = IF(1749),
-       uF = IF(2065),
-       iF = IF(1756),
-       bF = IF(39494),
-       oF = IF(1048),
-       rF = IF(4430);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(39652),
+       rb = Qb(39660),
+       fb = Qb(39650);
+     const mb = new Map([
+       [fb.db, () => Qb.e(349).then((() => Qb(54661))).then((bb => bb.default))]
+     ]);
+     var Ab = Qb(1729),
+       Fb = Qb(1569);
+     const wb = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L37-L46` → after: `L23-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L23-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L23-L139) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L37-L46)

```diff
-       const KF = null === (IF = await rF.shaderPackPage.preload()) || void 0 === IF ? void 0 : IF.listing,
-         uF = (0, bF.c)();
-       KF && null !== uF && await iF.d.reportShaderPackSession(FF, {
-         packId: KF.packId,
-         sourceHash: KF.sourceHash,
-         game: (0, AF.d)(cF, sF.v, "other"),
-         playSessionId: uF,
-         visitSessionId: (0, oF.getVisitSessionId)()
-       })
-     }
+       const [Qb, Vb] = (0, Yb.useState)(null);
+       return (0, Yb.useEffect)((() => {
+         if (null === bb || wb.has(bb) || ! function(bb) {
+             return mb.has(bb)
+           }(bb)) return;
+         let Lb = !0;
+         return async function(bb) {
+           const Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb).get(bb);
+           return Lb ? Lb().catch((Lb => (console.error(`Failed to load achievement art for ${bb}`, Lb), null))) : null
+         }(bb).then((Qb => {
+           null !== Qb && (wb.set(bb, Qb), Lb && Vb({
+             scope: bb,
+             art: Qb
+           }))
+         })), () => {
+           Lb = !1
+ ... (101 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L48` → after: `L141-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L141-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L141-L321) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L48)

```diff
-   39494: (FF, cF, IF) => {
+   39669: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       B: () => Tb,
+       D: () => mb,
+       H: () => wb,
+       I: () => Xb,
+       M: () => Fb,
+       N: () => Pb,
+       d: () => Nb,
+       f: () => sb,
+       g: () => fb,
+       j: () => ib,
+       n: () => Gb,
+       p: () => zb,
+       q: () => ab,
+       s: () => lb,
+ ... (165 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L52-L53` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L325) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L52-L53)

```diff
-       j: () => QF,
-       k: () => GF
+       h: () => xb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L55-L65` → after: `L327-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L327-L341) · [Before (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L55-L65)

```diff
-     var KF = IF(450),
-       sF = IF(1046),
-       AF = IF(1056),
-       uF = IF(49);
-     const iF = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       bF = "playSessionGameNameWithVariation",
-       oF = "wasMatchmakePlayer";
+     var Yb = Qb(73),
+       Vb = Qb(2053),
+       Hb = Qb.n(Vb),
+       Sb = Qb(725),
+       rb = Qb(745),
+       fb = Qb(2219),
+       mb = Qb(1868),
+       Ab = Qb(2064),
+       Fb = Qb(2060),
+       wb = Qb(1400);
+     const Xb = new(Hb())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Gb = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L68-L78` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L344-L345) · [Before (L68-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L68-L78)

```diff
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
-       (0, AF.e)(FF, iF)
-     }
- 
-     function GF() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).setItem(oF, !0)
-     }
- 
-     function kF() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
-       return (0, AF.c)(FF, iF)
+       Xb.clear();
+       for (const bb of Gb) bb()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L82-L101` → after: `L349-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L349-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/282.js#L349-L453) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/282.js#L82-L101)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.i;
-       const IF = (0, AF.c)(cF, iF),
-         rF = function(FF) {
-           const cF = FF.getItem(bF);
-           return "string" !== typeof cF ? null : cF
-         }(cF),
-         GF = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).getItem(oF)
-         }(cF);
-       let kF;
-       return kF = null !== IF && null !== rF && (0, AF.d)(cF, iF) && function(FF, cF, IF) {
-           const sF = (0, KF.hc)(FF),
-             AF = (0, KF.hc)(cF),
-             uF = (0, KF.bc)(FF),
-             iF = (0, KF.bc)(cF);
-           return !(sF !== AF || !IF) || sF === AF && uF === iF
- ... (4 more removed lines; see GitHub link above)
+       var Lb, Qb, Yb;
+       return `${null!==(Lb=bb.playerUrlId)&&void 0!==Lb?Lb:""}|${null!==(Qb=bb.playerLowerCaseName)&&void 0!==Qb?Qb:""}|${null!==(Yb=bb.achScope)&&void 0!==Yb?Yb:""}|${!0===bb.achAll}`
+     }
+     const ib = new Set([420, 435]),
+       ab = new WeakSet;
+     const lb = 1500;
+ 
+     function Nb(bb, Lb) {
+       const Qb = kb(Lb),
+         Yb = Xb.get(Qb);
+       if ((null === Yb || void 0 === Yb ? void 0 : Yb.userContext) === bb) return Yb.response;
+       const Vb = async function(bb, Lb) {
+         try {
+           return await bb()
+         } catch (Yb) {
+           var Qb;
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   44441: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       LobbyManageView: () => Vc
+   39667: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Ab,
+       e: () => wb,
+       g: () => Fb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L62` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L10) · [Before (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L62)

```diff
-     var KF = IF(83),
-       sF = IF(1745),
-       AF = IF(39989),
-       uF = IF(3778),
-       iF = IF(3785),
-       bF = IF(3761),
-       oF = IF(39587);
- 
-     function rF() {
-       const [FF, cF] = (0, KF.useState)(new Map);
-       return {
-         get: cF => FF.get(cF),
-         hold: (0, KF.useCallback)(((FF, IF, KF) => {
-           cF((cF => new Map(cF).set(FF, IF))), KF.then((() => {
-             cF((cF => {
-               const IF = new Map(cF);
- ... (39 more removed lines; see GitHub link above)
+     var Yb = Qb(39650);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L65-L165` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L13) · [Before (L65-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L65-L165)

```diff
-       let {
-         status: cF
-       } = FF;
-       return (0, qF.jsx)("span", {
-         className: kF()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !cF.ok
-         }),
-         children: (0, qF.jsx)(xF.d, {
-           text: cF.text
-         })
-       })
-     }
- 
-     function TF(FF) {
-       let {
-         names: cF,
- ... (85 more removed lines; see GitHub link above)
+       return Number.isInteger(bb) && bb > 0 && bb <= Yb.q
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L175-L383` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L16-L18) · [Before (L175-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L175-L383)

```diff
-     function lF(FF) {
-       var cF, IF, AF;
-       let {
-         name: uF,
-         place: iF,
-         openedIn: bF,
-         isYou: oF,
-         manage: GF,
-         hiddenNames: kF,
-         zIndex: zF
-       } = FF;
-       const {
-         t: BF,
-         selectedLanguage: JF
-       } = (0, QF.F)(), [SF, VF] = (0, KF.useState)(null), {
-         state: DF
- ... (193 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb, Hb) {
+       const fb = (0, Yb.lb)(Lb);
+       return void 0 === Lb.reward || Hb && Vb(Lb.reward) || fb.push(`reward must be an integer 1-${Yb.q}, in a set with a reward`), (0, Yb.jb)(bb) || fb.push(`id must match ${Yb.f} and not be a prototype key`), Lb.progress && (Object.hasOwn(Qb, Lb.progress.counter) || fb.push(`pr … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L387-L509` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L23) · [Before (L387-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L387-L509)

```diff
-       var cF, IF, sF, AF;
-       let {
-         manage: uF,
-         focusRequest: iF,
-         onFocused: bF
-       } = FF;
-       const {
-         t: oF
-       } = (0, QF.F)(), rF = (0, VF.h)("players"), GF = (0, VF.h)("hiddenPlayerNames"), kF = (0, KF.useRef)(null), {
-         state: zF
-       } = uF, JF = null === rF.localId ? null : null !== (cF = null === (IF = rF.byId[rF.localId]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : null, [SF] = (0, KF.useState)((() => (0, RF.s)(zF, JF))), pF = (0, RF.o)(SF, zF, JF), [fF, MF] = (0, KF.useState)(!1), e … [truncated]
-       (0, KF.useEffect)((() => {
-         var FF, cF;
-         if (null === iF) return;
-         const IF = null === (FF = kF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(iF.name)}"]`);
-         null === IF || void 0 === IF || IF.scrollIntoView({
- ... (107 more removed lines; see GitHub link above)
+       return void 0 === bb || /(Z|[+-]\d\d:\d\d)$/.test(bb) && !Number.isNaN(Date.parse(bb))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L521-L524` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L26-L30) · [Before (L521-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L521-L524)

```diff
-     function EF(FF) {
-       const cF = new Set;
-       for (const IF of FF) cF.add(IF.toLowerCase());
-       return cF
+     function fb(bb, Lb) {
+       return void 0 === Lb || void 0 !== bb.retiresAt && Date.parse(bb.retiresAt) <= Date.parse(Lb) ? bb : {
+         ...bb,
+         retiresAt: Lb
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L526-L558` → after: `L32-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L32-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L32-L74) · [Before (L526-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L526-L558)

```diff
- 
-     function gF(FF) {
-       var cF, IF;
-       let {
-         state: sF,
-         lobbyName: AF,
-         listed: uF,
-         isListed: iF,
-         YV: bF,
-         PD: oF,
-         statusOf: rF
-       } = FF;
-       const {
-         t: GF,
-         selectedLanguage: kF
-       } = (0, QF.F)(), YF = (0, UF.o)(), zF = (0, VF.h)("players"), JF = null === zF.localId ? null : null !== (cF = null === (IF = zF.byId[zF.localId]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : null, SF = (0, KF.useMemo)((() => (0, ZF.h)(YF.friends, AF, sF.her … [truncated]
- ... (17 more removed lines; see GitHub link above)
+     const mb = function(bb) {
+         var Lb, Qb, mb, Ab, Fb;
+         const wb = null !== (Lb = bb.counters) && void 0 !== Lb ? Lb : {},
+           Xb = function(bb) {
+             const Lb = [],
+               Qb = bb.scope === Yb.db;
+             (0, Yb.jb)(bb.scope) || Lb.push(`scope must match ${Yb.f} and not be a prototype key`), Qb !== (bb.games === Yb.z) ? Lb.push(`games is "${Yb.z}" exactly for the ${Yb.db} set`) : 0 === bb.games.length && Lb.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Vb = null
+             } = bb;
+             null === Vb || Number.isInteger(Vb) && Vb > 0 || Lb.push("seedVersion must be a positive integer");
+             for (const Hb in bb.counters) {
+               (0, Yb.jb)(Hb) || Lb.push(`counter ${Hb} must match ${Yb.f} and not be a prototype key`);
+               const {
+                 kind: Vb = "sum",
+                 mirrorsStat: Sb,
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L574-L577` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L77-L85) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L574-L577)

```diff
-           added: [...IF],
-           refused: AF("refused"),
-           listed: AF("listed"),
-           suggested: AF("suggested")
+           scope: bb.scope,
+           games: bb.games,
+           earnIn: null !== (mb = bb.earnIn) && void 0 !== mb ? mb : "publicLobbies",
+           seedVersion: null !== (Ab = bb.seedVersion) && void 0 !== Ab ? Ab : null,
+           killsPerVictim: null !== (Fb = bb.killsPerVictim) && void 0 !== Fb ? Fb : 3,
+           reward: Tb,
+           launchedAt: bb.launchedAt,
+           counters: wb,
+           achievements: ib
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L579-L616` → after: `L87-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L87-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L87-L150) · [Before (L579-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L579-L616)

```diff
-       }(pF, RF, eF), xF = (FF, cF) => {
-         var IF, KF;
-         const AF = FF.toLowerCase(),
-           uF = tF.get(AF),
-           oF = sF.here.find((FF => FF.name.toLowerCase() === AF)),
-           QF = sF.refused.find((FF => FF.name.toLowerCase() === AF)),
-           YF = null !== (IF = null === rF || void 0 === rF ? void 0 : rF(FF)) && void 0 !== IF ? IF : null;
-         let zF = null;
-         YF ? zF = (0, qF.jsx)(PF, {
-           status: YF
-         }) : QF ? zF = CF(GF, kF.code, "lobbyManage:triedToJoinAgo", QF.at, Date.now()) : uF && oF ? zF = GF("lobbyManage:friendHere") : uF ? zF = "online" === uF.place ? GF("lobbyManage:friendOnline") : GF("lobbyManage:friend") : oF && (zF = GF("lobbyManage:hereStatus"));
-         let BF = null !== (KF = null === uF || void 0 === uF ? void 0 : uF.friend) && void 0 !== KF ? KF : (0, MF.f)(FF, null);
-         return !uF && null !== oF && void 0 !== oF && oF.id && (BF = (0, fF.g)(oF.id, oF.name).playerSocialPreview), (0, qF.jsx)(NF.e, {
-           playerSocialPreview: BF,
-           isFriend: void 0 !== uF,
-           hideFriendBadge: !0,
- ... (22 more removed lines; see GitHub link above)
+       }({
+         scope: Yb.db,
+         games: Yb.z,
+         launchedAt: "2026-11-12",
+         seedVersion: 3,
+         counters: {
+           games_played: {
+             maxPerMinute: 5,
+             publicOnly: !0
+           },
+           wins: {
+             maxPerMinute: 5,
+             counts: "matchResults"
+           },
+           losses: {
+             maxPerMinute: 5,
+ ... (48 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L744-L852` → after: `L153-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L153-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L153-L165) · [Before (L744-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L744-L852)

```diff
-         onBlur: FF => {
-           oF(FF.currentTarget)
-         }
-       })
-     }
- 
-     function Fc(FF) {
-       let {
-         manage: cF
-       } = FF;
-       const {
-         lobbyName: IF,
-         shownLobbyName: KF
-       } = (0, VF.h)("connectedGame");
-       return cF.state.you.canSetVisibility && null !== IF ? (0, qF.jsx)(Ic, {
-         manage: cF,
- ... (93 more removed lines; see GitHub link above)
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L883-L903` → after: `L168-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L168-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L168-L204) · [Before (L883-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L883-L903)

```diff
-           PD: async FF => {
-             (0, sF.reportAnalyticsClick)({
-               id: "lobby_manage.whitelist_add",
-               value: "field"
-             });
-             const cF = await pF({
-               whitelistAdd: [FF]
-             }, (cF => (0, ZF.q)(cF, [FF], !0)));
-             return null === cF ? {
-               ok: !1,
-               error: iF("worldSocial:changeFailed")
-             } : "error" in cF ? {
-               ok: !1,
-               error: iF(cF.error)
-             } : (0, ZF.j)(cF.notFound, FF) ? {
-               ok: !1,
- ... (5 more removed lines; see GitHub link above)
+           games_25: {
+             title: "Back for More",
+             description: "Play 25 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 25
+             },
+             addedAt: "2026-12-04"
+           },
+           games_100: {
+             title: "Seasoned Player",
+             description: "Play 100 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L906-L974` → after: `L207-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L207-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L207-L233) · [Before (L906-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L906-L974)

```diff
-           statusOf: FF => IF.statusOf(`whitelist:${FF.toLowerCase()}`)
-         }), "public" === (null === bF || void 0 === bF ? void 0 : bF.visibility) && null !== JF.listing && (0, qF.jsx)(WF, {
-           manage: IF,
-           listing: JF.listing
-         })]
-       })
-     }
- 
-     function Kc(FF) {
-       var cF;
-       let {
-         manage: IF,
-         lobbyName: KF
-       } = FF;
-       const {
-         t: AF
- ... (53 more removed lines; see GitHub link above)
+           play_3_hours: {
+             title: "Getting Comfy",
+             description: "Play for 3 hours in total",
+             category: "general",
+             progress: {
+               counter: "play_minutes",
+               target: 180
+             },
+             addedAt: "2026-12-04"
+           },
+           play_10_hours: {
+             title: "Time Flies",
+             description: "Play for 10 hours in total",
+             category: "general",
+             progress: {
+               counter: "play_minutes",
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L977-L1050` → after: `L236-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L236-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L236-L300) · [Before (L977-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L977-L1050)

```diff
-           statusOf: FF => IF.statusOf(`whitelist:${FF.toLowerCase()}`)
-         }), "public" === uF.visibility && null !== uF.listing && (0, qF.jsx)(WF, {
-           manage: IF,
-           listing: uF.listing
-         })]
-       })
-     }
-     var sc = IF(6714),
-       Ac = IF(1600);
-     const uc = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const ic = (0, KF.memo)((function(FF) {
-       var cF;
-       let {
-         rule: IF,
-         value: KF,
-         status: sF,
- ... (58 more removed lines; see GitHub link above)
+           wins_25: {
+             title: "On a Roll",
+             description: "Win 25 games",
+             category: "mastery",
+             progress: {
+               counter: "wins",
+               target: 25
+             },
+             difficulty: "medium"
+           },
+           wins_250: {
+             title: "Champion",
+             description: "Win 250 games",
+             category: "mastery",
+             progress: {
+               counter: "wins",
+ ... (49 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1052-L1068` → after: `L302-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L302-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L302-L319) · [Before (L1052-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1052-L1068)

```diff
-           })
-         }), ("number" === IF.kind || "text" === IF.kind) && (0, qF.jsx)(dF, {
-           value: null === KF ? "" : String(KF),
-           placeholder: zF,
-           ariaLabel: kF,
-           onSave: FF => {
-             const cF = FF.trim(),
-               KF = Number(cF);
-             return rF("number" === IF.kind && "" !== cF && Number.isFinite(KF) ? KF : cF)
-           }
-         }), "action" === IF.kind && (0, qF.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [BF.length > 3 && (0, qF.jsx)(eF.e, {
-             options: BF,
-             value: {
-               value: "",
- ... (1 more removed lines; see GitHub link above)
+           },
+           blocks_placed_10000: {
+             title: "Master Builder",
+             description: "Place 10,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_placed",
+               target: 1e4
+             },
+             difficulty: "medium"
+           },
+           blocks_placed_100000: {
+             title: "Grand Architect",
+             description: "Place 100,000 blocks",
+             category: "building",
+             progress: {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1070-L1073` → after: `L321-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L321-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L321-L330) · [Before (L1070-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1070-L1073)

```diff
-             disabled: AF,
-             revealOnOpen: !0,
-             onChange: FF => {
-               GF(FF.value)
+             difficulty: "hard",
+             addedAt: "2026-12-04"
+           },
+           blocks_broken_100: {
+             title: "Breaking Ground",
+             description: "Break 100 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_broken",
+               target: 100
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1075-L1079` → after: `L332-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L332-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L332-L339) · [Before (L1075-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1075-L1079)

```diff
-           }), BF.length > 0 && BF.length <= 3 && BF.map((FF => (0, qF.jsx)(tF.h, {
-             className: "SmallTextLight",
-             disabled: AF,
-             onClick: () => {
-               GF(FF.value)
+           },
+           blocks_broken_10000: {
+             title: "Demolition Expert",
+             description: "Break 10,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_broken",
+               target: 1e4
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1081-L1086` → after: `L341-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L341-L349) · [Before (L1081-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1081-L1086)

```diff
-             children: FF.label
-           }, FF.value))), 0 === BF.length && (0, qF.jsx)(tF.h, {
-             className: "SmallTextLight",
-             disabled: AF,
-             onClick: () => {
-               GF()
+             difficulty: "medium"
+           },
+           blocks_broken_100000: {
+             title: "Wrecking Ball",
+             description: "Break 100,000 blocks",
+             category: "building",
+             progress: {
+               counter: "blocks_broken",
+               target: 1e5
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1088-L1124` → after: `L351-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L351-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L351-L400) · [Before (L1088-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1088-L1124)

```diff
-             children: null !== zF && void 0 !== zF ? zF : kF
-           })]
-         }), "names" === IF.kind && (0, qF.jsx)(bc, {
-           names: Array.isArray(KF) ? KF : [],
-           pending: AF,
-           onAction: GF
-         }), SF]
-       })
-     }));
- 
-     function bc(FF) {
-       let {
-         names: cF,
-         pending: IF,
-         onAction: sF
-       } = FF;
- ... (21 more removed lines; see GitHub link above)
+             difficulty: "hard",
+             addedAt: "2026-12-04"
+           },
+           items_crafted_50: {
+             title: "Crafty",
+             description: "Craft 50 times",
+             category: "building",
+             progress: {
+               counter: "items_crafted",
+               target: 50
+             }
+           },
+           items_crafted_1000: {
+             title: "Artisan",
+             description: "Craft 1,000 times",
+             category: "building",
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1126-L1138` → after: `L402-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L402-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L402-L411) · [Before (L1126-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1126-L1138)

```diff
-             children: (0, qF.jsx)(YF.b, {
-               name: "xmark"
-             })
-           })]
-         }, FF))), (0, qF.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, qF.jsx)(aF.b, {
-             domRef: uF,
-             placeholderText: AF("lobbyManage:namePlaceholder"),
-             ariaLabel: AF("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: FF => {
-               bF(FF)
+             difficulty: "medium",
+             addedAt: "2026-12-04"
+           },
+           player_kills_500: {
+             title: "Battle Hardened",
+             description: "Defeat 500 players",
+             category: "combat",
+             progress: {
+               counter: "player_kills",
+               target: 500
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1140-L1148` → after: `L413-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L413-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L413-L700) · [Before (L1140-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1140-L1148)

```diff
-             onEnter: oF
-           }), (0, qF.jsx)(tF.h, {
-             className: "SmallTextLight",
-             disabled: IF || "" === iF.trim(),
-             onClick: oF,
-             children: AF("lobbyManage:addHere")
-           })]
-         })]
-       })
+             difficulty: "hard"
+           },
+           mob_kills_10: {
+             title: "Mob Swatter",
+             description: "Defeat 10 mobs",
+             category: "combat",
+             progress: {
+               counter: "mob_kills",
+               target: 10
+             },
+             addedAt: "2026-12-04"
+           },
+           mob_kills_100: {
+             title: "Monster Hunter",
+             description: "Defeat 100 mobs",
+             category: "combat",
+ ... (272 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1150-L1156` → after: `L702-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L702-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L702-L711) · [Before (L1150-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1150-L1156)

```diff
-     const oc = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
+   },
+   39660: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       g: () => Hb,
+       j: () => rb,
+       n: () => fb
+     });
+     var Yb = Qb(39650);
+     const Vb = /^custom_[A-Za-z0-9_-]{21}$/;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1159-L1176` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L714) · [Before (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1159-L1176)

```diff
-       return oc.map((IF => {
-         let {
-           group: KF,
-           title: sF
-         } = IF;
-         const AF = FF.filter((FF => FF.group === KF && void 0 === FF.parent)).map((IF => {
-           const KF = !0 === cF(IF) ? FF.filter((FF => FF.parent === IF.key)) : [];
-           return {
-             rule: IF,
-             children: KF
-           }
-         }));
-         return {
-           group: KF,
-           title: sF,
-           items: AF
- ... (2 more removed lines; see GitHub link above)
+       return `${bb}/${Lb}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1180-L1191` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L719) · [Before (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1180-L1191)

```diff
-       return FF.flatMap((FF => {
-         let {
-           items: cF
-         } = FF;
-         return cF.flatMap((FF => {
-           let {
-             rule: cF,
-             children: IF
-           } = FF;
-           return [cF, ...IF]
-         }))
-       }))
+       return Vb.test(bb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1195-L1274` → after: `L723-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L723-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L723-L729) · [Before (L1195-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1195-L1274)

```diff
-       let {
-         manage: cF,
-         rowsShown: IF
-       } = FF;
-       const {
-         t: AF
-       } = (0, QF.F)(), uF = (0, VF.h)("hiddenPlayerNames"), {
-         rules: iF
-       } = cF.state, bF = rF(), oF = FF => {
-         const cF = bF.get(FF.key);
-         return void 0 === cF ? FF.value : cF
-       }, GF = rc(iF, oF), [kF] = (0, KF.useState)((() => Gc(GF).map((FF => FF.key)))), YF = IF === 1 / 0 ? null : new Set(kF.slice(0, IF)), zF = FF => null === YF || YF.has(FF.key), {
-         hold: JF
-       } = bF, SF = (0, KF.useCallback)(((FF, IF) => {
-         (0, sF.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       const Lb = bb.indexOf("/"),
+         Qb = bb.slice(0, Lb),
+         Vb = bb.slice(Lb + 1);
+       return Lb > 0 && ((0, Yb.jb)(Qb) || rb(Qb)) && (0, Yb.jb)(Vb) ? {
+         scope: Qb,
+         name: Vb
+       } : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1276-L1320` → after: `L731-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L731-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L731-L749) · [Before (L1276-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1276-L1320)

```diff
-     const Qc = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
- ... (29 more removed lines; see GitHub link above)
+   },
+   39705: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb,
+       d: () => Gb,
+       g: () => Fb
+     });
+     var Yb = Qb(36931);
+     const Vb = !1,
+       Hb = 12e3,
+       Sb = 101,
+       rb = Yb.d,
+       fb = (() => {
+         const bb = (Hb / 1e3) ** (1 / (Sb - 2)),
+           Lb = 1e3 / rb,
+           Qb = [0, 0];
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1323-L1336` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L752) · [Before (L1323-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1323-L1336)

```diff
-       let {
-         page: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, QF.F)(), KF = Qc[cF];
-       return (0, qF.jsxs)(qF.Fragment, {
-         children: [(0, qF.jsx)(YF.b, {
-           name: KF.icon
-         }), " ", (0, qF.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: IF(KF.title)
-         })]
-       })
+       return bb < Sb ? fb[bb + 1] - fb[bb] : Hb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1340-L1492` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L756) · [Before (L1340-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1340-L1492)

```diff
-       var cF;
-       const {
-         t: IF
-       } = (0, QF.F)(), {
-         pages: AF,
-         landing: uF
-       } = FF, bF = (0, KF.useRef)(null), oF = (0, KF.useRef)(null), rF = (0, KF.useRef)(null), GF = (0, KF.useRef)(new Map), [YF, zF] = (0, KF.useState)(null), VF = (0, KF.useRef)(YF), tF = (0, KF.useRef)(0), [RF, pF] = (0, KF.useState)(AF[0]), fF = null !== YF && void 0 !== YF ? … [truncated]
-         const cF = Gc(rc(FF.manage.state.rules, (FF => FF.value)));
-         return Math.max(1, Math.ceil(cF.length / Yc))
-       })), LF = eF.flatMap((FF => "rules" === FF ? Array(DF).fill(FF) : [FF])), CF = function(FF, cF) {
-         const [IF, sF] = (0, KF.useState)(FF), AF = IF >= cF;
-         return AF && IF !== 1 / 0 && sF(1 / 0), (0, KF.useLayoutEffect)((() => {
-           if (AF) return;
-           let FF = !0;
-           return (0, SF.g)().then((() => {
-             FF && sF((FF => FF + 1))
- ... (137 more removed lines; see GitHub link above)
+       return bb <= Sb ? fb[Math.max(bb, 1)] : fb[Sb] + (bb - Sb) * Hb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1496-L1498` → after: `L760-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L760-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L760-L767) · [Before (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1496-L1498)

```diff
-       return void 0 === (null === FF || void 0 === FF ? void 0 : FF.page) ? null : {
-         page: FF.page,
-         seq: FF.seq
+       let Lb;
+       if (bb >= fb[Sb]) Lb = Sb + Math.floor((bb - fb[Sb]) / Hb);
+       else
+         for (Lb = 1; fb[Lb + 1] <= bb;) Lb++;
+       return {
+         level: Lb,
+         xpIntoLevel: bb - Ab(Lb),
+         xpForNextLevel: mb(Lb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1503-L1556` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L792-L798) · [Before (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1503-L1556)

```diff
-       let {
-         leaderboard: cF
-       } = FF;
-       const IF = function() {
-           const FF = (0, bF.e)("lobbyManage"),
-             [cF, IF] = (0, KF.useReducer)((FF => FF + 1), 0),
-             [sF] = (0, KF.useState)((() => new oF.e(IF)));
-           return (0, KF.useEffect)((() => {
-             const FF = sF.nextDeadline();
-             if (null === FF) return;
-             const cF = setTimeout((() => {
-               sF.expire(Date.now()), IF()
-             }), Math.max(0, FF - Date.now()));
-             return () => {
-               clearTimeout(cF)
-             }
- ... (38 more removed lines; see GitHub link above)
+       return Xb[function(bb) {
+         var Lb;
+         return (null !== (Lb = wb.findLast((Lb => {
+           let [, Qb] = Lb;
+           return bb >= Qb
+         }))) && void 0 !== Lb ? Lb : wb[0])[0]
+       }(bb)]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1559` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L801) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1559)

```diff
-   39587: (FF, cF, IF) => {
+   39673: (bb, Lb, Qb) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1562` → after: `L804-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L804-L807) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1562)

```diff
-       g: () => bF
+       f: () => rb,
+       i: () => wb,
+       l: () => mb,
+       o: () => Xb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1564-L1568` → after: `L809-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L809-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L809-L835) · [Before (L1564-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1564-L1568)

```diff
-     var KF = IF(1745),
-       sF = IF(2331),
-       AF = IF(2300);
-     const uF = 1e4;
-     let iF = 0;
+     var Yb = Qb(134),
+       Vb = Qb(39660),
+       Hb = Qb(39650),
+       Sb = Qb(39681);
+     const rb = 3,
+       fb = 64,
+       mb = 20,
+       Ab = 64,
+       Fb = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function wb() {
+       return {
+         unlocks: (0, Yb.j)(),
+         claims: (0, Yb.j)(),
+         counters: (0, Yb.j)(),
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1571-L1593` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L838-L843) · [Before (L1571-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1571-L1593)

```diff
-       const cF = ++iF;
-       return new Promise((IF => {
-         const iF = cF => {
-             bF(), clearTimeout(oF), !1 === (null === cF || void 0 === cF ? void 0 : cF.ok) && (0, KF.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: FF.type
-             }), IF(cF)
-           },
-           bF = sF.b.subscribe("lobbyManage", (FF => {
-             const IF = function(FF, cF) {
-               var IF;
-               return null !== (IF = null === FF || void 0 === FF ? void 0 : FF.results.find((FF => FF.requestId === cF))) && void 0 !== IF ? IF : null
-             }(FF, cF);
-             null !== IF && iF(IF)
-           })),
-           oF = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       const Lb = new Set(bb.filter((bb => {
+           var Lb;
+           return "string" === typeof bb && (null === (Lb = (0, Vb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope) === Hb.db
+         }))),
+         Qb = Sb.b.filter((bb => Lb.has(bb)));
+       return [...new Set([...Qb, ...Lb])].slice(0, Ab)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1595-L1597` → after: `L845-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L845-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L845-L853) · [Before (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1595-L1597)

```diff
-     const oF = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
+   },
+   39652: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       e: () => rb
+     });
+     var Yb = Qb(39660),
+       Vb = Qb(39650),
+       Hb = Qb(39667);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1600-L1601` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L856-L861) · [Before (L1600-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1600-L1601)

```diff
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF;
-         this.onChange = FF, this.sendAction = cF, this.pending = new Map, this.statuses = new Map
+         this.sets = bb, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const Lb = bb.filter((bb => bb.games === Vb.z));
+         if (1 !== Lb.length) throw new Error(`Expected one global achievement set, got ${Lb.length}`);
+         this.globalSet = Lb[0];
+         for (const Qb of bb) this.add(Qb);
+         for (const Qb of this.setsByGame.values()) Qb.sort(((bb, Lb) => bb.games.length - Lb.games.length))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1603` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L863-L872) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1603)

```diff
-       send(FF, cF, IF) {
+       add(bb) {
+         if (this.setByScope.has(bb.scope) || (0, Yb.j)(bb.scope)) throw new Error(`Achievement set scope ${bb.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(bb.scope, bb), bb.games !== Vb.z)
+           for (const Qb of bb.games) {
+             var Lb;
+             const Yb = null !== (Lb = this.setsByGame.get(Qb)) && void 0 !== Lb ? Lb : [];
+             Yb.push(bb), this.setsByGame.set(Qb, Yb)
+           }
+       }
+       getAchievementSet(bb) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1605-L1620` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L874) · [Before (L1605-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1605-L1620)

```diff
-         return this.statuses.delete(cF), this.pending.set(cF, (null !== (KF = this.pending.get(cF)) && void 0 !== KF ? KF : 0) + 1), this.sendAction(FF).then((FF => {
-           var KF;
-           const sF = null !== FF && void 0 !== FF ? FF : {
-               requestId: -1,
-               ok: !1,
-               message: oF
-             },
-             AF = (null !== (KF = this.pending.get(cF)) && void 0 !== KF ? KF : 1) - 1;
-           AF > 0 ? this.pending.set(cF, AF) : this.pending.delete(cF);
-           const uF = !sF.ok || sF.message.length > 0 ? sF.message : null === IF ? null : [IF];
-           return null !== uF && this.statuses.set(cF, {
-             ok: sF.ok,
-             text: uF,
-             until: Date.now() + 4e3
-           }), this.onChange(), sF
-         }))
+         return null !== (Lb = this.setByScope.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1622-L1626` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L876-L878) · [Before (L1622-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1622-L1626)

```diff
-       show(FF, cF) {
-         this.statuses.set(FF, {
-           ...cF,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       getAchievementSetsForGame(bb) {
+         var Lb;
+         return null !== (Lb = this.setsByGame.get(bb)) && void 0 !== Lb ? Lb : []
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1628-L1629` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L880-L882) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1628-L1629)

```diff
-       expire(FF) {
-         for (const [cF, IF] of this.statuses) IF.until <= FF && this.statuses.delete(cF)
+       getModeKey(bb) {
+         var Lb, Qb;
+         return null !== (Lb = null === (Qb = this.getAchievementSetsForGame(bb)[0]) || void 0 === Qb ? void 0 : Qb.scope) && void 0 !== Lb ? Lb : bb
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1631-L1637` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L884-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L884-L887) · [Before (L1631-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1631-L1637)

```diff
-       nextDeadline() {
-         let FF = null;
-         for (const IF of this.statuses.values()) {
-           var cF;
-           FF = Math.min(null !== (cF = FF) && void 0 !== cF ? cF : 1 / 0, IF.until)
-         }
-         return FF
+       getDefinition(bb) {
+         const Lb = (0, Yb.n)(bb),
+           Qb = Lb && this.getAchievementSet(Lb.scope);
+         return Qb && Object.hasOwn(Qb.achievements, Lb.name) ? Qb.achievements[Lb.name] : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1639-L1644` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L889-L892) · [Before (L1639-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1639-L1644)

```diff
-       statusOf(FF, cF) {
-         const IF = this.statuses.get(FF);
-         return !IF || IF.until <= cF ? null : {
-           ok: IF.ok,
-           text: IF.text
-         }
+       getReward(bb) {
+         const Lb = (0, Yb.n)(bb),
+           Qb = Lb && this.getAchievementSet(Lb.scope);
+         return Qb ? (0, Vb.S)(Qb, Lb.name) : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1646-L1647` → after: `L894-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L894-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L894-L901) · [Before (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1646-L1647)

```diff
-       isPending(FF) {
-         return this.pending.has(FF)
+       isClaimableIn(bb, Lb) {
+         var Qb;
+         if (null === this.getReward(bb)) return !0;
+         const Vb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.scope;
+         return void 0 !== Vb && Lb.includes(Vb)
+       }
+       getKnownKeys(bb) {
+         return bb.filter((bb => null !== this.getDefinition(bb)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1651` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L911) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1651)

```diff
-   39594: (FF, cF, IF) => {
+   39650: (bb, Lb, Qb) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1654` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L929-L930) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1654)

```diff
-       h: () => GF,
+       f: () => ib,
+       hb: () => Eb,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1656-L1659` → after: `L932-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L932-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L932-L940) · [Before (L1656-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1656-L1659)

```diff
-       k: () => oF,
-       o: () => uF,
-       p: () => KF,
-       s: () => AF
+       jb: () => ab,
+       kb: () => Kb,
+       lb: () => eb,
+       m: () => Tb,
+       n: () => zb,
+       q: () => fb,
+       u: () => rb,
+       w: () => Sb,
+       z: () => Ab
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1661-L1693` → after: `L942-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L942-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L942-L960) · [Before (L1661-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1661-L1693)

```diff
-     const KF = 2;
- 
-     function sF(FF, cF, IF) {
-       const KF = FF.filter((FF => FF.name !== cF)),
-         sF = KF.filter((FF => "none" === FF.role)).sort(((FF, cF) => cF.at - FF.at)),
-         AF = KF.filter((FF => "none" !== FF.role)).sort(((FF, cF) => IF.indexOf(FF.role) - IF.indexOf(cF.role) || cF.at - FF.at));
-       return [...FF.some((FF => FF.name === cF)) && null !== cF ? [cF] : [], ...[...sF, ...AF].map((FF => FF.name))]
-     }
- 
-     function AF(FF, cF) {
-       const IF = FF.banned.map((FF => FF.name)),
-         KF = new Set(IF);
-       return {
-         here: sF(FF.here, cF, FF.roles.map((FF => FF.role))),
-         away: FF.away.filter((FF => !KF.has(FF.name))).map((FF => FF.name)),
-         banned: IF
- ... (17 more removed lines; see GitHub link above)
+     var Yb = Qb(134);
+     const Vb = ["easy", "medium", "hard"],
+       Hb = {
+         easy: 100,
+         medium: 250,
+         hard: 500
+       },
+       Sb = 5e3,
+       rb = ["coins", "diamonds"],
+       fb = 1e3,
+       mb = ["general", "combat", "building", "exploration", "social", "mastery"],
+       Ab = "*",
+       Fb = "account",
+       wb = "play_minutes",
+       Xb = "games_played",
+       Gb = "modes_played",
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1695-L1712` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L962-L963) · [Before (L1695-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1695-L1712)

```diff
-     function iF(FF, cF) {
-       const IF = FF.here.find((FF => FF.name === cF));
-       if (IF) return {
-         section: "here",
-         player: IF
-       };
-       const KF = FF.banned.find((FF => FF.name === cF));
-       if (KF) return {
-         section: "banned",
-         bannedAt: KF.at
-       };
-       const sF = FF.away.find((FF => FF.name === cF));
-       return sF ? {
-         section: "away",
-         player: sF
-       } : {
- ... (2 more removed lines; see GitHub link above)
+     function ab(bb) {
+       return ib.test(bb) && !(0, Yb.f)(bb)
```
