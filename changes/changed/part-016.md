# Changed — Bundle Modifications Report (Part 016 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `16 / 77` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L249-L250` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14354-L14355) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L249-L250)

```diff
-     function JC(CC, DC, lC) {
-       return aC(CC) ? `((${DC}) - (${lC}) * floor((${DC}) / (${lC})))` : `mod(${DC}, ${lC})`
+     function uW(FF) {
+       return FF instanceof Date
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L253-L254` → after: `L14358-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14358-L14359) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L253-L254)

```diff
-     function OC(CC, DC, lC) {
-       return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.a);` : `${DC}.rgb = ${lC};`
+     function rW(FF) {
+       return "string" === typeof FF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L257-L258` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14362-L14363) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L257-L258)

```diff
-     function VC(CC, DC, lC) {
-       return aC(CC) ? `${DC} = vec4f(${DC}.rgb * (${lC}), ${DC}.a);` : `${DC}.rgb *= ${lC};`
+     function kW(FF) {
+       return "string" === typeof FF || "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || uW(FF)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L261-L262` → after: `L14366-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14366-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14366-L16059) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L261-L262)

```diff
-     function HC(CC, DC, lC) {
-       return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.w);` : `${DC}.xyz = ${lC};`
+     function PW(FF) {
+       return "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || uW(FF)
+     }
+     class NW {
+       constructor(FF, jF) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = FF, this._format = wW(jF), this._nFmt = new cW(this._format)
+       }
+       withNamespace() {
+         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
+         for (const HF of jF) this._assignNamespace(HF);
+         return this
+       }
+       serialize(FF, jF) {
+         if (!(jF = jF ?? nW(FF))) throw new Error("can not find name for given object");
+         const pF = AW(jF);
+         pF.ns && this._assignNamespace(pF.ns, "xmlns"), this._gatherNamespaces(FF, new WeakSet);
+ ... (1678 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L270-L271` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L16062-L16072) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
+       static async SerializeToMemoryAsync(FF) {
+         const jF = new Array;
+         let pF = 0;
+         for (var HF = arguments.length, oF = new Array(HF > 1 ? HF - 1 : 0), vF = 1; vF < HF; vF++) oF[vF - 1] = arguments[vF];
+         if (await FF.serializeAsync((function(FF, HF, oF) {
+             jF.push(HF), pF += HF.length
+           }), ...oF), !pF) return;
+         const WF = new Uint8Array(pF);
+         let tF = 0;
+         for (const KF of jF) WF.set(KF, tF), tF += KF.length;
+         return WF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L273-L274` → after: `L16074-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L16074-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L16074-L16187) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
+     }
+     class Pt {}
+     Pt.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class Nt {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = FF, this._to = jF, this._step = pF, this._i = FF
+       }
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const FF = this._i;
+         return this._i += this._step, FF
+       }
+       reset() {
+ ... (98 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L276-L277` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L16189-L16191) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
+       _handleBabylonTo3mfMatrixTransformToRef(FF, jF) {
+         const pF = FF.multiplyToRef(FK._R_BJS_TO_3MF, dF.e.Zero()).m;
+         return jF.values = [pF[0], pF[1], pF[2], pF[4], pF[5], pF[6], pF[8], pF[9], pF[10], pF[12], pF[13], pF[14]], jF
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L280` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L16194-L16197) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L280)

```diff
-     oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
+     FK.DefaultOptions = {
+       unit: tt.meter,
+       exportInstances: !1
+     }, FK._PositionKind = "position", FK._R_BJS_TO_3MF = dF.e.RotationX(Math.PI / 2).multiply(dF.e.Scaling(1, -1, 1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   43395: (CC, DC, lC) => {
+   39427: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L6)

```diff
-       noaDevTools: () => cC
+       e: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L247` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L11) · [Before (L8-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L247)

```diff
-     var oC = lC(39540),
-       aC = lC(39524),
-       PC = lC(2551),
-       AC = lC(2004),
-       KC = lC(43324);
- 
-     function LC(CC) {
-       const {
-         wc: DC
-       } = CC, lC = DC.engine, oC = {
-         width: lC.getRenderWidth(),
-         height: lC.getRenderHeight()
-       };
-       return {
-         canvas: lC.getRenderingCanvas(),
-         maxTextureSize: lC.getCaps().maxTextureSize,
- ... (224 more removed lines; see GitHub link above)
+     var HF = pF(39429);
+     class oF {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L249-L250` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L13-L14) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, KC.g)(LC((0, PC.e)()))
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L254` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L19) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L254)

```diff
-   43324: (CC, DC, lC) => {
+   39424: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L256-L258` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L21) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L256-L258)

```diff
-       c: () => KC,
-       f: () => vC,
-       g: () => LC
+       d: () => HF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L260-L327` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L23-L30) · [Before (L260-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L260-L327)

```diff
-     var oC = lC(2022);
-     const aC = 33177600,
-       PC = 3e4;
-     let AC = !1;
- 
-     function KC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: KC = 1,
-         type: LC = "image/png",
-         quality: vC
-       } = oC;
-       return CC.Rc() ? AC ? Promise.reject(new Error("A screenshot is already being taken")) : (AC = !0, new Promise(((oC, bC) => {
-         let cC, hC = 2,
-           kC = null;
-         const QC = () => {
- ... (52 more removed lines; see GitHub link above)
+     class HF {
+       static SetMatrixPrecision(FF) {
+         if (HF.MatrixTrackPrecisionChange = !1, FF && !HF.MatrixUse64Bits && HF.MatrixTrackedMatrices)
+           for (let jF = 0; jF < HF.MatrixTrackedMatrices.length; ++jF) {
+             const FF = HF.MatrixTrackedMatrices[jF],
+               pF = FF._m;
+             FF._m = new Array(16);
+             for (let jF = 0; jF < 16; ++jF) FF._m[jF] = pF[jF]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L329-L349` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L32) · [Before (L329-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L329-L349)

```diff
-         }))
-       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
-     }
- 
-     function LC(CC) {
-       return CC.Rc() ? new Promise(((DC, lC) => {
-         let oC;
-         const aC = CC.onFrameDrawn((() => {
-           aC(), clearTimeout(oC), createImageBitmap(CC.canvas).then(DC, lC)
-         }));
-         oC = setTimeout((() => {
-           aC(), lC(new Error("No frame was drawn to take"))
-         }), PC)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function vC(CC, DC, lC) {
- ... (5 more removed lines; see GitHub link above)
+         HF.MatrixUse64Bits = FF, HF.MatrixCurrentType = HF.MatrixUse64Bits ? Array : Float32Array, HF.MatrixTrackedMatrices = null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L353` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L37) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L353)

```diff
-   39540: (CC, DC, lC) => {
+   39437: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L357` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L40-L44) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L357)

```diff
-       f: () => AC
+       i: () => zF,
+       m: () => KF,
+       n: () => HF,
+       p: () => vF,
+       t: () => WF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L359-L361` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L46) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L359-L361)

```diff
-     var oC = lC(39537),
-       aC = lC(39547);
-     let PC = 0;
+     class HF {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L363-L367` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L48-L49) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L363-L367)

```diff
-     function AC(CC, DC) {
-       const lC = CC;
-       lC._noaFaceGroups = null !== DC && void 0 !== DC ? DC : null, lC._noaFaceEpoch = -1, lC._noaFaceMask = -1, lC._noaFaceCount = -1, lC._noaFaceMaterial = null;
-       const oC = CC.PU;
-       oC && 1 === oC.length && (oC[0].indexStart = 0, oC[0].indexCount = CC.getTotalIndices())
+     function oF(FF) {
+       FF.updateFlag = HF._UpdateFlagSeed++
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L370-L377` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L52-L88) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L370-L377)

```diff
-     function KC(CC, DC) {
-       if (DC) {
-         PC++;
-         for (const DC of CC) {
-           const CC = DC._noaFaceGroups;
-           CC && AC(DC, CC)
-         }
-       } else PC = Math.max(0, PC - 1)
+     function vF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const oF = FF.RvF(),
+         vF = jF.RvF(),
+         WF = oF[0],
+         tF = oF[1],
+         KF = oF[2],
+         zF = oF[3],
+         CF = oF[4],
+         qF = oF[5],
+         gF = oF[6],
+         iF = oF[7],
+         lF = oF[8],
+         sF = oF[9],
+         ZF = oF[10],
+         yF = oF[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L381-L437` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L92-L93) · [Before (L381-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L381-L437)

```diff
-       let aC = -1,
-         PC = 0;
-       for (let AC = 0; AC < oC.e; AC++) {
-         const lC = CC[AC],
-           KC = CC[AC + 1];
-         KC > lC && DC & 1 << oC.d[AC] && (aC < 0 && (aC = lC), PC = KC)
-       }
-       return aC < 0 ? (lC[0] = 0, lC[1] = 0, 0) : (lC[0] = aC, lC[1] = PC - aC, PC - aC)
-     }
-     class vC {
-       constructor(CC, DC) {
-         this.kc = CC, this.engine = DC, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(CC, DC) {
-         if (!DC) return;
-         const lC = DC.getProjectionMatrix().m,
- ... (41 more removed lines; see GitHub link above)
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       vF(FF, jF, pF.RvF(), HF), oF(pF)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L450` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L97-L99) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L450)

```diff
-       CC._data = DC
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const HF = FF.RvF();
+       jF[pF] = HF[0], jF[pF + 1] = HF[1], jF[pF + 2] = HF[2], jF[pF + 3] = HF[3], jF[pF + 4] = HF[4], jF[pF + 5] = HF[5], jF[pF + 6] = HF[6], jF[pF + 7] = HF[7], jF[pF + 8] = HF[8], jF[pF + 9] = HF[9], jF[pF + 10] = HF[10], jF[pF + 11] = HF[11], jF[pF + 12] = HF[12], jF[pF + 13]  … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L453-L478` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L102-L104) · [Before (L453-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L453-L478)

```diff
-     function KC(CC) {
-       var DC, lC;
-       (null !== (DC = null === (lC = CC.getBuffer()) || void 0 === lC ? void 0 : lC.mc) && void 0 !== DC ? DC : 0) > 0 && (oC.add(CC), 0 === aC ? AC(CC, null) : PC.add(CC))
-     }
- 
-     function LC(CC) {
-       aC++;
-       for (const lC of function(CC) {
-           const DC = new Set;
-           for (const aC of CC) {
-             const CC = aC.geometry;
-             for (const aC of Object.values(null !== (lC = null === CC || void 0 === CC ? void 0 : CC.getVertexBuffers()) && void 0 !== lC ? lC : {})) {
-               var lC;
-               const CC = aC.getWrapperBuffer();
-               oC.has(CC) && DC.add(CC)
-             }
- ... (10 more removed lines; see GitHub link above)
+     function KF(FF, jF) {
+       const pF = zF(FF, jF.RvF());
+       return pF && oF(jF), pF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L481-L486` → after: `L107-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L107-L162) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L481-L486)

```diff
-     function vC(CC) {
-       const DC = CC.getBuffer();
-       if (!DC || !(DC.mc > 0)) return;
-       const lC = CC._engine,
-         oC = new Uint8Array(DC.mc);
-       lC.bindArrayBuffer(DC), lC._gl.getBufferSubData(lC._gl.ARRAY_BUFFER, 0, oC), lC._resetVertexBufferBinding(), AC(CC, oC)
+     function zF(FF, jF) {
+       const pF = FF.RvF(),
+         HF = pF[0],
+         oF = pF[1],
+         vF = pF[2],
+         WF = pF[3],
+         tF = pF[4],
+         KF = pF[5],
+         zF = pF[6],
+         CF = pF[7],
+         qF = pF[8],
+         gF = pF[9],
+         iF = pF[10],
+         lF = pF[11],
+         sF = pF[12],
+         ZF = pF[13],
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L489` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L166) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L489)

```diff
-   39537: (CC, DC, lC) => {
+   39410: (FF, jF, pF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L521-L522` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L171-L174) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L521-L522)

```diff
-       k: () => vC,
-       m: () => QC
+       m: () => yF,
+       o: () => qF,
+       q: () => gF,
+       r: () => iF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L524-L544` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L176-L487) · [Before (L524-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L524-L544)

```diff
-     var oC = lC(39537);
-     const aC = 1 / 16,
-       PC = 1 / 64,
-       AC = 2048;
-     oC.i;
- 
-     function KC(CC, DC, lC) {
-       return Math.min(Math.abs(CC[0] * DC), Math.abs(CC[5] * lC)) / 2
-     }
- 
-     function LC(CC, DC) {
-       return aC + PC * CC * CC / DC
-     }
- 
-     function vC(CC, DC, lC, aC, PC) {
-       const AC = oC.k;
- ... (5 more removed lines; see GitHub link above)
+     var HF = pF(39416),
+       oF = pF(39420),
+       vF = pF(39424),
+       WF = pF(39427),
+       tF = pF(39433),
+       KF = pF(39437),
+       zF = pF(39443);
+     const CF = FF => parseInt(FF.toString().replace(/\W/g, ""));
+     class qF {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = FF, this.y = jF
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L546-L558` → after: `L489-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L489-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L489-L629) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L546-L558)

```diff
-     const cC = (() => {
-         const CC = [];
-         for (let DC = 0; DC < oC.l.length; DC++) {
-           let lC = 0;
-           for (let aC = DC + 1; aC <= oC.l.length; aC++) {
-             const PC = 1 << oC.l[aC - 1];
-             if (lC & PC) break;
-             lC |= PC, CC.push({
-               start: DC,
-               end: aC,
-               yD: lC
-             })
-           }
+     qF._V8PerformanceHack = new qF(.5, .5), qF._ZeroReadOnly = qF.Zero();
+     class gF {
+       get x() {
+         return this._x
+       }
+       set x(FF) {
+         this._x = FF, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(FF) {
+         this._y = FF, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (125 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L561-L603` → after: `L632-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L632-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/277.js#L632-L2916) · [Before (L561-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/277.js#L561-L603)

```diff
-       })(),
-       hC = [];
- 
-     function kC(CC, DC) {
-       const lC = oC.g[DC];
-       return CC[lC + 1] - CC[lC]
-     }
- 
-     function QC(CC, DC, lC) {
-       let aC = 0;
-       for (let AC = 0; AC < oC.i; AC++) kC(CC, AC) > 0 && (aC |= 1 << AC);
-       if (0 === (DC &= aC)) return 0;
-       if (DC === aC) return lC[0] = 0, lC[1] = CC[oC.e], 1;
-       let PC = null,
-         KC = 1 / 0;
-       for (const vC of function(CC) {
- ... (27 more removed lines; see GitHub link above)
+       }
+       equals(FF) {
+         return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z
+       }
+       equalsWithEpsilon(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
+         return FF && (0, tF.WithinEpsilon)(this._x, FF._x, jF) && (0, tF.WithinEpsilon)(this._y, FF._y, jF) && (0, tF.WithinEpsilon)(this._z, FF._z, jF)
+       }
+       wKF(FF, jF, pF) {
+         return this._x === FF && this._y === jF && this._z === pF
+       }
+       multiplyInPlace(FF) {
+         return this._x *= FF._x, this._y *= FF._y, this._z *= FF._z, this._isDirty = !0, this
+       }
+       multiply(FF) {
+         return this.multiplyByFloats(FF._x, FF._y, FF._z)
+ ... (2269 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   42796: (CC, DC, lC) => {
+   39509: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L7)

```diff
-       d: () => bC,
-       h: () => hC
+       e: () => qF,
+       h: () => gF,
+       j: () => sF,
+       k: () => iF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L92` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L11-L14) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L92)

```diff
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(39144),
-       AC = lC(39268),
-       KC = lC(42801),
-       LC = lC(42763),
-       vC = lC(39182);
-     let bC = (() => {
-         var CC;
-         let DC, lC, LC = KC.e,
-           vC = [],
-           bC = [],
-           cC = [],
-           hC = [];
-         return CC = class extends LC {
-           constructor(CC, DC, lC, aC) {
- ... (68 more removed lines; see GitHub link above)
+     var HF = pF(39420),
+       oF = pF(39416),
+       vF = pF(39433),
+       WF = pF(39443);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L94-L95` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L16-L29) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L94-L95)

```diff
-     function hC() {
-       cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
+     function tF(FF) {
+       return Math.pow(FF, oF.g)
+     }
+ 
+     function KF(FF) {
+       return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
+     }
+ 
+     function zF(FF) {
+       return Math.pow(FF, oF.e)
+     }
+ 
+     function CF(FF) {
+       return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L104-L107` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L32-L36) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L104-L107)

```diff
-       static GetPlanes(CC) {
-         const DC = [];
-         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
-         return aC.GetPlanesToRef(CC, DC), DC
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = FF, this.g = jF, this.b = pF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L109-L111` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L38-L39) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L109-L111)

```diff
-       static GetNearPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L113-L115` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L41-L42) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L113-L115)

```diff
-       static GetFarPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
+       getClassName() {
+         return "Color3"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L117-L119` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L44-L46) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       getHashCode() {
+         let FF = 255 * this.r | 0;
+         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L121-L123` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L48-L50) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L121-L123)

```diff
-       static GetRightPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       toArray(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, this
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L125-L127` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L52-L54) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L125-L127)

```diff
-       static GetTopPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
+       vq(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return qF.FromArrayToRef(FF, jF, this), this
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L129-L131` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L56-L58) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
+       toColor4() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new gF(this.r, this.g, this.b, FF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L133-L134` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L60-L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L133-L134)

```diff
-       static GetPlanesToRef(CC, DC) {
-         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       RvF() {
+         return [this.r, this.g, this.b]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L136-L139` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L63-L64) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L136-L139)

```diff
-       static IsPointInFrustum(CC, DC) {
-         for (let lC = 0; lC < 6; lC++)
-           if (DC[lC].dotCoordinate(CC) < 0) return !1;
-         return !0
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L141-L150` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L66-L67) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L141-L150)

```diff
-     }
-   },
-   39854: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC
-     });
-     var oC = lC(39144);
-     class aC {
-       constructor(CC, DC, lC, aC) {
-         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       multiply(FF) {
+         return new qF(this.r * FF.r, this.g * FF.g, this.b * FF.b)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L152-L153` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L69-L70) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L152-L153)

```diff
-       OaC() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       multiplyToRef(FF, jF) {
+         return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L155-L156` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L72-L73) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L155-L156)

```diff
-       clone() {
-         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       multiplyInPlace(FF) {
+         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L158-L159` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L75-L76) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L158-L159)

```diff
-       getClassName() {
-         return "Plane"
+       multiplyByFloats(FF, jF, pF) {
+         return new qF(this.r * FF, this.g * jF, this.b * pF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L161-L182` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L78-L79) · [Before (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L161-L182)

```diff
-       getHashCode() {
-         let CC = this.normal.getHashCode();
-         return CC = 397 * CC ^ this.d, CC
-       }
-       normalize() {
-         const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let DC = 0;
-         return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
-       }
-       transform(CC) {
-         const DC = aC._TmpMatrix;
-         CC.invertToRef(DC);
-         const lC = DC.m,
-           oC = this.normal.x,
-           PC = this.normal.y,
-           AC = this.normal.z,
- ... (6 more removed lines; see GitHub link above)
+       divide(FF) {
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L184-L205` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L81-L82) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L184-L205)

```diff
-       dotCoordinate(CC) {
-         return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
-       }
-       copyFromPoints(CC, DC, lC) {
-         const oC = DC.x - CC.x,
-           aC = DC.y - CC.y,
-           PC = DC.z - CC.z,
-           AC = lC.x - CC.x,
-           KC = lC.y - CC.y,
-           LC = lC.z - CC.z,
-           vC = aC * LC - PC * KC,
-           bC = PC * AC - oC * LC,
-           cC = oC * KC - aC * AC,
-           hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
-         let kC;
-         return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
- ... (6 more removed lines; see GitHub link above)
+       divideToRef(FF, jF) {
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L207-L208` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L84-L85) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L207-L208)

```diff
-       static FromArray(CC) {
-         return new aC(CC[0], CC[1], CC[2], CC[3])
+       divideInPlace(FF) {
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L210-L212` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L87-L88) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L210-L212)

```diff
-       static FromPoints(CC, DC, lC) {
-         const oC = new aC(0, 0, 0, 0);
-         return oC.copyFromPoints(CC, DC, lC), oC
+       minimizeInPlace(FF) {
+         return this.minimizeInPlaceFromFloats(FF.r, FF.g, FF.b)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L214-L216` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L90-L91) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L214-L216)

```diff
-       static FromPositionAndNormal(CC, DC) {
-         const lC = new aC(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(CC, DC, lC)
+       maximizeInPlace(FF) {
+         return this.maximizeInPlaceFromFloats(FF.r, FF.g, FF.b)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L218-L219` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L93-L94) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(CC, DC, lC) {
-         return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
+       minimizeInPlaceFromFloats(FF, jF, pF) {
+         return this.r = Math.min(FF, this.r), this.g = Math.min(jF, this.g), this.b = Math.min(pF, this.b), this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L221-L223` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L96-L97) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
-         const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
-         return oC.k.Dot(lC, DC) + aC
+       maximizeInPlaceFromFloats(FF, jF, pF) {
+         return this.r = Math.max(FF, this.r), this.g = Math.max(jF, this.g), this.b = Math.max(pF, this.b), this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L225-L234` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L99-L100) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L225-L234)

```diff
-     }
-     aC._TmpMatrix = oC.d.Identity()
-   },
-   40182: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
-     class oC {
-       constructor(CC, DC, lC, oC) {
-         this.x = CC, this.y = DC, this.width = lC, this.height = oC
+       floorToRef(FF) {
+         throw new ReferenceError("Can not floor a color")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L236-L237` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L102-L103) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L236-L237)

```diff
-       toGlobal(CC, DC) {
-         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L239-L240` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L105-L106) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L239-L240)

```diff
-       toGlobalToRef(CC, DC, lC) {
-         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       fractToRef(FF) {
+         throw new ReferenceError("Can not fract a color")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L242-L243` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L108-L109) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L242-L243)

```diff
-       clone() {
-         return new oC(this.x, this.y, this.width, this.height)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L245-L286` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L111-L112) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L245-L286)

```diff
-     }
-   },
-   40806: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC
-     });
-     var oC = lC(40814);
-     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
-       ...CC
-     } : null : CC.clone(DC) : null;
-     class PC {
-       static DeepCopy(CC, DC, lC, PC) {
-         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const KC = function(CC) {
-           const DC = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       equals(FF) {
+         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L288-L331` → after: `L114-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L114-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L114-L147) · [Before (L288-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L288-L331)

```diff
-     }
-   },
-   40003: (CC, DC, lC) => {
-     function oC() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
-         const DC = 16 * Math.random() | 0;
-         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
-       }))
-     }
-     lC.d(DC, {
-       e: () => oC
-     })
-   },
-   40814: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => oC
- ... (28 more removed lines; see GitHub link above)
+       equalsFloats(FF, jF, pF) {
+         return this.wKF(FF, jF, pF)
+       }
+       wKF(FF, jF, pF) {
+         return this.r === FF && this.g === jF && this.b === pF
+       }
+       equalsWithEpsilon(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.b;
+         return (0, vF.WithinEpsilon)(this.r, FF.r, jF) && (0, vF.WithinEpsilon)(this.g, FF.g, jF) && (0, vF.WithinEpsilon)(this.b, FF.b, jF)
+       }
+       wi() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L333-L355` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L149) · [Before (L333-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L333-L355)

```diff
-         const aC = Array.isArray(DC) ? DC[0] : DC;
-         if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
-         const PC = oC._FormatMessage(aC),
-           AC = this._Levels[CC],
-           KC = Array.isArray(DC) ? DC.slice(1) : [];
-         AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
-         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
-         oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
-       }
-       static get LogCache() {
-         return oC._LogCache
-       }
-       static ClearLogCache() {
-         oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
-       }
-       static set LogLevels(CC) {
- ... (7 more removed lines; see GitHub link above)
+         return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L357-L412` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L151-L152) · [Before (L357-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L357-L412)

```diff
-     }
-     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
-   },
-   65028: (CC, DC, lC) => {
- ... (40 more removed lines; see GitHub link above)
+       add(FF) {
+         return new qF(this.r + FF.r, this.g + FF.g, this.b + FF.b)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L414-L416` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L154-L155) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L414-L416)

```diff
-       bind() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(CC), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       addInPlace(FF) {
+         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L418-L445` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L157-L158) · [Before (L418-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L418-L445)

```diff
-     }
-     bC.VertexUrl = "fxaa", bC.FragmentUrl = "fxaa", bC.Uniforms = ["texelSize"];
-     class cC extends PC.d {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           aC = arguments.length > 3 ? arguments[3] : void 0,
-           PC = arguments.length > 4 ? arguments[4] : void 0,
-           AC = arguments.length > 5 ? arguments[5] : void 0,
-           KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const LC = {
-           uniforms: bC.Uniforms,
-           size: "number" === typeof DC ? DC : void 0,
-           camera: lC,
- ... (12 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(FF, jF, pF) {
+         return this.r += FF, this.g += jF, this.b += pF, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L447-L448` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L160-L161) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L447-L448)

```diff
-       static _Parse(CC, DC, lC, oC) {
-         return AC.e.Parse((() => new cC(CC.name, CC.options, DC, CC.renderTargetSamplingMode, lC.eQ(), CC.reusable)), CC, lC, oC)
+       addToRef(FF, jF) {
+         return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L450-L459` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L163-L164) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L450-L459)

```diff
-     }
-     var hC = lC(40814),
-       kC = lC(42651),
-       QC = lC(54708),
-       rC = lC(54691),
-       yC = lC(42417);
-     const iC = 0;
-     class XC {
-       constructor(CC, DC, lC) {
-         this.name = CC, this._parentTask = DC, this._context = lC, this.disabled = !1
+       subtract(FF) {
+         return new qF(this.r - FF.r, this.g - FF.g, this.b - FF.b)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L461-L462` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L166-L167) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L461-L462)

```diff
-       setInitializeFunc(CC) {
-         this._initFunc = CC
+       subtractToRef(FF, jF) {
+         return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L464-L465` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L169-L170) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L464-L465)

```diff
-       setExecuteFunc(CC) {
-         this._executeFunc = CC
+       ZKF(FF) {
+         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L467-L468` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L172-L173) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       subtractFromFloats(FF, jF, pF) {
+         return new qF(this.r - FF, this.g - jF, this.b - pF)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L470-L471` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L175-L176) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       subtractFromFloatsToRef(FF, jF, pF, HF) {
+         return HF.r = this.r - FF, HF.g = this.g - jF, HF.b = this.b - pF, HF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L473-L474` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L178-L179) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       clone() {
+         return new qF(this.r, this.g, this.b)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L476-L480` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L181-L182) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class RC extends XC {
-       static IsObjectListPass(CC) {
-         return void 0 !== CC.setObjectList
+       wT(FF) {
+         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L482-L483` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L184-L185) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       FpF(FF, jF, pF) {
+         return this.r = FF, this.g = jF, this.b = pF, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L485-L486` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L187-L188) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L485-L486)

```diff
-       setObjectList(CC) {
-         this._objectList = CC
+       set(FF, jF, pF) {
+         return this.FpF(FF, jF, pF)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L488-L489` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L190-L191) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L488-L489)

```diff
-       constructor(CC, DC, lC, oC) {
-         super(CC, DC, lC), this._engine = oC
+       OjF(FF) {
+         return this.r = this.g = this.b = FF, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L491-L493` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L193-L197) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L491-L493)

```diff
-       _isValid() {
-         const CC = super._isValid();
-         return CC || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       toHexString() {
+         const FF = Math.round(255 * this.r),
+           jF = Math.round(255 * this.g),
+           pF = Math.round(255 * this.b);
+         return "#" + (0, vF.ToHex)(FF) + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L495-L498` → after: `L199-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L199-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L199-L268) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L495-L498)

```diff
-     }
-     class EC extends XC {
-       static IsRenderPass(CC) {
-         return void 0 !== CC.setRenderTarget
+       fromHexString(FF) {
+         return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+         return this.toHSVToRef(new qF)
+       }
+       toHSVToRef(FF) {
+         const jF = this.r,
+           pF = this.g,
+           HF = this.b,
+           oF = Math.max(jF, pF, HF),
+           vF = Math.min(jF, pF, HF);
+         let WF = 0,
+           tF = 0;
+         const KF = oF,
+           zF = oF - vF;
+ ... (54 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L500-L501` → after: `L270-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L270-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L270-L288) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       static Hermite(FF, jF, pF, HF, oF) {
+         const vF = oF * oF,
+           WF = oF * vF,
+           tF = 2 * WF - 3 * vF + 1,
+           KF = -2 * WF + 3 * vF,
+           zF = WF - 2 * vF + oF,
+           CF = WF - vF,
+           gF = FF.r * tF + pF.r * KF + jF.r * zF + HF.r * CF,
+           iF = FF.g * tF + pF.g * KF + jF.g * zF + HF.g * CF,
+           lF = FF.b * tF + pF.b * KF + jF.b * zF + HF.b * CF;
+         return new qF(gF, iF, lF)
+       }
+       static Hermite1stDerivative(FF, jF, pF, HF, oF) {
+         const vF = qF.Black();
+         return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L503-L504` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L290-L291) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       static Red() {
+         return new qF(1, 0, 0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L506-L507` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L293-L294) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       static Green() {
+         return new qF(0, 1, 0)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L509-L510` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L296-L297) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L509-L510)

```diff
-       constructor(CC, DC, lC, oC) {
-         super(CC, DC, lC), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = oC
+       static Blue() {
+         return new qF(0, 0, 1)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L512-L513` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L299-L300) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L512-L513)

```diff
-       setRenderTarget(CC) {
-         this._renderTarget = CC
+       static Black() {
+         return new qF(0, 0, 0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L515-L516` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L302-L303) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L515-L516)

```diff
-       setRenderTargetDepth(CC) {
-         this._renderTargetDepth = CC
+       static get BlackReadOnly() {
+         return qF._BlackReadOnly
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L518-L522` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L305-L306) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L518-L522)

```diff
-       addDependencies(CC) {
-         if (void 0 !== CC)
-           if (Array.isArray(CC))
-             for (const DC of CC) this._dependencies.add(DC);
-           else this._dependencies.add(CC)
+       static White() {
+         return new qF(1, 1, 1)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L524-L531` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L308-L309) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L524-L531)

```diff
-       collectDependencies(CC) {
-         const DC = this._dependencies.keys();
-         for (let lC = DC.next(); !0 !== lC.done; lC = DC.next()) CC.add(lC.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const lC of this._renderTarget) void 0 !== lC && CC.add(lC);
-           else CC.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && CC.add(this._renderTargetDepth)
+       static Purple() {
+         return new qF(.5, 0, .5)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L533-L536` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L311-L312) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(CC) {
-         const DC = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (DC)
-           for (const lC of CC) DC.setLayerAndFaceIndex(lC.targetIndex, lC.layerIndex, lC.faceIndex)
+       static Magenta() {
+         return new qF(1, 0, 1)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L538-L539` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L314-L315) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       static Yellow() {
+         return new qF(1, 1, 0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L541-L542` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L317-L318) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       static Gray() {
+         return new qF(.5, .5, .5)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L544-L546` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L320-L321) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L544-L546)

```diff
-       _isValid() {
-         const CC = super._isValid();
-         return CC || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       static Teal() {
+         return new qF(0, 1, 1)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L548-L549` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L323-L324) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       static Random() {
+         return new qF(Math.random(), Math.random(), Math.random())
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L552` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L327) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L552)

```diff
-     var xC = lC(39174);
+     qF._V8PerformanceHack = new qF(.5, .5, .5), qF._BlackReadOnly = qF.Black();
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L554-L555` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L329-L334) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L554-L555)

```diff
-       get name() {
-         return this._name
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = FF, this.g = jF, this.b = pF, this.a = HF
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L557-L558` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L336-L337) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L557-L558)

```diff
-       set name(CC) {
-         this._name = CC
+       RvF() {
+         return [this.r, this.g, this.b, this.a]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L560-L561` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L339-L341) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       toArray(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, FF[jF + 3] = this.a, this
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L563-L564` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L343-L345) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L563-L564)

```diff
-       set disabled(CC) {
-         this._disabled = CC
+       vq(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = FF[jF], this.g = FF[jF + 1], this.b = FF[jF + 2], this.a = FF[jF + 3], this
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L566-L567` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L347-L348) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       equals(FF) {
+         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b && this.a === FF.a
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L569-L570` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L350-L351) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       add(FF) {
+         return new gF(this.r + FF.r, this.g + FF.g, this.b + FF.b, this.a + FF.a)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L572-L632` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L353-L354) · [Before (L572-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L572-L632)

```diff
-       getClassName() {
-         return "FrameGraphTask"
-       }
-       initAsync() {
-         return Promise.resolve()
-       }
-       isReady() {
-         return !0
-       }
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
-       }
-       constructor(CC, DC) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new xC.c, this.onBeforeTaskExecute = new xC.c, this.onAfterTaskExecute = new xC.c, this.name = CC, this._frameGraph = DC, this._reset()
-       }
-       _reset() {
- ... (45 more removed lines; see GitHub link above)
+       addToRef(FF, jF) {
+         return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF.a = this.a + FF.a, jF
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L634-L651` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L356-L357) · [Before (L634-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L634-L651)

```diff
-       _execute() {
-         const CC = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const DC of CC) DC._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const CC of this._passes) CC._initialize();
-           for (const CC of this._passesDisabled) CC._initialize()
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       addInPlace(FF) {
+         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this.a += FF.a, this
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L653-L658` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L359-L360) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L653-L658)

```diff
-       _checkSameRenderTarget(CC, DC) {
-         if (null === CC || null === DC) return CC === DC;
-         if (CC.length !== DC.length) return !1;
-         for (let lC = 0; lC < CC.length; lC++)
-           if (CC[lC] !== DC[lC]) return !1;
-         return !0
+       addInPlaceFromFloats(FF, jF, pF, HF) {
+         return this.r += FF, this.g += jF, this.b += pF, this.a += HF, this
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L660-L663` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L362-L363) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L660-L663)

```diff
-     }
-     class wC extends nC {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       subtract(FF) {
+         return new gF(this.r - FF.r, this.g - FF.g, this.b - FF.b, this.a - FF.a)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L665-L666` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L365-L366) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L665-L666)

```diff
-       set alphaMode(CC) {
-         this.postProcess.alphaMode = CC
+       subtractToRef(FF, jF) {
+         return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF.a = this.a - FF.a, jF
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L668-L669` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L368-L369) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       ZKF(FF) {
+         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this.a -= FF.a, this
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L671-L672` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L371-L372) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L671-L672)

```diff
-       constructor(CC, DC, lC) {
-         super(CC, DC), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = lC, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       subtractFromFloats(FF, jF, pF, HF) {
+         return new gF(this.r - FF, this.g - jF, this.b - pF, this.a - HF)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L674-L675` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L374-L375) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
+         return oF.r = this.r - FF, oF.g = this.g - jF, oF.b = this.b - pF, oF.a = this.a - HF, oF
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L677-L678` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L377-L381) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L677-L678)

```diff
-       getClassName() {
-         return "FrameGraphPostProcessTask"
+       scale(FF) {
+         return new gF(this.r * FF, this.g * FF, this.b * FF, this.a * FF)
+       }
+       scaleInPlace(FF) {
+         return this.r *= FF, this.g *= FF, this.b *= FF, this.a *= FF, this
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L680-L682` → after: `L383-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L383-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L383-L391) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L680-L682)

```diff
-       record() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           DC = arguments.length > 1 ? arguments[1] : void 0,
+       scaleToRef(FF, jF) {
+         return jF.r = this.r * FF, jF.g = this.g * FF, jF.b = this.b * FF, jF.a = this.a * FF, jF
+       }
+       scaleAndAddToRef(FF, jF) {
+         return jF.r += this.r * FF, jF.g += this.g * FF, jF.b += this.b * FF, jF.a += this.a * FF, jF
+       }
+       clampToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L684-L703` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L393) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L684-L703)

```diff
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const oC = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (oC && (oC.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, oC), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const CC = this._frameGraph.textureManager.getTextureAbsoluteDimensions(oC);
-           this._sourceWidth = CC.width, this._sourceHeight = CC.height
-         }
-         const aC = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = aC.size.width, this._outputHeight = aC.size.height;
-         const PC = this._frameGraph.addRenderPass(this.name);
-         if (PC.depthReadOnly = this.depthReadOnly, PC.stencilReadOnly = this.stencilReadOnly, PC.addDependencies(this.sourceTexture), PC.setRenderTarget(this.outputTexture), PC.setRenderTargetDepth(this.depthAttachmentTexture), PC.setExecuteFunc((CC => {
-             CC.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && CC.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), DC?.(CC), this.viewport && CC.setViewport(this.viewport), CC.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && CC.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), lC?.(CC), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), CC.restoreDefaultFramebuffer(), CC.popDebugGroup()
-           })), !CC) {
-           const CC = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           CC.depthReadOnly = this.depthReadOnly, CC.stencilReadOnly = this.stencilReadOnly, CC.addDependencies(this.sourceTexture), CC.setRenderTarget(this.outputTexture), CC.setRenderTargetDepth(this.depthAttachmentTexture), CC.setExecuteFunc((CC => {
- ... (4 more removed lines; see GitHub link above)
+         return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF.a = (0, vF.Clamp)(this.a, FF, jF), pF
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L705-L706` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L395-L396) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       multiply(FF) {
+         return new gF(this.r * FF.r, this.g * FF.g, this.b * FF.b, this.a * FF.a)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L708-L711` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L398-L399) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L708-L711)

```diff
-     }
-     class uC extends wC {
-       constructor(CC, DC, lC) {
-         super(CC, DC, lC || new bC(CC, DC.engine))
+       multiplyToRef(FF, jF) {
+         return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF.a = this.a * FF.a, jF
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L713-L714` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L401-L402) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       multiplyInPlace(FF) {
+         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this.a *= FF.a, this
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L716-L721` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L404-L405) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L716-L721)

```diff
-       record() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           DC = arguments.length > 1 ? arguments[1] : void 0,
-           lC = arguments.length > 2 ? arguments[2] : void 0;
-         const oC = super.record(CC, DC, lC);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, oC
+       multiplyByFloats(FF, jF, pF, HF) {
+         return new gF(this.r * FF, this.g * jF, this.b * pF, this.a * HF)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L723-L727` → after: `L407-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L407-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L407-L457) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L723-L727)

```diff
-     }
-     var jC = lC(54699);
-     class SC extends wC {
-       constructor(CC, DC, lC) {
-         super(CC, DC, lC || new jC.f(CC, DC.engine))
+       divide(FF) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideToRef(FF, jF) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideInPlace(FF) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       minimizeInPlace(FF) {
+         return this.r = Math.min(this.r, FF.r), this.g = Math.min(this.g, FF.g), this.b = Math.min(this.b, FF.b), this.a = Math.min(this.a, FF.a), this
+       }
+       maximizeInPlace(FF) {
+         return this.r = Math.max(this.r, FF.r), this.g = Math.max(this.g, FF.g), this.b = Math.max(this.b, FF.b), this.a = Math.max(this.a, FF.a), this
+       }
+       minimizeInPlaceFromFloats(FF, jF, pF, HF) {
+ ... (35 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L730` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L460) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L730)

```diff
-         return "FrameGraphPassTask"
+         return "Color4"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L732-L744` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L462-L464) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L732-L744)

```diff
-     }
-     var BC = lC(42644),
-       sC = lC(42724),
-       ZC = lC(42701),
-       UC = lC(42796),
-       TC = lC(39268);
-     class dC {
-       getRenderCamera(CC) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let DC;
-           return DC = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, CC && DC && DC.isRigCamera ? DC.rigParent : DC
-         }
+       getHashCode() {
+         let FF = 255 * this.r | 0;
+         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF = 397 * FF ^ 255 * this.a, FF
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L746-L813` → after: `L466-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L466-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L466-L537) · [Before (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L746-L813)

```diff
-       setRenderCamera(CC) {
-         this._renderCamera = CC
-       }
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new UC.d("shared gizmo light", new vC.k(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = TC.e.Gray()), this._sharedGizmoLight
-       }
-       static get DefaultUtilityLayer() {
-         return null == dC._DefaultUtilityLayer ? dC._CreateDefaultUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultUtilityLayer
-       }
-       static _CreateDefaultUtilityLayerFromScene(CC) {
-         return dC._DefaultUtilityLayer = new dC(CC), dC._DefaultUtilityLayer.originalScene.DH.addOnce((() => {
-           dC._DefaultUtilityLayer = null
-         })), dC._DefaultUtilityLayer
-       }
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == dC._DefaultKeepDepthUtilityLayer ? dC._CreateDefaultKeepUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultKeepDepthUtilityLayer
- ... (52 more removed lines; see GitHub link above)
+       clone() {
+         return (new gF).wT(this)
+       }
+       wT(FF) {
+         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this.a = FF.a, this
+       }
+       FpF(FF, jF, pF, HF) {
+         return this.r = FF, this.g = jF, this.b = pF, this.a = HF, this
+       }
+       set(FF, jF, pF, HF) {
+         return this.FpF(FF, jF, pF, HF)
+       }
+       OjF(FF) {
+         return this.r = this.g = this.b = this.a = FF, this
+       }
+       toHexString() {
+ ... (56 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L815-L816` → after: `L539-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L539-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L539-L550) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.DH.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static FromColor3(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new gF(FF.r, FF.g, FF.b, jF)
+       }
+       static FromArray(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new gF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
+       }
+       static FromArrayToRef(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         pF.r = FF[jF], pF.g = FF[jF + 1], pF.b = FF[jF + 2], pF.a = FF[jF + 3]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L818-L819` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L552-L564) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static FromInts(FF, jF, pF, HF) {
+         return new gF(FF / 255, jF / 255, pF / 255, HF / 255)
+       }
+       static CheckColors4(FF, jF) {
+         if (FF.length === 3 * jF) {
+           const jF = [];
+           for (let pF = 0; pF < FF.length; pF += 3) {
+             const HF = pF / 3 * 4;
+             jF[HF] = FF[pF], jF[HF + 1] = FF[pF + 1], jF[HF + 2] = FF[pF + 2], jF[HF + 3] = 1
+           }
+           return jF
+         }
+         return FF
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L822-L845` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L567-L570) · [Before (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L822-L845)

```diff
-     dC._DefaultUtilityLayer = null, dC._DefaultKeepDepthUtilityLayer = null;
-     const MC = {
-       FindMainCamera: function(CC) {
-         return CC.findMainCamera()
-       },
-       FindMainObjectRenderer: function(CC) {
-         return CC.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(CC) {
-         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const lC = CC.mr,
-           oC = new dC(lC, DC, !0);
-         oC.utilityLayerScene.activeCamera = lC.activeCamera;
-         let aC = MC.FindMainCamera(lC.frameGraph);
-         !aC && lC.cameras.length > 0 && (aC = lC.cameras[0]), aC && (oC.setRenderCamera(aC), oC.utilityLayerScene.activeCamera = aC);
-         const PC = lC.onAfterRenderObservable.add((() => {
- ... (8 more removed lines; see GitHub link above)
+     gF._V8PerformanceHack = new gF(.5, .5, .5, .5);
+     class iF {}
+     iF.Color3 = (0, HF.d)(3, qF.Black), iF.Color4 = (0, HF.d)(3, (() => new gF(0, 0, 0, 0)));
+     let lF = !1;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L847-L886` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L572-L587) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L847-L886)

```diff
-     function eC(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AC = arguments.length > 6 ? arguments[6] : void 0,
-         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: vC,
-         width: bC
-       } = VC(CC, DC, lC);
-       if (!vC || !bC) return void hC.c.Error("Invalid 'size' parameter !");
-       const cC = DC.YV();
-       let QC = cC.activeCamera !== DC;
-       if (cC.frameGraph) {
-         const CC = MC.FindMainObjectRenderer(cC.frameGraph);
-         CC && (QC = CC.camera !== DC)
- ... (24 more removed lines; see GitHub link above)
+     function sF() {
+       lF || (lF = !0, Object.defineProperties(qF.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(gF.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, WF.d)("BABYLON.Color3", qF), (0, WF.d)("BABYLON.Color4", gF))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L888-L898` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L589-L603) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L888-L898)

```diff
-     async function qC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aC = arguments.length > 4 ? arguments[4] : void 0,
-         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((LC, vC) => {
-         eC(CC, DC, lC, (CC => {
-           "undefined" !== typeof CC ? LC(CC) : vC(new Error("Data is undefined"))
-         }), oC, KC, aC, PC, AC)
-       }))
+   },
+   39416: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => vF,
+       e: () => HF,
+       g: () => oF
+     });
+     const HF = 1 / 2.2,
+       oF = 2.2;
+     Math.sqrt(5);
+     let vF = .001
+   },
+   39433: (FF, jF, pF) => {
+     function HF(FF) {
+       return parseInt(FF.toString().replace(/\W/g, ""))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L900-L911` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L605-L608) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L900-L911)

```diff
-     async function tC(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         PC = arguments.length > 5 ? arguments[5] : void 0,
-         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((KC => {
-         eC(CC, DC, {
-           width: lC,
-           height: oC
-         }, (() => {
-           KC()
-         }), aC, !0, PC, AC)
-       }))
+ 
+     function oF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(FF - jF) <= pF
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L914-L986` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L611-L613) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L914-L986)

```diff
-     function FC(CC, DC, PC, AC) {
-       let KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         LC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         vC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         bC = arguments.length > 7 ? arguments[7] : void 0,
-         kC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         iC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         XC = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         RC = arguments.length > 11 ? arguments[11] : void 0,
-         EC = arguments.length > 12 ? arguments[12] : void 0,
-         xC = arguments.length > 13 ? arguments[13] : void 0,
-         nC = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         wC = arguments.length > 15 ? arguments[15] : void 0;
-       const uC = DC.YV();
-       if (uC.frameGraph) return void OC(uC.frameGraph, DC, PC, KC, LC, vC, bC, RC, xC, !AC).then((CC => {
-         AC && AC(CC)
- ... (57 more removed lines; see GitHub link above)
+     function vF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return FF < jF - HF || FF > pF + HF
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L988-L1003` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L615-L617) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L988-L1003)

```diff
-     async function JC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AC = arguments.length > 6 ? arguments[6] : void 0,
-         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         vC = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         bC = arguments.length > 10 ? arguments[10] : void 0,
-         cC = arguments.length > 11 ? arguments[11] : void 0,
-         hC = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((kC, QC) => {
-         FC(CC, DC, lC, (CC => {
-           "undefined" !== typeof CC ? kC(CC) : QC(new Error("Data is undefined"))
-         }), oC, aC, PC, AC, KC, LC, vC, bC, cC, hC)
-       }))
+ 
+     function WF(FF, jF) {
+       return FF === jF ? FF : Math.random() * (jF - FF) + FF
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L1005-L1092` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L619-L621) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L1005-L1092)

```diff
-     async function OC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AC = arguments.length > 6 ? arguments[6] : void 0,
-         KC = arguments.length > 7 ? arguments[7] : void 0,
-         LC = arguments.length > 8 ? arguments[8] : void 0,
-         vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         bC = arguments.length > 10 ? arguments[10] : void 0;
-       const cC = CC.engine,
-         hC = CC.textureManager,
-         {
-           height: kC,
-           width: rC,
-           finalWidth: yC,
-           finalHeight: XC
- ... (72 more removed lines; see GitHub link above)
+ 
+     function tF(FF, jF, pF) {
+       return FF + (jF - FF) * pF
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L1096-L1108` → after: `L625-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L625-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L625-L784) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L1096-L1108)

```diff
-       let oC = 0,
-         aC = 0,
-         PC = 0,
-         AC = 0;
-       if ("object" === typeof lC) {
-         const KC = lC.precision ? Math.abs(lC.precision) : 1;
-         lC.width && lC.height ? (oC = lC.height * KC, aC = lC.width * KC) : lC.width && !lC.height ? (aC = lC.width * KC, oC = Math.round(aC / CC.getAspectRatio(DC))) : lC.height && !lC.width ? (oC = lC.height * KC, aC = Math.round(oC * CC.getAspectRatio(DC))) : (aC = Math.round( … [truncated]
-       } else isNaN(lC) || (oC = lC, aC = lC, PC = lC, AC = lC);
-       return aC && (aC = Math.floor(aC)), oC && (oC = Math.floor(oC)), PC && (PC = Math.floor(PC)), AC && (AC = Math.floor(AC)), {
-         height: 0 | oC,
-         width: 0 | aC,
-         finalWidth: 0 | PC,
-         finalHeight: 0 | AC
+       let HF = ZF(jF - FF, 360);
+       return HF > 180 && (HF -= 360), FF + HF * gF(pF)
+     }
+ 
+     function zF(FF, jF, pF) {
+       let HF;
+       return HF = FF != jF ? gF((pF - FF) / (jF - FF)) : 0, HF
+     }
+ 
+     function CF(FF, jF, pF, HF, oF) {
+       const vF = oF * oF,
+         WF = oF * vF;
+       return FF * (2 * WF - 3 * vF + 1) + pF * (-2 * WF + 3 * vF) + jF * (WF - 2 * vF + oF) + HF * (WF - vF)
+     }
+ 
+     function qF(FF, jF, pF, HF, oF) {
+ ... (144 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L1111-L1119` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L787-L793) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L1111-L1119)

```diff
-     const HC = {
-       CreateScreenshot: eC,
-       CreateScreenshotAsync: qC,
-       CreateScreenshotWithResizeAsync: tC,
-       CreateScreenshotUsingRenderTarget: FC,
-       CreateScreenshotUsingRenderTargetAsync: JC,
-       CreateScreenshotForFrameGraphAsync: OC
-     };
-     let WC = !1;
+   },
+   39443: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => vF,
+       d: () => oF
+     });
+     const HF = {};
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L1121-L1124` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/278.js#L795-L800) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/278.js#L1121-L1124)

```diff
-     function mC() {
-       if (WC) return;
-       WC = !0;
-       kC.j.CreateScreenshot = eC, kC.j.CreateScreenshotAsync = qC, kC.j.CreateScreenshotUsingRenderTarget = FC, kC.j.CreateScreenshotUsingRenderTargetAsync = JC
+     function oF(FF, jF) {
+       HF[FF] = jF
+     }
+ 
+     function vF(FF) {
+       return HF[FF]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L138` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L23) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L138)

```diff
-   39847: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC
-     });
-     var oC = lC(39854);
-     class aC {
-       static GetPlanes(CC) {
-         const DC = [];
-         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
-         return aC.GetPlanesToRef(CC, DC), DC
-       }
-       static GetNearPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
-       }
-       static GetFarPlaneToRef(CC, DC) {
- ... (119 more removed lines; see GitHub link above)
+   39427: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF
+     });
+     var HF = pF(39429);
+     class oF {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     oF.Instances = [], oF.OnEnginesDisposedObservable = new HF.d, oF._LastCreatedScene = null, oF.UseFallbackTexture = !0, oF.FallbackTexture = ""
+   },
+   41087: (FF, jF, pF) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L171` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L56) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L171)

```diff
-             oC.c.Warn(LC.message)
+             HF.e.Warn(KF.message)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L177` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L62) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L177)

```diff
-   40003: (CC, DC, lC) => {
+   40227: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L181` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L66) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L181)

```diff
-         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L211` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L96) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L211)

```diff
-         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
+         const jF = FF => FF < 10 ? "0" + FF : "" + FF,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L226` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/279.js#L111) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/279.js#L226)

```diff
-         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
+         const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L11` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L11)

```diff
-   65035: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       RegisterShaderMaterial: () => oC.b,
-       ShaderMaterial: () => oC.o,
-       ShaderMaterialCreateFromSnippetAsync: () => oC.d,
-       ShaderMaterialParse: () => oC.m,
-       ShaderMaterialParseFromFileAsync: () => oC.h,
-       ShaderMaterialParseFromSnippetAsync: () => oC.l
+   39467: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => tF,
+       f: () => WF,
+       j: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L13-L14` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L10-L70) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L13-L14)

```diff
-     var oC = lC(43001);
-     (0, oC.b)()
+     const HF = 1024,
+       oF = 16,
+       vF = 36e4;
+     class WF {
+       constructor(FF) {
+         this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let FF = 0; FF < this.boneCount; FF++)
+           if (0 !== this.touched[FF])
+             for (let jF = 3 * FF; jF < 3 * FF + 3; jF++) {
+               const FF = this.rotation[jF],
+                 pF = this.position[jF],
+                 WF = this.scale[jF];
+               FF >= -36e4 && FF <= vF || (this.rotation[jF] = KF(FF, vF)), pF >= -1024 && pF <= HF || (this.position[jF] = KF(pF, HF)), WF >= -oF && WF <= oF || (this.scale[jF] = KF(WF, oF, 1))
+             }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L16` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L72) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L16)

```diff
-   39847: (CC, DC, lC) => {
+   39464: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L18` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L74-L75) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L18)

```diff
-       c: () => aC
+       c: () => KF,
+       e: () => tF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L20` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L77-L90) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L20)

```diff
-     var oC = lC(39854);
+     var HF = pF(39459),
+       oF = pF(362),
+       vF = pF(2197),
+       WF = pF(39467);
+ 
+     function tF(FF) {
+       if ("rv" in FF) return XF.createAnimationScript(FF);
+       return new CF(FF).createAnimationScript()
+     }
+ 
+     function KF(FF, jF, pF, oF) {
+       const vF = FF.rv <= 0 ? 1 : jF + pF * Math.max(0, oF) / FF.rv;
+       return FF.kv === HF.l.LoopOnLastFrame ? vF % 1 : FF.kv === HF.l.NoLoop && vF >= 1 ? null : Math.min(1, vF)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L22` → after: `L92-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L92-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L92-L135) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L22)

```diff
-       static GetPlanes(CC) {
+       createAnimationScript(FF) {
+         const {
+           rv: jF,
+           loop: pF,
+           Pv: HF
+         } = FF;
+         return {
+           rv: Math.round(jF),
+           kv: this.createLoopMode(null !== pF && void 0 !== pF && pF),
+           Pv: this.createNodeSkeletonAnimationScript(null !== HF && void 0 !== HF ? HF : null)
+         }
+       }
+       createLoopMode(FF) {
+         switch (FF) {
+           case !1:
+             return HF.l.NoLoop;
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L24-L59` → after: `L137-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L137-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L137-L370) · [Before (L24-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L24-L59)

```diff
-         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
-         return aC.GetPlanesToRef(CC, DC), DC
-       }
-       static GetNearPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
-       }
-       static GetFarPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
-       }
-       static GetLeftPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
-       }
-       static GetRightPlaneToRef(CC, DC) {
- ... (20 more removed lines; see GitHub link above)
+         for (const zF of FF) {
+           const FF = zF[jF];
+           if (FF) {
+             const jF = this.createAnimationFrameWithoutPrecomputes(zF.timeFraction, FF, HF);
+             qF(jF) && oF.push(jF)
+           }
+         }
+         const vF = [];
+         for (let zF = 0; zF < oF.length; zF++) {
+           var WF, tF, KF;
+           const FF = oF[zF],
+             jF = null !== (WF = oF[zF - 1]) && void 0 !== WF ? WF : FF,
+             HF = null !== (tF = oF[zF + 1]) && void 0 !== tF ? tF : FF,
+             CF = null !== (KF = oF[zF + 2]) && void 0 !== KF ? KF : HF;
+           vF.push({
+             ...FF,
+ ... (218 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L61` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L372) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L61)

```diff
-   39854: (CC, DC, lC) => {
+   39459: (FF, jF, pF) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L63` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L374-L377) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L63)

```diff
-       c: () => aC
+       d: () => WF,
+       f: () => vF,
+       j: () => HF,
+       l: () => oF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L65-L269` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/280.js#L379-L390) · [Before (L65-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/280.js#L65-L269)

```diff
-     var oC = lC(39144);
-     class aC {
-       constructor(CC, DC, lC, aC) {
-         this.normal = new oC.k(CC, DC, lC), this.d = aC
-       }
-       OaC() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let CC = this.normal.getHashCode();
- ... (189 more removed lines; see GitHub link above)
+     let HF = function(FF) {
+         return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
+       }({}),
+       oF = function(FF) {
+         return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
+       }({}),
+       vF = function(FF) {
+         return FF[FF.Movement = 0] = "Movement", FF[FF.Action = 1] = "Action", FF[FF.Emote = 2] = "Emote", FF[FF.Custom = 3] = "Custom", FF
+       }({}),
+       WF = function(FF) {
+         return FF[FF.Start = 0] = "Start", FF[FF.Stop = 1] = "Stop", FF
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   40582: (CC, DC, lC) => {
+   39503: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       c: () => AC
+       Color3: () => HF.e,
+       b: () => HF.h
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L17839` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/281.js#L9-L10) · [Before (L8-L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L17839)

```diff
-     var oC = lC(40585);
-     const aC = [0, 0, 0];
-     class PC {
-       constructor(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
-         this.pool = CC, this.origin = DC, this.count = 0, this.free = []
-       }
-       take() {
-         var CC;
-         const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
-         return DC >= this.pool.mc && this.pool.grow(Math.max(2 * this.pool.mc, DC + 1)), this.hide(DC), DC
-       }
-       release(CC) {
-         this.hide(CC), this.free.push(CC)
-       }
-       write(CC, DC, lC, aC) {
- ... (17816 more removed lines; see GitHub link above)
+     var HF = pF(39509);
+     (0, HF.j)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   54173: (CC, DC, lC) => {
+   65714: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L6)

```diff
-       PostMatchPodium: () => XC
+       DEVTOOLS_SHADERS: () => vF,
+       registerDevtoolsShader: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L72` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L32) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L72)

```diff
-     var oC = lC(81),
-       aC = lC(1214),
-       PC = lC.n(aC),
-       AC = lC(35897),
-       KC = lC(54180),
-       LC = lC(54183),
-       vC = lC(2256),
-       bC = lC(2186),
-       cC = lC(1312),
-       hC = lC(38764),
-       kC = lC(1431);
-     const QC = [1, 0, 2],
-       rC = [.26, .17, .1],
-       yC = [.78, .7, .7];
- 
-     function iC(CC) {
- ... (49 more removed lines; see GitHub link above)
+     var HF = pF(42669),
+       oF = pF(39526);
+     const vF = {
+       devtoolsNormal: function(FF) {
+         return {
+           vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.e)(FF,"normal","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,oF.yb)(FF,"world","mat4")}\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,oF.y)(FF,"vec3","normalColor",`abs(${(0,oF.N)(FF,"vNormal")})`)}\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(FF) {
+         return {
+           vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${(0,oF.g)(FF)} = ${(0,oF.Ab)(FF,"worldViewProjection")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(FF) {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L74-L104` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L34-L37) · [Before (L74-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L74-L104)

```diff
-         t: AC
-       } = (0, cC.E)(), KC = (0, hC.k)(lC, oC);
-       return (0, kC.jsx)("div", {
-         className: PC()("PostMatchPodiumStep", `Place-${aC+1}`, {
-           IsLocal: oC.isLocal
-         }),
-         style: {
-           "--stepHeight": .151 + rC[aC],
-           "--teamColour": null !== (DC = oC.colour) && void 0 !== DC ? DC : void 0
-         },
-         children: (0, kC.jsxs)("div", {
-           className: "PostMatchPodiumBlock",
-           children: [(0, kC.jsx)("span", {
-             className: "PostMatchPodiumPlace FullyFancyText",
-             children: aC + 1
-           }), (0, kC.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+         vertex: pF,
+         fragment: oF
+       } = vF[FF](jF), WF = HF.c.GetShadersStore(jF);
+       WF[`${FF}VertexShader`] = pF, WF[`${FF}FragmentShader`] = oF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L107` → after: `L40-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L40-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L40-L265) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L107)

```diff
-   54183: (CC, DC, lC) => {
+   39526: (FF, jF, pF) => {
+     pF.d(jF, {
+       $: () => BF,
+       A: () => LF,
+       Ab: () => MF,
+       Db: () => ZF,
+       E: () => vF,
+       Eb: () => RF,
+       F: () => aF,
+       Fb: () => QF,
+       Hb: () => mF,
+       I: () => fF,
+       M: () => DF,
+       N: () => IF,
+       R: () => TF,
+       U: () => dF,
+ ... (210 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L111-L205` → after: `L269-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/282.js#L269-L280) · [Before (L111-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/282.js#L111-L205)

```diff
-     var oC = lC(81),
-       aC = lC(4038);
- 
-     function PC(CC, DC, lC) {
-       const PC = (0, oC.useRef)(null),
-         {
-           width: AC,
-           height: KC
-         } = (0, aC.e)(CC);
-       (0, oC.useEffect)((() => {
-         const lC = DC(CC.current);
-         return PC.current = lC, () => {
-           lC.close(), PC.current = null
-         }
-       }), [CC, DC]), (0, oC.useEffect)((() => {
-         AC <= 0 || KC <= 0 || PC.current.resize(AC, KC)
- ... (79 more removed lines; see GitHub link above)
+     class HF {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersRepository : HF.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersStore : HF.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.IncludesShadersStore : HF.IncludesShadersStoreWGSL
+       }
+     }
+     HF.ShadersRepository = "src/Shaders/", HF.ShadersStore = {}, HF.IncludesShadersStore = {}, HF.ShadersRepositoryWGSL = "src/ShadersWGSL/", HF.ShadersStoreWGSL = {}, HF.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L73` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L73)

```diff
-   41870: (CC, DC, lC) => {
-     CC.exports = aC;
-     var oC = lC(393);
- 
-     function aC(CC, DC) {
-       if (!(this instanceof aC)) return new aC(CC, DC);
-       var lC = oC.create();
-       oC.add(lC, CC, DC), this.base = oC.min(oC.create(), CC, lC), this.vec = oC.clone(DC), this.max = oC.max(oC.create(), CC, lC), this.mag = oC.length(this.vec)
-     }
-     var PC = aC.prototype;
-     PC.width = function() {
-       return this.vec[0]
-     }, PC.height = function() {
-       return this.vec[1]
-     }, PC.depth = function() {
-       return this.vec[2]
- ... (54 more removed lines; see GitHub link above)
+   43673: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L75-L76` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L6) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L75-L76)

```diff
-       e: () => KC,
-       g: () => PC
+       noaDevTools: () => qF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L78-L79` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L12) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L78-L79)

```diff
-     var oC = lC(3009);
-     let aC = null;
+     var HF = pF(39757),
+       oF = pF(39742),
+       vF = pF(2511),
+       WF = pF(2007),
+       tF = pF(43602);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L82-L143` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L15-L19) · [Before (L82-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L82-L143)

```diff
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
-           dy: 0,
-           OlC: 0,
-           VlC: 0,
-           HlC: 0
- ... (46 more removed lines; see GitHub link above)
+       const {
+         mq: jF
+       } = FF, pF = jF.engine, HF = {
+         width: pF.getRenderWidth(),
+         height: pF.getRenderHeight()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L145-L165` → after: `L21-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L21-L38) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L145-L165)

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
- ... (5 more removed lines; see GitHub link above)
+       return {
+         canvas: pF.getRenderingCanvas(),
+         maxTextureSize: pF.getCaps().maxTextureSize,
+         Oq: () => !FF.Iq,
+         resize: (FF, jF) => {
+           pF.setSize(FF, jF)
+         },
+         restoreSize: () => {
+           pF.setSize(HF.width, HF.height), jF.resize()
+         },
+         onFrameDrawn: pF => {
+           const HF = () => {
+             jF.JY && pF()
+           };
+           return FF.on("afterRender", HF), () => {
+             FF.off("afterRender", HF)
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L170-L179` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L44-L72) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L170-L179)

```diff
-       for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
-     }
- 
-     function yC(CC, DC, lC) {
-       if (!CC.ignoreEvent(lC)) try {
-         uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
-       } finally {
-         SC(lC.code, DC, CC, lC)
-       }
-     }
+       let {
+         width: zF,
+         height: CF,
+         colouring: qF
+       } = jF;
+       const gF = "normals" === qF,
+         iF = "depth" === qF;
+       return new Promise((jF => {
+         try {
+           const lF = (0, vF.g)();
+           if (lF.mq.Zs) return "screenshot" !== FF || null !== qF ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void jF()) : void(0, tF.f)(KF(lF), zF, CF).finally(jF);
+           const sF = lF.mq.engine,
+             ZF = lF.mq.TE(),
+             yF = zF,
+             JF = CF;
+           Promise.all([Promise.all([pF.e(302), pF.e(303), pF.e(279)]).then((() => pF(65687))), Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(304), pF.e(307), pF.e(645), pF.e(284)]).then((() => pF(65694))), Promise.all([pF.e(278), pF.e(277), pF.e(302), p … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L181-L186` → after: `L74-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L74-L80) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L181-L186)

```diff
-     function iC(CC, DC, lC) {
-       if (!CC.ignoreEvent(lC)) try {
-         uC(CC, lC)
-       } finally {
-         ! function(CC, DC, lC) {
-           if ("pointerId" in lC)
+             function OF() {
+               var FF;
+               hF && (hF = !1, (0, HF.f)(ZF.meshes, !1)), null === (FF = bF) || void 0 === FF || FF(), bF = null, DF.forEach((FF => {
+                 const jF = RF.get(FF);
+                 jF && (FF.material = jF)
+               }))
+             }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L188-L189` → after: `L82-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L82-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L82-L145) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L188-L189)

```diff
-               if (null !== CC._touches.currID) return;
-               CC._touches.currID = lC.pointerId
+               const FF = [],
+                 jF = [];
+               DF.forEach((pF => {
+                 const HF = pF.name.toLowerCase(),
+                   oF = pF.KU().boundingBox.center,
+                   vF = ZF.activeCamera.position.subtract(oF).length();
+                 HF.includes("sky") || HF.includes("background") || HF.includes("environment") || vF > 1e3 ? jF.push(pF) : FF.push(pF)
+               })), qF("devtoolsNormal", lF);
+               const pF = new KF("normalMaterial", ZF, "devtoolsNormal", {
+                 attributes: ["position", "normal"],
+                 uniforms: ["worldViewProjection", "world"],
+                 shaderLanguage: lF
+               });
+               qF("devtoolsWhite", lF);
+               const HF = new KF("whiteMaterial", ZF, "devtoolsWhite", {
+                 attributes: ["position"],
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L191-L196` → after: `L147-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L147-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L147-L229) · [Before (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L191-L196)

```diff
-               if (CC._touches.currID !== lC.pointerId) return;
-               CC._touches.currID = null
-             } var oC = "button" in lC ? lC.button + 1 : 1;
-           SC("Mouse" + oC, DC, CC, lC)
-         }(CC, DC, lC)
-       }
+               let FF = "CZ";
+               gF ? FF = "scene-normals" : iF && (FF = "scene-depth"), gF || iF ? setTimeout((() => {
+                 (async function() {
+                   const {
+                     StandardMaterial: FF
+                   } = await Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(309), pF.e(285)]).then((() => pF(43050))), {
+                     Color3: jF
+                   } = await Promise.all([pF.e(278), pF.e(281)]).then((() => pF(39503))), HF = [], oF = [];
+                   if (DF.forEach((FF => {
+                       const jF = FF.name.toLowerCase(),
+                         pF = FF.KU().boundingBox.center,
+                         vF = ZF.activeCamera.position.subtract(pF).length();
+                       jF.includes("sky") || jF.includes("background") || jF.includes("environment") || vF > 1e3 ? oF.push(FF) : HF.push(FF)
+                     })), gF) HF.forEach(((pF, HF) => {
+                     const oF = pF.getVerticesData("normal");
+                     if (oF) {
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L198-L212` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L231-L233) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L198-L212)

```diff
- 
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
+     const qF = new class {
+       constructor() {
+         this.tools = zF.ALL_DEV_TOOLS
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L214-L228` → after: `L235-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L235-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L235-L250) · [Before (L214-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L214-L228)

```diff
-       CC.mN.dx += lC, CC.mN.dy += oC
-     }
- 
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
+       downloadScene(FF, jF) {
+         return CF(FF, jF)
+       }
+       async setAmbientLightIntensity(FF) {
+         const {
+           Color3: jF
+         } = await Promise.all([pF.e(278), pF.e(281)]).then((() => pF(39503)));
+         (0, vF.g)().mq.TE().ambientColor = jF.FromArray([FF, FF, FF])
+       }
+       capturePhoto(FF, jF, pF) {
+         return function(FF, jF, pF, HF) {
+           return (0, tF.e)(KF(FF), jF, pF, HF)
+         }((0, vF.g)(), FF, jF, pF)
+       }
+       snapshotNextFrame() {
+         return (0, tF.j)(KF((0, vF.g)()))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L251-L253` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L265-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L265-L286) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L251-L253)

```diff
-     function wC(CC, DC) {
-       for (var lC in CC._modifiersHeldThroughBlur = {}, xC) CC._keyStates[lC] && (CC._modifiersHeldThroughBlur[lC] = !0);
-       DC && DC.isTrusted && function() {
+     function tF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: tF = 1,
+         type: KF = "image/png",
+         quality: zF
+       } = HF;
+       return FF.Oq() ? WF ? Promise.reject(new Error("A screenshot is already being taken")) : (WF = !0, new Promise(((HF, CF) => {
+         let qF, gF = 2,
+           iF = null;
+         const lF = () => {
+           var jF;
+           WF = !1, null === (jF = iF) || void 0 === jF || jF(), clearTimeout(qF);
+           try {
+             FF.restoreSize()
+           } catch (pF) {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L255` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L288-L297) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L255)

```diff
-           return window.self !== window.top
+           const HF = function(FF, jF, pF) {
+             const HF = Math.max(1, FF),
+               vF = Math.max(1, jF),
+               WF = Math.min(1, pF / Math.max(HF, vF), Math.sqrt(oF / (HF * vF)));
+             return {
+               width: Math.max(1, Math.floor(HF * WF)),
+               height: Math.max(1, Math.floor(vF * WF))
+             }
+           }(jF, pF, FF.maxTextureSize);
+           FF.resize(HF.width, HF.height, tF * HF.width / Math.max(1, jF))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L257` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L299) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L257)

```diff
-           return !0
+           return lF(), void CF(sF)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L259-L268` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L301-L330) · [Before (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L259-L268)

```diff
-       }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
-       }), 0))
-     }
- 
-     function uC(CC, DC) {
-       var lC = CC._modifiersHeldThroughBlur;
-       if (lC && DC.isTrusted && document.hasFocus())
-         for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
+         iF = FF.onFrameDrawn((() => {
+           if (gF--, gF > 0) return;
+           const {
+             canvas: jF
+           } = FF, pF = {
+             width: jF.width,
+             height: jF.height
+           };
+           try {
+             "toBlob" in jF ? jF.toBlob((FF => {
+               FF ? HF({
+                 blob: FF,
+                 ...pF
+               }) : CF(new Error("The canvas gave no image"))
+             }), KF, zF) : jF.convertToBlob({
+               type: KF,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L271-L278` → after: `L333-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L333-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L333-L344) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L271-L278)

```diff
-     function jC(CC, DC) {
-       const lC = {
-           code: DC,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         oC = aC;
-       aC = lC;
+     function KF(FF) {
+       return FF.Oq() ? new Promise(((jF, pF) => {
+         let HF;
+         const oF = FF.onFrameDrawn((() => {
+           oF(), clearTimeout(HF), createImageBitmap(FF.canvas).then(jF, pF)
+         }));
+         HF = setTimeout((() => {
+           oF(), pF(new Error("No frame was drawn to take"))
+         }), vF)
+       })) : Promise.reject(new Error("No game is drawing"))
+     }
+     async function zF(FF, jF, pF) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L282` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L346-L349) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L280-L282)

```diff
-         SC(DC, !1, CC, lC)
-       } finally {
-         aC = oC
+         const oF = await tF(FF, jF, pF);
+         (0, HF.d)(oF.blob, `bloxd-screenshot-${oF.width}x${oF.height}-${Date.now()}.png`)
+       } catch (oF) {
+         console.error("Error taking screenshot:", oF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L309` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L353) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L309)

```diff
-   41850: (CC, DC, lC) => {
+   39757: (FF, jF, pF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L311` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L355-L357) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L311)

```diff
-       c: () => oC
+       c: () => zF,
+       f: () => tF,
+       h: () => WF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L313-L384` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L359-L361) · [Before (L313-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L313-L384)

```diff
-     class oC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.Tm = !1, this.qm = !1, this.Yy = 30, this.zW = 0, this.Jm = 100, this.ki = !1, this.fullscreen = !1, this.uE = function(CC) {}, this.Wm = function(CC, DC, lC) {}, this.sc = function() {}, this.aE = function() {}, this.lG = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(CC) {
-             if ("loading" === document.readyState) {
-               var DC = () => {
-                 document.removeEventListener("readystatechange", DC), CC()
-               };
-               document.addEventListener("readystatechange", DC)
-             } else setTimeout(CC, 0)
-           }((() => {
-             ! function(CC) {
-               var DC = CC._data,
-                 lC = DC.nowObject.now();
- ... (56 more removed lines; see GitHub link above)
+     var HF = pF(39753),
+       oF = pF(39761);
+     let vF = 0;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L386-L388` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L363-L367) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L386-L388)

```diff
-     function aC() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = CC, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     function WF(FF, jF) {
+       const pF = FF;
+       pF._noaFaceGroups = null !== jF && void 0 !== jF ? jF : null, pF._noaFaceEpoch = -1, pF._noaFaceMask = -1, pF._noaFaceCount = -1, pF._noaFaceMaterial = null;
+       const HF = FF.hY;
+       HF && 1 === HF.length && (HF[0].indexStart = 0, HF[0].indexCount = FF.getTotalIndices())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L393-L445` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L370-L372) · [Before (L393-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L393-L445)

```diff
-     function KC(CC) {
-       for (var DC = CC._data, lC = 1e3 / CC.Yy, oC = DC.nowObject.now() + AC, aC = 0; DC.nowObject.now() >= DC.lastTickStarted + lC && DC.nowObject.now() < oC && ++aC <= PC;) CC.uE(lC), DC.lastTickStarted += lC;
-       var KC = 5 * (lC + 5),
-         LC = DC.nowObject.now();
-       if (LC - DC.lastTickStarted > KC)
-         for (; LC >= DC.lastTickStarted + lC;) DC.lastTickStarted += lC
-     }
-   },
-   41104: (CC, DC, lC) => {
-     function oC(CC, DC, lC, oC, aC) {
-       var PC = {};
-       return Object.keys(oC).forEach((function(CC) {
-         PC[CC] = oC[CC]
-       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
-         return oC(CC, DC, lC) || lC
-       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
- ... (37 more removed lines; see GitHub link above)
+     function tF(FF, jF) {
+       if (jF) {
+         vF++;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L447-L465` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L374-L375) · [Before (L447-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L447-L465)

```diff
-           if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
-           if (vC.endsWith("Observable")) continue;
-           if (lC && -1 !== lC.indexOf(vC)) continue;
-           const KC = CC[vC],
-             bC = typeof KC;
-           if ("function" !== bC) try {
-             if ("object" === bC)
-               if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
-               else if (KC instanceof Array) {
-               if (DC[vC] = [], KC.length > 0)
-                 if ("object" == typeof KC[0])
-                   for (let CC = 0; CC < KC.length; CC++) {
-                     const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
-                   } else DC[vC] = KC.slice(0)
-             } else DC[vC] = aC(KC, DC, AC);
-             else DC[vC] = KC
- ... (3 more removed lines; see GitHub link above)
+           const FF = jF._noaFaceGroups;
+           FF && WF(jF, FF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L467` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L377) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L467)

```diff
-       }
+       } else vF = Math.max(0, vF - 1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L469-L483` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L379-L386) · [Before (L469-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L469-L483)

```diff
-   },
-   40844: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => aC,
-       f: () => PC,
-       j: () => AC,
-       n: () => KC
-     });
-     var oC = lC(39268);
-     class aC {
-       constructor(CC, DC, lC) {
-         this.gradient = CC, this.color1 = DC, this.color2 = lC
-       }
-       getColorToRef(CC) {
-         this.color2 ? oC.f.LerpToRef(this.color1, this.color2, Math.random(), CC) : CC.mF(this.color1)
+ 
+     function KF(FF, jF, pF) {
+       let oF = -1,
+         vF = 0;
+       for (let WF = 0; WF < HF.e; WF++) {
+         const pF = FF[WF],
+           tF = FF[WF + 1];
+         tF > pF && jF & 1 << HF.c[WF] && (oF < 0 && (oF = pF), vF = tF)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L488-L502` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L392-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L392-L409) · [Before (L488-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L488-L502)

```diff
-         this.gradient = CC, this.color = DC
-       }
-     }
-     class AC {
-       constructor(CC, DC, lC) {
-         this.gradient = CC, this.factor1 = DC, this.factor2 = lC
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
-     }
-     class KC {
-       static GetCurrentGradient(CC, DC, lC) {
-         if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
-         for (let aC = 0; aC < DC.length - 1; aC++) {
+         this.Jq = FF, this.engine = jF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(FF, jF) {
+         if (!jF) return;
+         const pF = jF.getProjectionMatrix().m,
+           WF = 0 === vF && 0 === pF[15],
+           tF = jF.globalPosition,
+           {
+             engine: zF
+           } = this,
+           CF = WF ? (0, oF.d)(pF, zF.getRenderWidth(), zF.getRenderHeight()) : 0;
+         tF.x === this.eyeX && tF.y === this.eyeY && tF.z === this.eyeZ && CF === this.focalPx && WF === this.culling || (this.epoch++, this.eyeX = tF.x, this.eyeY = tF.y, this.eyeZ = tF.z, this.focalPx = CF, this.culling = WF);
+         const {
+           epoch: qF,
+           range: gF
+         } = this, iF = this.Jq / 2, lF = iF * Math.sqrt(3), sF = FF.data, ZF = FF.length;
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L504-L506` → after: `L411-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L411-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L411-L432) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L504-L506)

```diff
-             PC = DC[aC + 1];
-           if (CC >= oC.gradient && CC <= PC.gradient) {
-             return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
+             jF = FF._noaFaceGroups;
+           if (jF && (FF._noaFaceEpoch !== qF || FF._noaFaceMaterial !== FF.material)) {
+             FF._noaFaceEpoch = qF, FF._noaFaceMaterial = FF.material;
+             const pF = FF.hY,
+               vF = pF && 1 === pF.length ? pF[0] : null;
+             let zF = -1;
+             if (WF && vF && (0, HF.u)(FF.material)) {
+               const pF = FF.position,
+                 HF = tF.x - pF.x,
+                 vF = tF.y - pF.y,
+                 WF = tF.z - pF.z,
+                 KF = HF - iF,
+                 qF = vF - iF,
+                 gF = WF - iF,
+                 sF = Math.sqrt(KF * KF + qF * qF + gF * gF) + lF;
+               zF = (0, oF.j)(jF, HF, vF, WF, (0, oF.e)(sF, CF))
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L509-L510` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L436) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L509-L510)

```diff
-         const oC = DC.length - 1;
-         lC(DC[oC], DC[oC], 1)
+         FF.length = yF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L514` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L440) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L514)

```diff
-   40814: (CC, DC, lC) => {
+   39742: (FF, jF, pF) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L516` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L442-L443) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L516)

```diff
-       c: () => oC
+       c: () => KF,
+       f: () => tF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L518-L567` → after: `L445-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L445-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L445-L468) · [Before (L518-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L518-L567)

```diff
-     class oC {
-       static _CheckLimit(CC, DC) {
-         let lC = oC._LogLimitOutputs[CC];
-         return lC ? lC.current++ : (lC = {
-           limit: DC,
-           current: 1
-         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
-       }
-       static _GenerateLimitMessage(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const lC = oC._LogLimitOutputs[CC];
-         if (!lC || !oC.MessageLimitReached) return;
-         const aC = this._Levels[DC];
-         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
-       }
-       static _AddLogEntry(CC) {
- ... (34 more removed lines; see GitHub link above)
+     const HF = new WeakSet;
+     let oF = 0;
+     const vF = new Set;
+ 
+     function WF(FF, jF) {
+       FF._data = jF
+     }
+ 
+     function tF(FF) {
+       var jF, pF;
+       (null !== (jF = null === (pF = FF.getBuffer()) || void 0 === pF ? void 0 : pF.Nq) && void 0 !== jF ? jF : 0) > 0 && (HF.add(FF), 0 === oF ? WF(FF, null) : vF.add(FF))
+     }
+ 
+     function KF(FF) {
+       oF++;
+       for (const pF of function(FF) {
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L571-L583` → after: `L480-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L480-L487) · [Before (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L571-L583)

```diff
-     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
+ 
+     function zF(FF) {
+       const jF = FF.getBuffer();
+       if (!jF || !(jF.Nq > 0)) return;
+       const pF = FF._engine,
+         HF = new Uint8Array(jF.Nq);
+       pF.bindArrayBuffer(jF), pF._gl.getBufferSubData(pF._gl.ARRAY_BUFFER, 0, HF), pF._resetVertexBufferBinding(), WF(FF, HF)
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L585` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L489) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L585)

```diff
-   40851: (CC, DC, lC) => {
+   39753: (FF, jF, pF) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L587` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L491-L497) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L587)

```diff
-       b: () => AC
+       c: () => WF,
+       e: () => vF,
+       f: () => KF,
+       j: () => HF,
+       m: () => tF,
+       q: () => oF,
+       u: () => zF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L589-L632` → after: `L499-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L513) · [Before (L589-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L589-L632)

```diff
-     var oC = lC(39144),
-       aC = lC(39177),
-       PC = lC(40806);
-     class AC {
-       constructor() {
-         this.direction1 = new oC.k(0, 1, 0), this.direction2 = new oC.k(0, 1, 0), this.minEmitBox = new oC.k(-.5, -.5, -.5), this.maxEmitBox = new oC.k(.5, .5, .5)
-       }
-       startDirectionFunction(CC, DC, lC, PC) {
-         const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
-           KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
-           LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
-         if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
-         oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
-       }
-       startPositionFunction(CC, DC, lC, PC) {
-         const AC = (0, aC.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     const HF = 6,
+       oF = [0, 2, 4, 1, 3, 5, 0, 2],
+       vF = 6,
+       WF = [1, 0, 3, 2, 5, 4];
+     for (let CF = vF; CF < oF.length; CF++)
+       if (oF[CF] !== oF[CF - vF]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const tF = oF.length + 1,
+       KF = (() => {
+         const FF = [];
+         for (let jF = 0; jF < vF; jF++) FF[oF[jF]] = jF;
+         return FF
+       })();
+ 
+     function zF(FF) {
+       return !!FF && FF.backFaceCulling && (0 === FF.transparencyMode || 1 === FF.transparencyMode)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L635` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L516) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L635)

```diff
-   40797: (CC, DC, lC) => {
+   39761: (FF, jF, pF) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L638` → after: `L519-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L519-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L519-L522) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L638)

```diff
-       e: () => AC
+       e: () => KF,
+       f: () => CF,
+       j: () => zF,
+       l: () => lF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L640-L688` → after: `L524-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L524-L531) · [Before (L640-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L640-L688)

```diff
-     var oC = lC(39144),
-       aC = lC(39177),
-       PC = lC(40806);
-     class AC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = CC, this.height = DC, this.radiusRange = lC, this.directionRandomizer = aC, this._tempVector = oC.k.Zero()
-       }
-       startDirectionFunction(CC, DC, lC, PC, AC) {
-         lC.position.subtractToRef(CC.getTranslation(), this._tempVector), this._tempVector.normalize(), oC.k.TransformNormalToRef(this._tempVector, AC, this._tempVector);
-         const KC = (0, aC.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let LC = Math.atan2(this._tempVector.x, this._tempVector.z);
-         LC += (0, aC.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KC, this._tempVector.x = Math.sin(LC), this._tempVector.z = Math.cos(LC), this._tempVector.normalize(), PC ? DC.mF(this._tempVector) : oC.k.TransformNormalFromFloatsToRef … [truncated]
- ... (33 more removed lines; see GitHub link above)
+     var HF = pF(39753);
+     const oF = 1 / 16,
+       vF = 1 / 64,
+       WF = 2048;
+     HF.j;
+ 
+     function tF(FF, jF, pF) {
+       return Math.min(Math.abs(FF[0] * jF), Math.abs(FF[5] * pF)) / 2
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L690-L727` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L533-L535) · [Before (L690-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L690-L727)

```diff
-     class KC extends AC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oC.k(0, 1, 0),
-           PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new oC.k(0, 1, 0);
-         super(CC, DC, lC), this.direction1 = aC, this.direction2 = PC
-       }
-       startDirectionFunction(CC, DC, lC, PC) {
-         const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
-           KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
-           LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
-         PC ? DC.ZDC(AC, KC, LC) : oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
-       }
-       clone() {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function KF(FF, jF) {
+       return oF + vF * FF * FF / jF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L729-L776` → after: `L537-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L537-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L537-L557) · [Before (L729-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L729-L776)

```diff
-   },
-   40921: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => cC
-     });
-     const oC = .5 * (Math.sqrt(3) - 1),
-       aC = (3 - Math.sqrt(3)) / 6,
-       PC = 1 / 3,
-       AC = 1 / 6,
-       KC = (Math.sqrt(5) - 1) / 4,
-       LC = (5 - Math.sqrt(5)) / 20,
-       vC = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       bC = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const cC = class {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
- ... (32 more removed lines; see GitHub link above)
+ 
+     function zF(FF, jF, pF, oF, vF) {
+       const WF = HF.m;
+       return CF(FF[WF], FF[WF + 1], FF[WF + 2], FF[WF + 3], FF[WF + 4], FF[WF + 5], jF, pF, oF, vF)
+     }
+ 
+     function CF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
+       return (WF <= FF - zF ? 0 : 1) | (WF >= jF + zF ? 0 : 2) | (tF <= pF - zF ? 0 : 4) | (tF >= HF + zF ? 0 : 8) | (KF <= oF - zF ? 0 : 16) | (KF >= vF + zF ? 0 : 32)
+     }
+     const qF = (() => {
+         const FF = [];
+         for (let jF = 0; jF < HF.q.length; jF++) {
+           let pF = 0;
+           for (let oF = jF + 1; oF <= HF.q.length; oF++) {
+             const vF = 1 << HF.q[oF - 1];
+             if (pF & vF) break;
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L857-L952` → after: `L560-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L560-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/283.js#L560-L603) · [Before (L857-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/283.js#L857-L952)

```diff
-         let OC = .6 - ZC * ZC - UC * UC - TC * TC;
-         if (OC < 0) bC = 0;
-         else {
-           const CC = 3 * oC[eC + wC + aC[qC + uC + aC[tC + jC]]];
-           OC *= OC, bC = OC * OC * (vC[CC] * ZC + vC[CC + 1] * UC + vC[CC + 2] * TC)
-         }
-         let VC = .6 - dC * dC - MC * MC - IC * IC;
-         if (VC < 0) cC = 0;
-         else {
-           const CC = 3 * oC[eC + 1 + aC[qC + 1 + aC[tC + 1]]];
-           VC *= VC, cC = VC * VC * (vC[CC] * dC + vC[CC + 1] * MC + vC[CC + 2] * IC)
-         }
-         return 32 * (KC + LC + bC + cC)
-       }
-       noise4D(CC, DC, lC, oC) {
-         const aC = this.perm;
- ... (80 more removed lines; see GitHub link above)
+         return FF
+       })(),
+       gF = [];
+ 
+     function iF(FF, jF) {
+       const pF = HF.f[jF];
+       return FF[pF + 1] - FF[pF]
+     }
+ 
+     function lF(FF, jF, pF) {
+       let oF = 0;
+       for (let WF = 0; WF < HF.j; WF++) iF(FF, WF) > 0 && (oF |= 1 << WF);
+       if (0 === (jF &= oF)) return 0;
+       if (jF === oF) return pF[0] = 0, pF[1] = FF[HF.e], 1;
+       let vF = null,
+         tF = 1 / 0;
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [284, 285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   54449: (CC, DC, lC) => {
+   43039: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L100) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L6)

```diff
-       d: () => PC
+       b: () => CF,
+       f: () => gF
+     });
+     var HF = pF(42813),
+       oF = pF(42815),
+       vF = pF(39410),
+       WF = pF(39509),
+       tF = pF(43046),
+       KF = pF(43015),
+       zF = pF(39443);
+     let CF = (() => {
+         var FF;
+         let jF, pF, KF = tF.d,
+           zF = [],
+           CF = [],
+           qF = [],
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L9` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L102) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L9)

```diff
-     var oC = lC(42669),
-       aC = lC(54458);
+     var HF = pF(40074);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L11-L13` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L104-L107) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L11-L13)

```diff
-       constructor(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = lC, this.OKC = [], this._maxBlockCapacity = DC || 64, this._selectionContent = new oC.c(1024), this._creationFunc = CC
+       static GetPlanes(FF) {
+         const jF = [];
+         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
+         return oF.GetPlanesToRef(FF, jF), jF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L15-L16` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L109-L111) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L15-L16)

```diff
-       update(CC, DC, lC) {
-         aC.b._CreateBlocks(CC, DC, lC, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       static GetNearPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L18-L21` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L113-L115) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L18-L21)

```diff
-       taC(CC) {
-         for (let DC = 0; DC < this.blocks.length; DC++) {
-           this.blocks[DC].addEntry(CC)
-         }
+       static GetFarPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L23-L26` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L117-L119) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L23-L26)

```diff
-       jH(CC) {
-         for (let DC = 0; DC < this.blocks.length; DC++) {
-           this.blocks[DC].removeEntry(CC)
-         }
+       static GetLeftPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L28-L33` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L121-L123) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L28-L33)

```diff
-       select(CC, DC) {
-         this._selectionContent.reset();
-         for (let lC = 0; lC < this.blocks.length; lC++) {
-           this.blocks[lC].select(CC, this._selectionContent, DC)
-         }
-         return DC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
+       static GetRightPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L35-L40` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L125-L127) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L35-L40)

```diff
-       intersects(CC, DC, lC) {
-         this._selectionContent.reset();
-         for (let oC = 0; oC < this.blocks.length; oC++) {
-           this.blocks[oC].intersects(CC, DC, this._selectionContent, lC)
-         }
-         return lC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
+       static GetTopPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L42-L47` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L129-L139) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L42-L47)

```diff
-       intersectsRay(CC) {
-         this._selectionContent.reset();
-         for (let DC = 0; DC < this.blocks.length; DC++) {
-           this.blocks[DC].intersectsRay(CC, this._selectionContent)
-         }
-         return this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
+       static GetBottomPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
+       }
+       static GetPlanesToRef(FF, jF) {
+         oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
+       }
+       static IsPointInFrustum(FF, jF) {
+         for (let pF = 0; pF < 6; pF++)
+           if (jF[pF].dotCoordinate(FF) < 0) return !1;
+         return !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L57` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L143) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L57)

```diff
-   54458: (CC, DC, lC) => {
+   40074: (FF, jF, pF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L59` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L145) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L59)

```diff
-       b: () => PC
+       d: () => oF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L61-L62` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L147) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L61-L62)

```diff
-     var oC = lC(39144),
-       aC = lC(42858);
+     var HF = pF(39410);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L64-L65` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L149-L150) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L64-L65)

```diff
-       constructor(CC, DC, lC, oC, aC, PC) {
-         this.entries = [], this.VKC = new Array, this._capacity = lC, this._depth = oC, this._maxDepth = aC, this._creationFunc = PC, this._minPoint = CC, this._maxPoint = DC, this.VKC.push(CC.clone()), this.VKC.push(DC.clone()), this.VKC.push(CC.clone()), this.VKC[2].x = DC.x, t … [truncated]
+       constructor(FF, jF, pF, oF) {
+         this.normal = new HF.q(FF, jF, pF), this.d = oF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L67-L68` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L152-L153) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L67-L68)

```diff
-       get mc() {
-         return this._capacity
+       RvF() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L70-L71` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L155-L156) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L70-L71)

```diff
-       get MKC() {
-         return this._minPoint
+       clone() {
+         return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L73-L74` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L158-L159) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L73-L74)

```diff
-       get dKC() {
-         return this._maxPoint
+       getClassName() {
+         return "Plane"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L76-L80` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L161-L163) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L76-L80)

```diff
-       addEntry(CC) {
-         if (this.blocks)
-           for (let DC = 0; DC < this.blocks.length; DC++) {
-             this.blocks[DC].addEntry(CC)
-           } else this._creationFunc(CC, this), this.entries.length > this.mc && this._depth < this._maxDepth && this.createInnerBlocks()
+       getHashCode() {
+         let FF = this.normal.getHashCode();
+         return FF = 397 * FF ^ this.d, FF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L82-L90` → after: `L165-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L165-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L165-L199) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L82-L90)

```diff
-       removeEntry(CC) {
-         if (this.blocks) {
-           for (let DC = 0; DC < this.blocks.length; DC++) {
-             this.blocks[DC].removeEntry(CC)
-           }
-           return
-         }
-         const DC = this.entries.indexOf(CC);
-         DC > -1 && this.entries.splice(DC, 1)
+       normalize() {
+         const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let jF = 0;
+         return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
+       }
+       transform(FF) {
+         const jF = oF._TmpMatrix;
+         FF.invertToRef(jF);
+         const pF = jF.m,
+           HF = this.normal.x,
+           vF = this.normal.y,
+           WF = this.normal.z,
+           tF = this.d,
+           KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
+           zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
+           CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L92-L96` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L201-L202) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L92-L96)

```diff
-       addEntries(CC) {
-         for (let DC = 0; DC < CC.length; DC++) {
-           const lC = CC[DC];
-           this.addEntry(lC)
-         }
+       isFrontFacingTo(FF, jF) {
+         return HF.q.Dot(this.normal, FF) <= jF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L98-L107` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L204-L205) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L98-L107)

```diff
-       select(CC, DC, lC) {
-         if (aC.e.IsInFrustum(this.VKC, CC)) {
-           if (this.blocks) {
-             for (let oC = 0; oC < this.blocks.length; oC++) {
-               this.blocks[oC].select(CC, DC, lC)
-             }
-             return
-           }
-           lC ? DC.concat(this.entries) : DC.concatWithNoDuplicate(this.entries)
-         }
+       signedDistanceTo(FF) {
+         return HF.q.Dot(FF, this.normal) + this.d
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L109-L118` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L207-L208) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L109-L118)

```diff
-       intersects(CC, DC, lC, oC) {
-         if (aC.e.IntersectsSphere(this._minPoint, this._maxPoint, CC, DC)) {
-           if (this.blocks) {
-             for (let aC = 0; aC < this.blocks.length; aC++) {
-               this.blocks[aC].intersects(CC, DC, lC, oC)
-             }
-             return
-           }
-           oC ? lC.concat(this.entries) : lC.concatWithNoDuplicate(this.entries)
-         }
+       static FromArray(FF) {
+         return new oF(FF[0], FF[1], FF[2], FF[3])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L120-L129` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L210-L212) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L120-L129)

```diff
-       intersectsRay(CC, DC) {
-         if (CC.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let lC = 0; lC < this.blocks.length; lC++) {
-               this.blocks[lC].intersectsRay(CC, DC)
-             }
-             return
-           }
-           DC.concatWithNoDuplicate(this.entries)
-         }
+       static FromPoints(FF, jF, pF) {
+         const HF = new oF(0, 0, 0, 0);
+         return HF.copyFromPoints(FF, jF, pF), HF
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L131-L132` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L214-L216) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L131-L132)

```diff
-       createInnerBlocks() {
-         PC._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       static FromPositionAndNormal(FF, jF) {
+         const pF = new oF(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(FF, jF, pF)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L134-L144` → after: `L218-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L218-L223) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L134-L144)

```diff
-       static _CreateBlocks(CC, DC, lC, aC, AC, KC, LC, vC) {
-         LC.blocks = new Array;
-         const bC = new oC.k((DC.x - CC.x) / 2, (DC.y - CC.y) / 2, (DC.z - CC.z) / 2);
-         for (let oC = 0; oC < 2; oC++)
-           for (let DC = 0; DC < 2; DC++)
-             for (let cC = 0; cC < 2; cC++) {
-               const hC = CC.add(bC.multiplyByFloats(oC, DC, cC)),
-                 kC = CC.add(bC.multiplyByFloats(oC + 1, DC + 1, cC + 1)),
-                 QC = new PC(hC, kC, aC, AC + 1, KC, vC);
-               QC.addEntries(lC), LC.blocks.push(QC)
-             }
+       static FromPositionAndNormalToRef(FF, jF, pF) {
+         return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
+       }
+       static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
+         const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
+         return HF.q.Dot(pF, jF) + oF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L148` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L228) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L148)

```diff
-   54461: (CC, DC, lC) => {
+   40411: (FF, jF, pF) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L150` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L230) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L150)

```diff
-       d: () => bC
+       b: () => HF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L160-L172` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L233-L234) · [Before (L160-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L160-L172)

```diff
-       constructor(CC) {
-         this.name = KC.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new AC.x(aC.k.Zero(), new aC.k(1, 1, 1)), (CC = CC || LC.b.LastCreatedScene) && (this.mr = CC, this.mr.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.mr.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.mr.onMeshRemovedObservable.add((CC => {
-           const DC = this.mr.selectionOctree;
-           if (void 0 !== DC && null !== DC) {
-             const lC = DC.OKC.indexOf(CC); - 1 !== lC && DC.OKC.splice(lC, 1)
-           }
-         })), this.mr.onMeshImportedObservable.add((CC => {
-           const DC = this.mr.selectionOctree;
-           void 0 !== DC && null !== DC && DC.taC(CC)
-         }))
+       constructor(FF, jF, pF, HF) {
+         this.x = FF, this.y = jF, this.width = pF, this.height = HF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L174-L175` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L236-L237) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L174-L175)

```diff
-       getActiveMeshCandidates() {
-         return this.mr.gKC?.select(this.mr.frustumPlanes) || this.mr._getDefaultMeshCandidates()
+       toGlobal(FF, jF) {
+         return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L177-L181` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L239-L240) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L177-L181)

```diff
-       getActiveSubMeshCandidates(CC) {
-         if (CC._submeshesOctree && CC.useOctreeForRenderingSelection) {
-           return CC._submeshesOctree.select(this.mr.frustumPlanes)
-         }
-         return this.mr._getDefaultSubMeshCandidates(CC)
+       toGlobalToRef(FF, jF, pF) {
+         return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L183-L188` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L242-L243) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L183-L188)

```diff
-       getIntersectingSubMeshCandidates(CC, DC) {
-         if (CC._submeshesOctree && CC.useOctreeForPicking) {
-           AC.x.TransformToRef(DC, CC.getWorldMatrix(), this._tempRay);
-           return CC._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.mr._getDefaultSubMeshCandidates(CC)
+       clone() {
+         return new HF(this.x, this.y, this.width, this.height)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L190-L193` → after: `L245-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L245-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L245-L285) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L190-L193)

```diff
-       getCollidingSubMeshCandidates(CC, DC) {
-         if (CC._submeshesOctree && CC.useOctreeForCollisions) {
-           const lC = DC._velocityWorldLength + Math.max(DC._radius.x, DC._radius.y, DC._radius.z);
-           return CC._submeshesOctree.intersects(DC._basePointWorld, lC)
+     }
+   },
+   41087: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => vF
+     });
+     var HF = pF(41093);
+     const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
+       ...FF
+     } : null : FF.clone(jF) : null;
+     class vF {
+       static DeepCopy(FF, jF, pF, vF) {
+         let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const tF = function(FF) {
+           const jF = [];
+           do {
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L200-L221` → after: `L289-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L289-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L289-L298) · [Before (L200-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L200-L221)

```diff
-     let cC = !1;
-     cC || (cC = !0, oC.e.prototype.createOrUpdateSelectionOctree = function() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         lC = this._getComponent(KC.d.NAME_OCTREE);
-       lC || (lC = new bC(this), this.saC(lC)), this.gKC || (this.gKC = new vC.d(vC.d.CreationFuncForMeshes, CC, DC));
-       const oC = this.getWorldExtends();
-       return this.gKC.update(oC.min, oC.max, this.meshes), this.gKC
-     }, Object.defineProperty(oC.e.prototype, "selectionOctree", {
-       get: function() {
-         return this.gKC
-       },
-       enumerable: !0,
-       configurable: !0
-     }), PC.c.prototype.createOrUpdateSubmeshesOctree = function() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
- ... (6 more removed lines; see GitHub link above)
+   },
+   40227: (FF, jF, pF) => {
+     function HF() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
+         const jF = 16 * Math.random() | 0;
+         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
+       }))
+     }
+     pF.d(jF, {
+       b: () => HF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L224` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L301) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L224)

```diff
-   54407: (CC, DC, lC) => {
+   41093: (FF, jF, pF) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L226-L235` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L303) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L226-L235)

```diff
-       d: () => ZC,
-       e: () => rC,
-       h: () => QC,
-       i: () => kC,
-       k: () => BC,
-       o: () => SC,
-       p: () => wC,
-       r: () => jC,
-       v: () => uC,
-       x: () => cC
+       e: () => HF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L249-L251` → after: `L425-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L425-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L425-L445) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L249-L251)

```diff
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC.c;
-         this.origin = CC, this.direction = DC, this.length = lC, this.epsilon = aC
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           oF = arguments.length > 3 ? arguments[3] : void 0,
+           vF = arguments.length > 4 ? arguments[4] : void 0,
+           WF = arguments.length > 5 ? arguments[5] : void 0,
+           tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const KF = {
+           uniforms: CF.Uniforms,
+           size: "number" === typeof jF ? jF : void 0,
+           camera: pF,
+           samplingMode: oF || HF.g.BILINEAR_SAMPLINGMODE,
+           engine: vF,
+           reusable: WF,
+           textureType: tF,
+           ...jF
+         };
+         super(FF, CF.FragmentUrl, {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L253-L254` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L447-L448) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L253-L254)

```diff
-       clone() {
-         return new cC(this.origin.clone(), this.direction.clone(), this.length)
+       static _Parse(FF, jF, pF, HF) {
+         return WF.b.Parse((() => new qF(FF.name, FF.options, jF, FF.renderTargetSamplingMode, pF.Gl(), FF.reusable)), FF, pF, HF)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L256-L271` → after: `L450-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L450-L459) · [Before (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L256-L271)

```diff
-       intersectsBoxMinMax(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const oC = cC._TmpVector3[0].ZDC(CC.x - lC, CC.y - lC, CC.z - lC),
-           aC = cC._TmpVector3[1].ZDC(DC.x + lC, DC.y + lC, DC.z + lC);
-         let PC, AC, KC, LC, vC = 0,
-           bC = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < oC.x || this.origin.x > aC.x) return !1
-         } else if (PC = 1 / this.direction.x, AC = (oC.x - this.origin.x) * PC, KC = (aC.x - this.origin.x) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < oC.y || this.origin.y > aC.y) return !1
-         } else if (PC = 1 / this.direction.y, AC = (oC.y - this.origin.y) * PC, KC = (aC.y - this.origin.y) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
-           if (this.origin.z < oC.z || this.origin.z > aC.z) return !1
-         } else if (PC = 1 / this.direction.z, AC = (oC.z - this.origin.z) * PC, KC = (aC.z - this.origin.z) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
-         return !0
+     }
+     var gF = pF(41093),
+       iF = pF(42910),
+       lF = pF(55228),
+       sF = pF(55217),
+       ZF = pF(42701);
+     const yF = 0;
+     class JF {
+       constructor(FF, jF, pF) {
+         this.name = FF, this._parentTask = jF, this._context = pF, this.disabled = !1
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L273-L275` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L461-L462) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L273-L275)

```diff
-       intersectsBox(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.intersectsBoxMinMax(CC.minimum, CC.maximum, DC)
+       setInitializeFunc(FF) {
+         this._initFunc = FF
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L277-L288` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L464-L465) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L277-L288)

```diff
-       intersectsSphere(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const lC = CC.center.x - this.origin.x,
-           oC = CC.center.y - this.origin.y,
-           aC = CC.center.z - this.origin.z,
-           PC = lC * lC + oC * oC + aC * aC,
-           AC = CC.radius + DC,
-           KC = AC * AC;
-         if (PC <= KC) return !0;
-         const LC = lC * this.direction.x + oC * this.direction.y + aC * this.direction.z;
-         if (LC < 0) return !1;
-         return PC - LC * LC <= KC
+       setExecuteFunc(FF) {
+         this._executeFunc = FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L290-L307` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L467-L468) · [Before (L290-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L290-L307)

```diff
-       intersectsTriangle(CC, DC, lC) {
-         const oC = cC._TmpVector3[0],
-           PC = cC._TmpVector3[1],
-           KC = cC._TmpVector3[2],
-           LC = cC._TmpVector3[3],
-           vC = cC._TmpVector3[4];
-         DC.subtractToRef(CC, oC), lC.subtractToRef(CC, PC), aC.k.CrossToRef(this.direction, PC, KC);
-         const bC = aC.k.Dot(oC, KC);
-         if (0 === bC) return null;
-         const hC = 1 / bC;
-         this.origin.subtractToRef(CC, LC);
-         const kC = aC.k.Dot(LC, KC) * hC;
-         if (kC < -this.epsilon || kC > 1 + this.epsilon) return null;
-         aC.k.CrossToRef(LC, oC, vC);
-         const QC = aC.k.Dot(this.direction, vC) * hC;
-         if (QC < -this.epsilon || kC + QC > 1 + this.epsilon) return null;
- ... (2 more removed lines; see GitHub link above)
+       _execute() {
+         this.disabled || this._executeFunc(this._context)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L309-L316` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L470-L471) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L309-L316)

```diff
-       intersectsPlane(CC) {
-         let DC;
-         const lC = aC.k.Dot(CC.normal, this.direction);
-         if (Math.abs(lC) < 9.99999997475243e-7) return null;
-         {
-           const oC = aC.k.Dot(CC.normal, this.origin);
-           return DC = (-CC.d - oC) / lC, DC < 0 ? DC < -9.99999997475243e-7 ? null : 0 : DC
-         }
+       _initialize() {
+         this._initFunc?.(this._context)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L318-L335` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L473-L474) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L318-L335)

```diff
-       intersectsAxis(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (CC) {
-           case "y": {
-             const CC = (this.origin.y - DC) / this.direction.y;
-             return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, DC, this.origin.z + this.direction.z * -CC)
-           }
-           case "x": {
-             const CC = (this.origin.x - DC) / this.direction.x;
-             return CC > 0 ? null : new aC.k(DC, this.origin.y + this.direction.y * -CC, this.origin.z + this.direction.z * -CC)
-           }
-           case "z": {
-             const CC = (this.origin.z - DC) / this.direction.z;
-             return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, this.origin.y + this.direction.y * -CC, DC)
-           }
-           default:
- ... (2 more removed lines; see GitHub link above)
+       _isValid() {
+         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L337-L342` → after: `L476-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L476-L480) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L337-L342)

```diff
-       QLC(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           PC = arguments.length > 4 ? arguments[4] : void 0,
-           AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const KC = aC.g.Matrix[0];
-         return CC.getWorldMatrix().invertToRef(KC), this._tmpRay ? cC.TransformToRef(this, KC, this._tmpRay) : this._tmpRay = cC.Transform(this, KC), CC.intersects(this._tmpRay, DC, lC, oC, PC, AC)
+       _dispose() {}
+     }
+     class RF extends JF {
+       static IsObjectListPass(FF) {
+         return void 0 !== FF.setObjectList
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L344-L350` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L482-L483) · [Before (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L344-L350)

```diff
-       intersectsMeshes(CC, DC, lC) {
-         lC ? lC.length = 0 : lC = [];
-         for (let oC = 0; oC < CC.length; oC++) {
-           const aC = this.QLC(CC[oC], DC);
-           aC.hit && lC.push(aC)
-         }
-         return lC.sort(this._comparePickingInfo), lC
+       get objectList() {
+         return this._objectList
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L352-L353` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L485-L486) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L352-L353)

```diff
-       _comparePickingInfo(CC, DC) {
-         return CC.distance < DC.distance ? -1 : CC.distance > DC.distance ? 1 : 0
+       setObjectList(FF) {
+         this._objectList = FF
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L355-L379` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L488-L489) · [Before (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L355-L379)

```diff
-       intersectionSegment(CC, DC, lC) {
-         const oC = this.origin,
-           PC = aC.g.tQ[0],
-           AC = aC.g.tQ[1],
-           KC = aC.g.tQ[2],
-           LC = aC.g.tQ[3];
-         DC.subtractToRef(CC, PC), this.direction.scaleToRef(cC._Rayl, KC), oC.addToRef(KC, AC), CC.subtractToRef(oC, LC);
-         const vC = aC.k.Dot(PC, PC),
-           bC = aC.k.Dot(PC, KC),
-           hC = aC.k.Dot(KC, KC),
-           kC = aC.k.Dot(PC, LC),
-           QC = aC.k.Dot(KC, LC),
-           rC = vC * hC - bC * bC;
-         let yC, iC, XC = rC,
-           RC = rC;
-         rC < cC._Smallnum ? (yC = 0, XC = 1, iC = QC, RC = hC) : (yC = bC * QC - hC * kC, iC = vC * QC - bC * kC, yC < 0 ? (yC = 0, iC = QC, RC = hC) : yC > XC && (yC = XC, iC = QC + bC, RC = hC)), iC < 0 ? (iC = 0, -kC < 0 ? yC = 0 : -kC > vC ? yC = XC : (yC = -kC, XC = vC)) : i … [truncated]
- ... (9 more removed lines; see GitHub link above)
+       constructor(FF, jF, pF, HF) {
+         super(FF, jF, pF), this._engine = HF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L381-L387` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L491-L493) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L381-L387)

```diff
-       update(CC, DC, lC, oC, PC, AC, KC) {
-         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
-           cC._RayDistant || (cC._RayDistant = cC.Zero()), cC._RayDistant.unprojectRayToRef(CC, DC, lC, oC, aC.d.IdentityReadOnly, AC, KC);
-           const LC = aC.g.Matrix[0];
-           PC.invertToRef(LC), cC.TransformToRef(cC._RayDistant, LC, this)
-         } else this.unprojectRayToRef(CC, DC, lC, oC, PC, AC, KC);
-         return this
+       _isValid() {
+         const FF = super._isValid();
+         return FF || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L389-L390` → after: `L495-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L495-L498) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L389-L390)

```diff
-       static Zero() {
-         return new cC(aC.k.Zero(), aC.k.Zero())
+     }
+     class DF extends JF {
+       static IsRenderPass(FF) {
+         return void 0 !== FF.setRenderTarget
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L392-L393` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L500-L501) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L392-L393)

```diff
-       static CreateNew(CC, DC, lC, oC, aC, PC, AC) {
-         return cC.Zero().update(CC, DC, lC, oC, aC, PC, AC)
+       get renderTarget() {
+         return this._renderTarget
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L395-L398` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L503-L504) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L395-L398)

```diff
-       static CreateNewFromTo(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.d.IdentityReadOnly;
-         const oC = new cC(new aC.k(0, 0, 0), new aC.k(0, 0, 0));
-         return cC.CreateFromToToRef(CC, DC, oC, lC)
+       get renderTargetDepth() {
+         return this._renderTargetDepth
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L400-L405` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L506-L507) · [Before (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L400-L405)

```diff
-       static CreateFromToToRef(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aC.d.IdentityReadOnly;
-         lC.origin.mF(CC);
-         const PC = DC.subtractToRef(CC, lC.direction),
-           AC = Math.sqrt(PC.x * PC.x + PC.y * PC.y + PC.z * PC.z);
-         return lC.length = AC, lC.direction.normalize(), cC.TransformToRef(lC, oC, lC)
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L407-L409` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L509-L510) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L407-L409)

```diff
-       static Transform(CC, DC) {
-         const lC = new cC(new aC.k(0, 0, 0), new aC.k(0, 0, 0));
-         return cC.TransformToRef(CC, DC, lC), lC
+       constructor(FF, jF, pF, HF) {
+         super(FF, jF, pF), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = HF
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L411-L419` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L512-L513) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L411-L419)

```diff
-       static TransformToRef(CC, DC, lC) {
-         aC.k.TransformCoordinatesToRef(CC.origin, DC, lC.origin), aC.k.TransformNormalToRef(CC.direction, DC, lC.direction), lC.length = CC.length, lC.epsilon = CC.epsilon;
-         const oC = lC.direction,
-           PC = oC.length();
-         if (0 !== PC && 1 !== PC) {
-           const CC = 1 / PC;
-           oC.x *= CC, oC.y *= CC, oC.z *= CC, lC.length *= PC
-         }
-         return lC
+       setRenderTarget(FF) {
+         this._renderTarget = FF
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L421-L430` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L515-L516) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L421-L430)

```diff
-       unprojectRayToRef(CC, DC, lC, oC, PC, AC, KC) {
-         const vC = aC.g.Matrix[0];
-         PC.multiplyToRef(AC, vC), vC.multiplyToRef(KC, vC), vC.invert();
-         const bC = LC.b.LastCreatedEngine,
-           cC = aC.g.tQ[0];
-         cC.x = CC / lC * 2 - 1, cC.y = -(DC / oC * 2 - 1), cC.z = bC?.FaC ? 1 : bC?.isNDCHalfZRange ? 0 : -1;
-         const hC = aC.g.tQ[1].ZDC(cC.x, cC.y, 1 - 1e-8),
-           kC = aC.g.tQ[2],
-           QC = aC.g.tQ[3];
-         aC.k.TransformCoordinatesToRef(cC, vC, kC), aC.k.TransformCoordinatesToRef(hC, vC, QC), this.origin.mF(kC), QC.subtractToRef(kC, this.direction), this.direction.normalize()
+       setRenderTargetDepth(FF) {
+         this._renderTargetDepth = FF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L432-L501` → after: `L518-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L518-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L518-L549) · [Before (L432-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L432-L501)

```diff
-     }
- 
-     function hC(CC, DC, lC, oC, aC) {
-       let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const AC = cC.Zero();
-       return kC(CC, DC, lC, oC, AC, aC, PC), AC
-     }
- 
-     function kC(CC, DC, lC, oC, PC, AC) {
-       let KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const vC = CC.eQ();
-       if (!AC && !(AC = CC.activeCamera) && !(AC = CC.cameraToUseForPointers)) return CC;
-       const bC = AC.viewport,
-         cC = vC.getRenderHeight(),
-         {
- ... (54 more removed lines; see GitHub link above)
+       addDependencies(FF) {
+         if (void 0 !== FF)
+           if (Array.isArray(FF))
+             for (const jF of FF) this._dependencies.add(jF);
+           else this._dependencies.add(FF)
+       }
+       collectDependencies(FF) {
+         const jF = this._dependencies.keys();
+         for (let pF = jF.next(); !0 !== pF.done; pF = jF.next()) FF.add(pF.value);
+         if (void 0 !== this._renderTarget)
+           if (Array.isArray(this._renderTarget))
+             for (const pF of this._renderTarget) void 0 !== pF && FF.add(pF);
+           else FF.add(this._renderTarget);
+         void 0 !== this._renderTargetDepth && FF.add(this._renderTargetDepth)
+       }
+       setOutputLayerAndFaceIndices(FF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L504-L547` → after: `L552-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L552-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L552-L640) · [Before (L504-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L504-L547)

```diff
- 
-     function EC(CC, DC, lC, oC, aC) {
-       const PC = CC(lC, DC.enableDistantPicking);
-       return PC.intersectsSphere(oC.YKC, aC) && PC.intersectsBox(oC.boundingBox, aC) ? PC : null
-     }
- 
-     function xC(CC, DC, lC, oC, PC, AC) {
-       let LC = null;
-       const vC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
-         cC = CC.cameraToUseForPointers || CC.activeCamera,
-         hC = bC.internalPickerForMesh || yC,
-         kC = hC === yC;
-       for (let KC = 0; KC < CC.meshes.length; KC++) {
-         const bC = CC.meshes[KC];
-         if (lC) {
-           if (!lC(bC, -1)) continue
- ... (28 more removed lines; see GitHub link above)
+     var hF = pF(39429);
+     class bF {
+       get name() {
+         return this._name
+       }
+       set name(FF) {
+         this._name = FF
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(FF) {
+         this._disabled = FF
+       }
+       get passes() {
+         return this._passes
+ ... (73 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L550-L589` → after: `L644-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L644-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L644-L650) · [Before (L550-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L550-L589)

```diff
-       return LC || new KC.d
-     }
- 
-     function nC(CC, DC, lC, oC) {
-       if (!KC.d) return null;
-       const PC = [],
-         AC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
-         LC = CC.cameraToUseForPointers || CC.activeCamera,
-         vC = bC.internalPickerForMesh || yC,
-         cC = vC === yC;
-       for (let KC = 0; KC < CC.meshes.length; KC++) {
-         const bC = CC.meshes[KC];
-         if (lC) {
-           if (!lC(bC, -1)) continue
-         } else if (!bC.isEnabled() || !bC.isVisible || !bC.zr) continue;
-         const hC = AC && bC.isWorldMatrixCameraDependent(),
- ... (24 more removed lines; see GitHub link above)
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const FF of this._passes) FF._initialize();
+           for (const FF of this._passesDisabled) FF._initialize()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L592-L612` → after: `L653-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L653-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L653-L659) · [Before (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L592-L612)

```diff
-       return PC
-     }
- 
-     function wC(CC, DC, lC, oC, PC, AC) {
-       if (!KC.d) return null;
-       const LC = xC(CC, (oC => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null), CC._tempPickingRay)), oC, PC, !0);
-       return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
-     }
- 
-     function uC(CC, DC, lC, oC, PC, AC, KC) {
-       const LC = xC(CC, ((oC, aC) => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null, !1, aC), CC._tempPickingRay)), oC, PC, !1, KC);
-       return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
-     }
- 
-     function jC(CC, DC, lC, oC, PC) {
-       const AC = xC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix … [truncated]
- ... (5 more removed lines; see GitHub link above)
+       _checkSameRenderTarget(FF, jF) {
+         if (null === FF || null === jF) return FF === jF;
+         if (FF.length !== jF.length) return !1;
+         for (let pF = 0; pF < FF.length; pF++)
+           if (FF[pF] !== jF[pF]) return !1;
+         return !0
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L614-L3560` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L661-L663) · [Before (L614-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L614-L3560)

```diff
- 
-     function BC(CC, DC, lC, oC) {
-       return nC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix, CC … [truncated]
-     }
- 
-     function sC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         oC = arguments.length > 3 ? arguments[3] : void 0,
-         PC = arguments.length > 4 ? arguments[4] : void 0;
-       oC || (oC = CC.getWorldMatrix()), DC.length = lC, PC ? DC.origin.mF(PC) : DC.origin.mF(CC.position);
-       const AC = aC.g.tQ[2];
-       AC.set(0, 0, CC._scene.useRightHandedSystem ? -1 : 1);
-       const KC = aC.g.tQ[3];
-       return aC.k.TransformNormalToRef(AC, oC, KC), aC.k.NormalizeToRef(KC, DC.direction), DC
-     }
- 
- ... (2931 more removed lines; see GitHub link above)
+     class OF extends bF {
+       get alphaMode() {
+         return this.postProcess.alphaMode
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3562-L3598` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L665-L666) · [Before (L3562-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3562-L3598)

```diff
-       _getWrapper(CC) {
-         var DC;
-         const lC = this._getCustomDrawWrapper(CC);
-         if (lC?.effect) return lC;
-         const oC = [];
-         this.fillDefines(oC, CC);
-         const PC = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           AC = UD.d._PrepareStringDefines(PC, oC),
-           KC = AC ? UD.d.GetConfiguration(PC) : void 0;
-         let LC = this._drawWrappers[PC];
-         LC || (LC = this._drawWrappers[PC] = [], 0 === PC || this._renderPassObserver || (this._renderPassObserver = ((DC = this._engine)._onReleaseRenderPassObservable ?? (DC._onReleaseRenderPassObservable = new aC.c)).add((CC => {
-           const DC = this._drawWrappers[CC];
-           if (DC) {
-             for (const CC of DC) CC?.dispose();
-             delete this._drawWrappers[CC]
-           }
- ... (21 more removed lines; see GitHub link above)
+       set alphaMode(FF) {
+         this.postProcess.alphaMode = FF
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3600-L3610` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L668-L669) · [Before (L3600-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3600-L3610)

```diff
-       _bindGeometryRendering(CC) {
-         const DC = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           lC = UD.d.GetConfiguration(DC);
-         if (!lC?._defines) return;
-         CC.setFloat("objectId", 0), CC.setInt("meshBlendTag", 0);
-         const oC = this._scene?.activeCamera;
-         if (CC.setFloat2("cameraInfo", oC?.minZ ?? 0, oC?.maxZ ?? 1), this.isLocal && void 0 !== lC.defines.PREPASS_LOCAL_POSITION_INDEX) {
-           CC.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
-           const DC = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || PC.k.ZeroReadOnly, PC.g.tQ[0]);
-           CC.setVector3("geometryWorldOffset", DC)
-         }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3612-L3639` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L671-L672) · [Before (L3612-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3612-L3639)

```diff
-       animate() {
-         let CC, DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._started && !this.paused) {
-           if (!DC && this._scene) {
-             if (!this.isReady()) return;
-             if (this._currentRenderId === this._scene.getFrameId()) return;
-             this._currentRenderId = this._scene.getFrameId()
-           }
-           if (this._scaledUpdateSpeed = this.updateSpeed * (DC ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) CC = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
-           else {
-             const DC = this._calculateEmitRate();
-             CC = DC * this._scaledUpdateSpeed | 0, this._newPartsExcess += DC * this._scaledUpdateSpeed - CC
-           }
-           if (this._newPartsExcess > 1 && (CC += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? CC = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopD … [truncated]
-             let CC = 0;
-             for (let DC = 0; DC < this._particles.length; DC++) {
- ... (12 more removed lines; see GitHub link above)
+       constructor(FF, jF, pF) {
+         super(FF, jF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = pF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3641-L3642` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L674-L675) · [Before (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3641-L3642)

```diff
-       _initFixedCapacitySnapshotData() {
-         return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
+       isReady() {
+         return this.postProcess.isReady()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3644-L3647` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L677-L678) · [Before (L3644-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3644-L3647)

```diff
-       _clearFixedCapacitySnapshotData() {
-         if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
-         const CC = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * CC), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
+       getClassName() {
+         return "FrameGraphPostProcessTask"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3649-L3654` → after: `L680-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L680-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L680-L700) · [Before (L3649-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3649-L3654)

```diff
-       _calculateEmitRate() {
-         let CC = this.emitRate;
-         if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
-           const DC = this._actualFrame / this.targetStopDuration;
-           oC.n.GetCurrentGradient(DC, this._emitRateGradients, ((DC, lC, oC) => {
-             DC !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = lC.getFactor(), this._currentEmitRateGradient = DC), CC = (0, kC.Lerp)(this._currentEmitRate1, this._currentEmitRate2, oC)
+       record() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           jF = arguments.length > 1 ? arguments[1] : void 0,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
+         const HF = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
+         if (HF && (HF.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, HF), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
+           const FF = this._frameGraph.textureManager.getTextureAbsoluteDimensions(HF);
+           this._sourceWidth = FF.width, this._sourceHeight = FF.height
+         }
+         const oF = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
+         this._outputWidth = oF.size.width, this._outputHeight = oF.size.height;
+         const vF = this._frameGraph.addRenderPass(this.name);
+         if (vF.depthReadOnly = this.depthReadOnly, vF.stencilReadOnly = this.stencilReadOnly, vF.addDependencies(this.sourceTexture), vF.setRenderTarget(this.outputTexture), vF.setRenderTargetDepth(this.depthAttachmentTexture), vF.setExecuteFunc((FF => {
+             FF.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && FF.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), jF?.(FF), this.viewport && FF.setViewport(this.viewport), FF.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
+               void 0 !== this.sourceTexture && FF.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), pF?.(FF), this.postProcess.bind()
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3714-L3721` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L706) · [Before (L3714-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3714-L3721)

```diff
-         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
-           const CC = this._scene.KU.indexOf(this);
-           CC > -1 && this._scene.KU.splice(CC, 1), this._scene._activeParticleSystems.dispose()
-         }
-         this.DH.notifyObservers(this), this.DH.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.postProcess.dispose(), super.dispose()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3724-L3753` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L709-L711) · [Before (L3724-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3724-L3753)

```diff
-     TD.ForceGLSL = !1;
-     var dD, MD = lC(39182);
-     ! function(CC) {
-       CC[CC.ATTACHED = 0] = "ATTACHED", CC[CC.END = 1] = "END"
-     }(dD || (dD = {}));
-     class ID {
-       constructor(CC) {
-         if (this.particleSystem = CC, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !CC.emitter || !CC.emitter.dispose) {
-           const DC = (0, MD.e)("BABYLON.AbstractMesh");
-           CC.emitter = new DC("SubemitterSystemEmitter", CC.YV()), CC._disposeEmitterOnDispose = !0
-         }
-       }
-       clone() {
-         let CC = this.particleSystem.emitter;
-         if (CC) {
-           if (CC instanceof PC.k) CC = CC.clone();
- ... (14 more removed lines; see GitHub link above)
+     class YF extends OF {
+       constructor(FF, jF, pF) {
+         super(FF, jF, pF || new CF(FF, jF.engine))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3755-L3758` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L713-L714) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3755-L3758)

```diff
-       static Parse(CC, DC, lC) {
-         const oC = CC.particleSystem,
-           aC = new ID(ID._ParseParticleSystem(oC, DC, lC, !0));
-         return aC.type = CC.type, aC.inheritDirection = CC.inheritDirection, aC.inheritedVelocityAmount = CC.inheritedVelocityAmount, aC.particleSystem._isSubEmitter = !0, aC
+       getClassName() {
+         return "FrameGraphFXAATask"
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3760-L3761` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L716-L721) · [Before (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3760-L3761)

```diff
-       dispose() {
-         this.particleSystem.dispose()
+       record() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           jF = arguments.length > 1 ? arguments[1] : void 0,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         const HF = super.record(FF, jF, pF);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, HF
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3764-L3792` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L724-L727) · [Before (L3764-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3764-L3792)

```diff
-     var eD = lC(42421),
-       qD = lC(42557);
-     const tD = () => {};
-     class FD {
-       constructor() {
-         this.particlePositionGenerator = tD, this.particleDestinationGenerator = tD, this.particleDirectionGenerator = tD
-       }
-       startDirectionFunction(CC, DC, lC, oC) {
-         const aC = PC.g.tQ[0];
-         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== tD) this.particleDirectionGenerator(-1, lC, aC);
-         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== tD) {
-           this.particleDestinationGenerator(-1, lC, aC);
-           const CC = PC.g.tQ[1];
-           aC.subtractToRef(lC.position, CC), CC.scaleToRef(1 / lC.lifeTime, aC)
-         } else aC.set(0, 0, 0);
-         oC ? DC.mF(aC) : PC.k.TransformNormalToRef(aC, CC, DC)
- ... (13 more removed lines; see GitHub link above)
+     var XF = pF(55226);
+     class QF extends OF {
+       constructor(FF, jF, pF) {
+         super(FF, jF, pF || new XF.h(FF, jF.engine))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3795-L3802` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L730) · [Before (L3795-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3795-L3802)

```diff
-         return "CustomParticleEmitter"
-       }
-       serialize() {
-         const CC = {};
-         return CC.type = this.getClassName(), CC.particlePositionGenerator = this.particlePositionGenerator, CC.particleDestinationGenerator = this.particleDestinationGenerator, CC
-       }
-       parse(CC) {
-         CC.particlePositionGenerator && (this.particlePositionGenerator = CC.particlePositionGenerator), CC.particleDestinationGenerator && (this.particleDestinationGenerator = CC.particleDestinationGenerator)
+         return "FrameGraphPassTask"
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3805-L3807` → after: `L733-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L733-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L733-L737) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3805-L3807)

```diff
-     const JD = PC.k.Zero(),
-       OD = PC.k.Zero(),
-       VD = PC.k.Zero();
+     var mF = pF(42907),
+       IF = pF(42975),
+       MF = pF(42938),
+       TF = pF(43039),
+       LF = pF(39509);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3809-L3834` → after: `L739-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L739-L743) · [Before (L3809-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3809-L3834)

```diff
-       constructor() {
-         this.strength = 0, this.position = PC.k.Zero()
-       }
-       _processParticle(CC, DC) {
-         this.position.subtractToRef(CC.position, JD);
-         const lC = JD.lengthSquared() + 1;
-         JD.normalize().scaleToRef(this.strength / lC, OD), OD.scaleToRef(DC._tempScaledUpdateSpeed, VD), CC.direction.addInPlace(VD)
-       }
-       serialize() {
-         return {
-           position: this.position.OaC(),
-           strength: this.strength
-         }
-       }
-     }
-     const WD = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       getRenderCamera(FF) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let jF;
+           return jF = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, FF && jF && jF.isRigCamera ? jF.rigParent : jF
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3837-L3838` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L746-L747) · [Before (L3837-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3837-L3838)

```diff
-       get source() {
-         return this._source
+       setRenderCamera(FF) {
+         this._renderCamera = FF
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3840-L3841` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L749-L750) · [Before (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3840-L3841)

```diff
-       get isNodeGenerated() {
-         return null !== this._source
+       _getSharedGizmoLight() {
+         return this._sharedGizmoLight || (this._sharedGizmoLight = new TF.b("shared gizmo light", new zF.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = LF.e.Gray()), this._sharedGizmoLight
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3843-L3844` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L752-L753) · [Before (L3843-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3843-L3844)

```diff
-       get flowMap() {
-         return this._flowMap
+       static get DefaultUtilityLayer() {
+         return null == xF._DefaultUtilityLayer ? xF._CreateDefaultUtilityLayerFromScene(KF.e.LastCreatedScene) : xF._DefaultUtilityLayer
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3846-L3880` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L755-L758) · [Before (L3846-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3846-L3880)

```diff
-       set flowMap(CC) {
-         this._flowMap !== CC && (this._flowMap = CC, this._flowMapUpdate && (ZD(this._flowMapUpdate), this._flowMapUpdate = null), CC && (this._flowMapUpdate = {
-           process: CC => {
-             const DC = this.YV()?.getTransformMatrix();
-             this._flowMap._processParticle(CC, this.flowMapStrength * this._tempScaledUpdateSpeed, DC)
-           },
-           previousItem: null,
-           nextItem: null
-         }, sD(this._flowMapUpdate, this._directionProcessing)))
-       }
-       addAttractor(CC) {
-         super.addAttractor(CC), 1 === this._attractors.length && (this._attractorUpdate = {
-           process: CC => {
-             for (const DC of this._attractors) DC._processParticle(CC, this)
-           },
-           previousItem: null,
- ... (19 more removed lines; see GitHub link above)
+       static _CreateDefaultUtilityLayerFromScene(FF) {
+         return xF._DefaultUtilityLayer = new xF(FF), xF._DefaultUtilityLayer.originalScene.aE.addOnce((() => {
+           xF._DefaultUtilityLayer = null
+         })), xF._DefaultUtilityLayer
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3882-L3884` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L760-L761) · [Before (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3882-L3884)

```diff
-       _removeFromRoot() {
-         if (!this._rootParticleSystem) return;
-         const CC = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== CC && this._rootParticleSystem.activeSubSystems.splice(CC, 1), this._rootParticleSystem = null
+       static get DefaultKeepDepthUtilityLayer() {
+         return null == xF._DefaultKeepDepthUtilityLayer ? xF._CreateDefaultKeepUtilityLayerFromScene(KF.e.LastCreatedScene) : xF._DefaultKeepDepthUtilityLayer
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3886-L3887` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L763-L766) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3886-L3887)

```diff
-       _preStart() {
-         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
+       static _CreateDefaultKeepUtilityLayerFromScene(FF) {
+         return xF._DefaultKeepDepthUtilityLayer = new xF(FF), xF._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, xF._DefaultKeepDepthUtilityLayer.originalScene.aE.addOnce((() => {
+           xF._DefaultKeepDepthUtilityLayer = null
+         })), xF._DefaultKeepDepthUtilityLayer
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3889-L3890` → after: `L768-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L768-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L768-L803) · [Before (L3889-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3889-L3890)

```diff
-       _postStop(CC) {
-         CC && this._stopSubEmitters()
+       constructor(FF) {
+         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.originalScene = FF, this.handleEvents = jF, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
+           virtual: !0,
+           useFloatingOrigin: FF.floatingOriginMode
+         }), this.utilityLayerScene.useRightHandedSystem = FF.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), jF && (this._originalPointerObserver = FF.onPrePoi … [truncated]
+           if (!this.utilityLayerScene.activeCamera) return;
+           if (!this.pickingEnabled) return;
+           if (!this.processAllEvents && jF.type !== IF.c.POINTERMOVE && jF.type !== IF.c.POINTERUP && jF.type !== IF.c.POINTERDOWN && jF.type !== IF.c.POINTERDOUBLETAP) return;
+           this.utilityLayerScene.pointerX = FF.pointerX, this.utilityLayerScene.pointerY = FF.pointerY;
+           const pF = jF.event;
+           if (FF.isPointerCaptured(pF.pointerId)) return void(this._pointerCaptures[pF.pointerId] = !1);
+           const HF = pF => {
+               let HF;
+               if (jF.nearInteractionPickingInfo) HF = jF.nearInteractionPickingInfo.pickedMesh.TE() == pF ? jF.nearInteractionPickingInfo : new MF.d;
+ ... (20 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3892-L3901` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L805-L806) · [Before (L3892-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3892-L3901)

```diff
-       _prepareParticle(CC) {
-         if (this._subEmitters && this._subEmitters.length > 0) {
-           const DC = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
-           CC._properties.attachedSubEmitters = [];
-           for (const lC of DC)
-             if (0 === lC.type) {
-               const DC = lC.clone();
-               CC._properties.attachedSubEmitters.push(DC), DC.particleSystem.start()
-             }
-         }
+       _notifyObservers(FF, jF, pF) {
+         FF.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new IF.f(FF.type, FF.event, jF), FF.type), this._lastPointerEvents[pF.pointerId] = !0)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3903-L3915` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L808-L812) · [Before (L3903-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3903-L3915)

```diff
-       _onDispose() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), CC && this.particles)
-           for (const lC of this.particles)
-             if (lC._properties.attachedSubEmitters)
-               for (let CC = lC._properties.attachedSubEmitters.length - 1; CC >= 0; CC -= 1) lC._properties.attachedSubEmitters[CC].dispose();
-         if (DC && this.activeSubSystems)
-           for (let lC = this.activeSubSystems.length - 1; lC >= 0; lC -= 1) this.activeSubSystems[lC].dispose();
-         if (this._subEmitters && this._subEmitters.length) {
-           for (let CC = 0; CC < this._subEmitters.length; CC++)
-             for (const DC of this._subEmitters[CC]) DC.dispose();
-           this._subEmitters = [], this.subEmitters = []
+       render() {
+         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
+           const FF = this.utilityLayerScene.activeCamera.TE(),
+             jF = this.utilityLayerScene.activeCamera;
+           jF._scene = this.utilityLayerScene, jF.leftCamera && (jF.leftCamera._scene = this.utilityLayerScene), jF.rightCamera && (jF.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), jF._scene = FF, jF.leftCamera && (jF.leftCamera._scene = FF), jF. … [truncated]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L3919-L4011` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L815-L816) · [Before (L3919-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L3919-L4011)

```diff
-       static _Parse(CC, DC, lC, oC) {
-         let aC;
-         aC = lC instanceof eD.c ? null : lC;
-         const AC = (0, MD.e)("BABYLON.Texture");
-         if (AC && aC)
-           if (CC.texture) DC.particleTexture = AC.Parse(CC.texture, aC, oC);
-           else if (CC.textureName) {
-           const lC = CC.textureSettings;
-           if (DC.particleTexture = new AC(oC + CC.textureName, aC, !1, void 0 === CC.invertY || CC.invertY, lC ? lC.samplingMode : void 0), DC.particleTexture.name = CC.textureName, lC) {
-             const CC = DC.particleTexture;
-             for (const DC of WD) void 0 !== lC[DC] && (CC[DC] = lC[DC])
-           }
-         }
-         if (CC.emitterId || 0 === CC.emitterId || void 0 !== CC.emitter ? (CC.emitterId || 0 === CC.emitterId) && aC ? (DC.emitter = aC.getLastMeshById(CC.emitterId), DC.emitter || (DC.emitter = PC.k.Zero())) : DC.emitter = PC.k.FromArray(CC.emitter) : DC.emitter = PC.k.Zero(), D … [truncated]
-           for (let lC = 0; lC < CC.animations.length; lC++) {
-             const oC = CC.animations[lC],
- ... (77 more removed lines; see GitHub link above)
+       dispose() {
+         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.aE.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4013-L4038` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L818-L819) · [Before (L4013-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4013-L4038)

```diff
-       static Parse(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           aC = arguments.length > 4 ? arguments[4] : void 0;
-         const AC = CC.name;
-         let KC, LC, vC = null,
-           cC = null;
-         if (DC instanceof eD.c ? KC = DC : (LC = DC, KC = LC.eQ()), CC.customShader && (0, eC.e)(KC.createEffectForParticles)) {
-           cC = CC.customShader;
-           const DC = cC.shaderOptions.defines.length > 0 ? cC.shaderOptions.defines.join("\n") : "";
-           vC = KC.createEffectForParticles(cC.shaderPath.fragmentElement, cC.shaderOptions.uniforms, cC.shaderOptions.samplers, DC)
-         }
-         const hC = new mD(AC, aC || CC.mc, DC, vC, CC.isAnimationSheetEnabled);
-         if (hC.customShader = cC, hC._rootUrl = lC, CC.id && (hC.id = CC.id), CC.subEmitters) {
-           hC.subEmitters = [];
-           for (const oC of CC.subEmitters) {
-             const CC = [];
- ... (10 more removed lines; see GitHub link above)
+       _updateCamera() {
+         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4040-L4055` → after: `L821-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L821-L842) · [Before (L4040-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4040-L4055)

```diff
-       serialize() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const DC = {};
-         if (mD._Serialize(DC, this, CC), DC.textureMask = this.textureMask.OaC(), DC.customShader = this.customShader, DC.preventAutoStart = this.preventAutoStart, DC.worldOffset = this.worldOffset.OaC(), this.metadata && (DC.metadata = this.metadata), this.subEmitters) {
-           DC.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
-           for (const lC of this._subEmitters) {
-             const oC = [];
-             for (const DC of lC) DC.particleSystem.doNotSerialize || oC.push(DC.serialize(CC));
-             DC.subEmitters.push(oC)
-           }
-         }
-         if (this._attractors && this._attractors.length) {
-           DC.attractors = [];
-           for (const CC of this._attractors) DC.attractors.push(CC.serialize())
-         }
-         return DC
+     }
+     xF._DefaultUtilityLayer = null, xF._DefaultKeepDepthUtilityLayer = null;
+     const fF = {
+       FindMainCamera: function(FF) {
+         return FF.findMainCamera()
+       },
+       FindMainObjectRenderer: function(FF) {
+         return FF.findMainObjectRenderer()
+       },
+       CreateUtilityLayerRenderer: function(FF) {
+         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const pF = FF.CZ,
+           HF = new xF(pF, jF, !0);
+         HF.utilityLayerScene.activeCamera = pF.activeCamera;
+         let oF = fF.FindMainCamera(pF.frameGraph);
+         !oF && pF.cameras.length > 0 && (oF = pF.cameras[0]), oF && (HF.setRenderCamera(oF), HF.utilityLayerScene.activeCamera = oF);
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4057-L4196` → after: `L844-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L844-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L844-L864) · [Before (L4057-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4057-L4196)

```diff
-       static _Serialize(CC, DC, lC) {
-         if (CC.name = DC.name, CC.id = DC.id, CC.mc = DC.getCapacity(), CC.disposeOnStop = DC.disposeOnStop, CC.manualEmitCount = DC.manualEmitCount, DC.emitter.position) {
-           const lC = DC.emitter;
-           CC.emitterId = lC.id
-         } else {
-           const lC = DC.emitter;
-           CC.emitter = lC.OaC()
-         }
-         if (DC.particleEmitterType && (CC.particleEmitterType = DC.particleEmitterType.serialize()), DC.particleTexture)
-           if (lC) CC.texture = DC.particleTexture.serialize();
-           else {
-             const lC = DC.particleTexture;
-             CC.textureName = DC.particleTexture.name, CC.invertY = !!lC._invertY;
-             const oC = {};
-             for (const CC of WD) oC[CC] = lC[CC];
-             oC.samplingMode = lC.samplingMode, CC.textureSettings = oC
- ... (124 more removed lines; see GitHub link above)
+     };
+     let aF = null;
+ 
+     function VF(FF, jF, pF, HF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         WF = arguments.length > 6 ? arguments[6] : void 0,
+         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
+         height: zF,
+         width: CF
+       } = UF(FF, jF, pF);
+       if (!zF || !CF) return void gF.e.Error("Invalid 'size' parameter !");
+       const qF = jF.TE();
+       let lF = qF.activeCamera !== jF;
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4198-L4213` → after: `L866-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L866-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L866-L977) · [Before (L4198-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4198-L4213)

```diff
-           CC.limitVelocityGradients = [];
-           for (const DC of QC) {
-             const lC = {
-               gradient: DC.gradient,
-               factor1: DC.factor1
-             };
-             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.limitVelocityGradients.push(lC)
-           }
-           CC.limitVelocityDamping = DC.limitVelocityDamping
-         }
-         DC.noiseTexture && (CC.noiseTexture = DC.noiseTexture.serialize())
-       }
-       clone(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const oC = {
-           ...this._customWrappers
+           const jF = new Blob([FF]);
+           iF.l.DownloadBlob(jF), HF && HF("")
+         } else HF && HF(FF)
+       }), oF, 1, FF.getCreationOptions().antialias, void 0, void 0, void 0, void 0, WF) : FF.onEndFrameObservable.addOnce((() => {
+         aF || (aF = document.createElement("canvas")), aF.width = CF, aF.height = zF;
+         const jF = aF.getContext("2d"),
+           pF = FF.getRenderingCanvas();
+         if (!jF || !pF) return void gF.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
+         const lF = pF.width,
+           sF = pF.height,
+           ZF = aF.width,
+           yF = aF.height,
+           JF = ZF / lF,
+           RF = yF / sF,
+           DF = tF ? Math.max(JF, RF) : Math.min(JF, RF),
+           hF = lF * DF,
+ ... (96 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4215-L4228` → after: `L979-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L979-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L979-L1003) · [Before (L4215-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4215-L4228)

```diff
-         let aC = null;
-         const PC = this._engine;
-         if ((0, eC.e)(PC.createEffectForParticles) && null != this.customShader) {
-           aC = this.customShader;
-           const CC = aC.shaderOptions.defines.length > 0 ? aC.shaderOptions.defines.join("\n") : "",
-             DC = PC.createEffectForParticles(aC.shaderPath.fragmentElement, aC.shaderOptions.uniforms, aC.shaderOptions.samplers, CC);
-           oC[0] ? oC[0].effect = DC : this.setCustomEffect(DC, 0)
-         }
-         const AC = this.serialize(lC),
-           KC = !1 === lC && this.particleTexture ? this.particleTexture.clone() : null;
-         KC && (AC.textureName = void 0);
-         const LC = mD.Parse(AC, this._scene || this._engine, this._rootUrl);
-         return LC.name = CC, LC.customShader = aC, LC._customWrappers = oC, KC && (LC.particleTexture = KC), void 0 === DC && (DC = this.emitter), this.noiseTexture && (LC.noiseTexture = this.noiseTexture.clone()), LC.emitter = DC, this.preventAutoStart || LC.start(), LC
-       }
+       if (zF) {
+         const FF = new qF("antialiasing", 1, YF.activeCamera);
+         xF.addPostProcess(FF), FF.autoClear = !0, FF.onEffectCreatedObservable.addOnce((FF => {
+           FF.isReady() ? aF() : FF.onCompiled = () => {
+             aF()
+           }
+         }))
+       } else aF()
+     }
+     async function BF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         WF = arguments.length > 6 ? arguments[6] : void 0,
+         tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+ ... (9 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4230-L4255` → after: `L1005-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1005-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L1005-L1077) · [Before (L4230-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4230-L4255)

```diff
-     mD.BILLBOARDMODE_Y = 2, mD.BILLBOARDMODE_ALL = 7, mD.BILLBOARDMODE_STRETCHED = 8, mD.BILLBOARDMODE_STRETCHED_LOCAL = 9;
-     let fD = !1;
-     fD || (fD = !0, ID._ParseParticleSystem = mD.Parse)
-   },
-   54493: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       SkyMaterial: () => RC,
-       _MaxColorValueForRenderTarget: () => XC
-     });
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42557),
-       AC = lC(39136),
-       KC = lC(42837),
-       LC = lC(42890),
-       vC = lC(54434),
- ... (10 more removed lines; see GitHub link above)
+     async function AF(FF, jF, pF) {
+       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         WF = arguments.length > 6 ? arguments[6] : void 0,
+         tF = arguments.length > 7 ? arguments[7] : void 0,
+         KF = arguments.length > 8 ? arguments[8] : void 0,
+         zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         CF = arguments.length > 10 ? arguments[10] : void 0;
+       const qF = FF.engine,
+         gF = FF.textureManager,
+         {
+           height: iF,
+           width: sF,
+           finalWidth: ZF,
+           finalHeight: JF
+ ... (57 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4259-L4266` → after: `L1095-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L1095-L1108) · [Before (L4259-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4259-L4266)

```diff
-     function XC(CC) {
-       switch (CC) {
-         case vC.b.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case vC.b.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+     function UF(FF, jF, pF) {
+       let HF = 0,
+         oF = 0,
+         vF = 0,
+         WF = 0;
+       if ("object" === typeof pF) {
+         const tF = pF.precision ? Math.abs(pF.precision) : 1;
+         pF.width && pF.height ? (HF = pF.height * tF, oF = pF.width * tF) : pF.width && !pF.height ? (oF = pF.width * tF, HF = Math.round(oF / FF.getAspectRatio(jF))) : pF.height && !pF.width ? (HF = pF.height * tF, oF = Math.round(HF * FF.getAspectRatio(jF))) : (oF = Math.round( … [truncated]
+       } else isNaN(pF) || (HF = pF, oF = pF, vF = pF, WF = pF);
+       return oF && (oF = Math.floor(oF)), HF && (HF = Math.floor(HF)), vF && (vF = Math.floor(vF)), WF && (WF = Math.floor(WF)), {
+         height: 0 | HF,
+         width: 0 | oF,
+         finalWidth: 0 | vF,
+         finalHeight: 0 | WF
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4269-L4594` → after: `L1111-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1111-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/284.js#L1111-L1126) · [Before (L4269-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/284.js#L4269-L4594)

```diff
-     let RC = (() => {
-       var CC;
-       let DC, KC, vC, hC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC = LC.b,
-         TC = [],
-         dC = [],
-         MC = [],
-         IC = [],
-         eC = [],
-         qC = [],
-         tC = [],
-         FC = [],
-         JC = [],
-         OC = [],
-         VC = [],
-         HC = [],
-         WC = [],
- ... (310 more removed lines; see GitHub link above)
+     const eF = {
+       CreateScreenshot: VF,
+       CreateScreenshotAsync: EF,
+       CreateScreenshotWithResizeAsync: dF,
+       CreateScreenshotUsingRenderTarget: nF,
+       CreateScreenshotUsingRenderTargetAsync: BF,
+       CreateScreenshotForFrameGraphAsync: AF
+     };
+     let GF = !1;
+ 
+     function SF() {
+       if (GF) return;
+       GF = !0;
+       iF.l.CreateScreenshot = VF, iF.l.CreateScreenshotAsync = EF, iF.l.CreateScreenshotUsingRenderTarget = nF, iF.l.CreateScreenshotUsingRenderTargetAsync = BF
+     }
+     SF()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L163` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L72) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L163)

```diff
-   43431: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC,
-       d: () => bC,
-       g: () => vC
-     });
-     var oC, aC = lC(39177),
-       PC = lC(39144);
-     ! function(CC) {
-       CC[CC.CW = 0] = "CW", CC[CC.CCW = 1] = "CCW"
-     }(oC || (oC = {}));
-     class AC {
-       static Interpolate(CC, DC, lC, oC, aC) {
-         if (0 === CC) return 0;
-         const PC = 1 - 3 * oC + 3 * DC,
-           AC = 3 * oC - 6 * DC,
- ... (144 more removed lines; see GitHub link above)
+   40065: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF
+     });
+     var HF = pF(40074);
+     class oF {
+       static GetPlanes(FF) {
+         const jF = [];
+         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
+         return oF.GetPlanesToRef(FF, jF), jF
+       }
+       static GetNearPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
+       }
+       static GetFarPlaneToRef(FF, jF) {
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L165-L300` → after: `L74-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L74-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L74-L138) · [Before (L165-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L165-L300)

```diff
-         for (let lC = CC - 1, oC = 0; oC < CC; lC = oC++) DC += this._points[lC].x * this._points[oC].y - this._points[oC].x * this._points[lC].y;
-         return .5 * DC
-       }
-       getPoints() {
-         return this._points
-       }
-       getPointAtLengthPosition(CC) {
-         if (CC < 0 || CC > 1) return PC.i.Zero();
-         const DC = CC * this.length();
-         let lC = 0;
-         for (let oC = 0; oC < this._points.length; oC++) {
-           const CC = (oC + 1) % this._points.length,
-             aC = this._points[oC],
-             AC = this._points[CC].subtract(aC),
-             KC = AC.length() + lC;
-           if (DC >= lC && DC <= KC) {
- ... (120 more removed lines; see GitHub link above)
+         return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
+       }
+       transform(FF) {
+         const jF = oF._TmpMatrix;
+         FF.invertToRef(jF);
+         const pF = jF.m,
+           HF = this.normal.x,
+           vF = this.normal.y,
+           WF = this.normal.z,
+           tF = this.d,
+           KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
+           zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
+           CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
+           qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
+         return new oF(KF, zF, CF, qF)
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L333` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L171) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L333)

```diff
-             oC.c.Warn(LC.message)
+             HF.e.Warn(KF.message)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L339-L341` → after: `L177-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L177-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L177-L190) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L339-L341)

```diff
-   40814: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => oC
+   40227: (FF, jF, pF) => {
+     function HF() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
+         const jF = 16 * Math.random() | 0;
+         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
+       }))
+     }
+     pF.d(jF, {
+       b: () => HF
+     })
+   },
+   41093: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => HF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L362` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L211) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L362)

```diff
-         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
+         const jF = FF => FF < 10 ? "0" + FF : "" + FF,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L377` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/285.js#L226) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/285.js#L377)

```diff
-         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
+         const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [285, 286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L71` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L11) · [Before (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L71)

```diff
-   40933: (CC, DC, lC) => {
-     var oC = {
-       "./cape_cow_cream.png": 29479,
-       "./cape_cow_normal.png": 29481,
-       "./cape_creator_level1.png": 29487,
-       "./cape_creator_level2.png": 29491,
-       "./cape_creator_level3.png": 29500,
-       "./cape_none.png": 29508,
-       "./cape_pig.png": 29514,
-       "./cape_sheep.png": 29522,
-       "./cape_super.png": 29531,
-       "./cape_super_inverted.png": 29540,
-       "./cape_youtuber.png": 29549
-     };
- 
-     function aC(CC) {
- ... (52 more removed lines; see GitHub link above)
+   65702: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       RegisterShaderMaterial: () => HF.d,
+       ShaderMaterial: () => HF.t,
+       ShaderMaterialCreateFromSnippetAsync: () => HF.h,
+       ShaderMaterialParse: () => HF.r,
+       ShaderMaterialParseFromFileAsync: () => HF.k,
+       ShaderMaterialParseFromSnippetAsync: () => HF.o
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L73-L88` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L13-L14) · [Before (L73-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L73-L88)

```diff
-     var oC = lC(235);
-     const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
-       PC = "PetRoot";
-     let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       KC = aC;
-     new Map, new Map;
- 
-     function LC(CC) {
-       var DC;
-       return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
-     }
- 
-     function vC(CC) {
-       var DC;
-       return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
-     }
+     var HF = pF(43242);
+     (0, HF.d)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L90` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L16) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L90)

```diff
-   41262: (CC, DC, lC) => {
+   40065: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L92-L94` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L18) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L92-L94)

```diff
-       d: () => oC,
-       h: () => aC,
-       i: () => PC
+       e: () => oF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L97-L104` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L22-L25) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L97-L104)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.Zy = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       static GetPlanes(FF) {
+         const jF = [];
+         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
+         return oF.GetPlanesToRef(FF, jF), jF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L106-L137` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L27-L29) · [Before (L106-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L106-L137)

```diff
-       step(CC) {
-         var DC;
-         const {
-           feet: lC,
-           heading: oC,
-           tuning: AC
-         } = CC, KC = Math.min(Math.max(CC.dt, 0), .1), {
-           pose: LC,
-           Zy: vC,
-           target: bC
-         } = this;
-         if (this.started && KC > 0) {
-           const CC = Math.hypot(lC[0] - this.lastFeet[0], lC[1] - this.lastFeet[1], lC[2] - this.lastFeet[2]);
-           this.speed += (CC / KC - this.speed) * Math.min(KC / .15, 1)
-         }
-         this.lastFeet[0] = lC[0], this.lastFeet[1] = lC[1], this.lastFeet[2] = lC[2], this.stillS = this.speed > .3 ? 0 : this.stillS + KC;
- ... (16 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L139-L140` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L31-L33) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L139-L140)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       static GetFarPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L142-L143` → after: `L35-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L35-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L35-L57) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L142-L143)

```diff
-       yP(CC) {
-         return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static GetLeftPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
+       }
+       static GetRightPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
+       }
+       static GetTopPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
+       }
+       static GetBottomPlaneToRef(FF, jF) {
+         const pF = FF.m;
+         jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```
