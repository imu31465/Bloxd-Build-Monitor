# Changed — Bundle Modifications Report (Part 006 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `6 / 82` (**330** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 53. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L492-L498` → after: `L1342-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1342-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1342-L1346) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L492-L498)

```diff
-     function Cx(xx, px, gx, Zx, Px, Ux, bx) {
-       const {
-         u: Fx,
-         segmentMs: fx
-       } = xx;
-       if (!xx.curved) return gx + (Zx - gx) * Fx;
-       return Yx(gx, Tx(px, gx, Zx, xx.beforeMs, fx, Ux, !0) * fx, Zx, Tx(gx, Zx, Px, fx, xx.afterMs, !0, bx) * fx, Fx)
+     function gJ(PP) {
+       return PP.flatMap((PP => {
+         var JP;
+         return "string" === typeof PP ? [PP] : [PP.nodeName, ...gJ(null !== (JP = PP.children) && void 0 !== JP ? JP : [])]
+       }))
```

#### 54. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L501-L502` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1349-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1349-L1354) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L501-L502)

```diff
-     function Hx(xx) {
-       return Math.abs(xx.pitch) >= Px.d
+     function jJ(PP, JP, RP) {
+       JP.name = `${RP}SkeletalVehicleMat`;
+       const AP = (0, YP.eb)(JP);
+       (0, YP.N)(AP), (0, fJ.b)(JP, (() => {
+         (0, AJ.b)(AP, PP), (0, BP.e)(AP, !0)
+       })), (0, fJ.f)(JP)
```

#### 55. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L505-L569` → after: `L1373-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1373-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1373-L1395) · [Before (L505-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L505-L569)

```diff
-       constructor(xx, px, gx, Zx, Px) {
-         this.nodes = xx, this.prevNodes = gx, this.nextNodes = Zx, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.fromAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.toAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.afterAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.borrowedAngles = {
-           heading: 0,
-           pitch: 0
- ... (49 more removed lines; see GitHub link above)
+       constructor() {
+         this.bloxd = void 0, this.mj = void 0
+       }
+       static sourcesFor(PP) {
+         const JP = zJ.sourcesByScene.get(PP);
+         if (JP) return JP;
+         const RP = {
+           boxes: new Map,
+           particleEmitter: null
+         };
+         return zJ.sourcesByScene.set(PP, RP), (0, MP.g)(PP, (() => {
+           for (const PP of [...RP.boxes.values(), RP.particleEmitter]) null === PP || void 0 === PP || PP._rebuild()
+         })), RP
+       }
+       init(PP) {
+         this.bloxd = PP, this.mj = PP.mj;
+ ... (7 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L571-L575` → after: `L1397-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1397-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1397-L1400) · [Before (L571-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L571-L575)

```diff
-         const bx = null !== (Zx = this.restDirectionTo(gx, gx + 1, xx, px)) && void 0 !== Zx ? Zx : this.restDirectionTo(gx, gx - 1, xx, px);
-         return bx ? (0, Px.r)(bx, {
-           heading: 0,
-           pitch: 0
-         }) : null
+         (0, FP.onGameResetOnce)((() => {
+           JP();
+           for (const PP of this.bloxd.pY.YV("isBoard")) this.bloxd.pY.deleteEntity(PP.rV)
+         }))
```

#### 57. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L577-L582` → after: `L1402-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1402-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1402-L1406) · [Before (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L577-L582)

```diff
-       restDirectionTo(xx, px, gx, Zx) {
-         const Px = this.nodes[xx],
-           Ux = this.nodes[px];
-         if (!Ux || hx(Px.position, Ux.position) < vx) return null;
-         const [bx, Fx] = px > xx ? [Px, Ux] : [Ux, Px], fx = nx(gx[px], bx.position, Fx.position, Fx.timeMs - bx.timeMs, Zx, [0, 0, 0]);
-         return ox(bx.position, Fx.position, fx, [0, 0, 0])
+       handleParticleSystemUpdate(PP, JP, RP) {
+         var AP;
+         (0, qP.d)(this.mj).mergeParticleSystemUpdate((0, kP.b)(PP), JP, RP);
+         const fP = null === (AP = this.bloxd.meshParticleSystems[PP]) || void 0 === AP ? void 0 : AP[JP];
+         (0, cP.J)(fP) || (0, XP.c)(fP, RP)
```

#### 58. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L584-L614` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1408-L1424) · [Before (L584-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L584-L614)

```diff
-     }
- 
-     function ex(xx, px) {
-       const gx = xx.lookDirection || px.lookDirection ? function(xx, px) {
-         if (!xx || !px) return xx === px;
-         const gx = dx(xx),
-           Zx = dx(px);
-         return Math.hypot(xx[0] / gx - px[0] / Zx, xx[1] / gx - px[1] / Zx, xx[2] / gx - px[2] / Zx) < vx
-       }(xx.lookDirection, px.lookDirection) : (Zx = xx.lookAt, Px = px.lookAt, "object" !== typeof Zx || "object" !== typeof Px ? Zx === Px : hx(Zx, Px) < vx);
-       var Zx, Px;
-       return hx(xx.position, px.position) < vx && xx.fov === px.fov && gx
-     }
-     class Xx {
-       constructor(xx, px, gx) {
-         if (this.smooth = px, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
-             index: 0,
- ... (15 more removed lines; see GitHub link above)
+       getLatestParticleSystemUpdate(PP, JP) {
+         return (0, qP.d)(this.mj).getParticleSystemUpdate((0, kP.b)(PP), null !== JP && void 0 !== JP ? JP : "__root__")
+       }
+       addBoard(PP, JP, RP, AP) {
+         var fP, sP, SP;
+         this.removeBoard(PP, JP, RP);
+         const GP = this.bloxd.blockDataOwner.getBlockData(PP, JP, RP),
+           lP = null !== (fP = null === GP || void 0 === GP || null === (sP = GP.persisted.shared.text) || void 0 === sP ? void 0 : sP.toString()) && void 0 !== fP ? fP : "",
+           wP = null !== (SP = null === GP || void 0 === GP ? void 0 : GP.persisted.shared.textSize) && void 0 !== SP ? SP : 0;
+         this.addBoardTextEntity([PP, JP, RP], 25, (() => {
+           const PP = {
+             position: bP.Cy.Zero(),
+             rotation: bP.Cy.Zero(),
+             rg: bP.Cy.One()
+           };
+           let JP;
+ ... (1 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L616-L619` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1426-L1427) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L616-L619)

```diff
-             timeMs: xx.timeMs,
-             position: [...xx.position],
-             keyframe: xx,
-             easing: (0, Ux.n)(null !== (px = xx.easing) && void 0 !== px ? px : "linear")
+             mesh: JP,
+             offset: [.5 + PP.position.x, .5 + PP.position.y, .5 + PP.position.z]
```

#### 60. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L621-L649` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1429) · [Before (L621-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L621-L649)

```diff
-         }));
-         const Zx = this.nodes[0],
-           Px = this.nodes[this.nodes.length - 1],
-           bx = gx && this.nodes.length > 1;
-         bx && !ex(Zx.keyframe, Px.keyframe) && this.nodes.push({
-           ...Zx,
-           timeMs: Px.timeMs + (Px.timeMs - Zx.timeMs) / (this.nodes.length - 1)
-         }), this.loopMs = bx ? this.nodes[this.nodes.length - 1].timeMs - Zx.timeMs : 0, this.prevNodes = this.nodes.map(((xx, px) => this.neighbour(px, -1))), this.nextNodes = this.nodes.map(((xx, px) => this.neighbour(px, 1))), this.prevGaps = this.prevNodes.map(((xx, px) => xx … [truncated]
-           const gx = this.prevNodes[px],
-             Zx = this.nextNodes[px];
-           return function(xx, px, gx, Zx, Px, Ux) {
-             if (Ux[0] = 0, Ux[1] = 0, Ux[2] = 0, !xx && !gx) return Ux;
-             const bx = null !== xx && void 0 !== xx ? xx : Lx(null !== gx && void 0 !== gx ? gx : px, px),
-               Fx = null !== gx && void 0 !== gx ? gx : Lx(null !== xx && void 0 !== xx ? xx : px, px),
-               fx = xx ? Zx : Px,
-               zx = gx ? Px : Zx,
- ... (13 more removed lines; see GitHub link above)
+         }))
```

#### 61. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L651-L653` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1431) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L651-L653)

```diff
-       sample(xx, px, gx, Zx) {
-         const Px = this.findSegment(this.pathTime(xx));
-         this.samplePosition(Px, Zx.position), this.aim.sample(Px, px, Zx);
+       addNoticeboardText(PP, JP, RP) {
```

#### 62. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L655-L656` → after: `L1433-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1433-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1433-L1436) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L655-L656)

```diff
-           beforeIndex: Ux,
-           afterIndex: bx
+           anchor: AP,
+           rot: fP,
+           width: GP,
+           height: lP
```

#### 63. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L658-L673` → after: `L1438-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1438-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1438-L1456) · [Before (L658-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L658-L673)

```diff
-         Zx.fov = Cx(Px, Ux >= 0 ? this.fovAt(Ux, gx) : 0, this.fovAt(Px.index, gx), this.fovAt(Px.toIndex, gx), bx >= 0 ? this.fovAt(bx, gx) : 0, Ux >= 0, bx >= 0)
-       }
-       pathTime(xx) {
-         const px = this.nodes[0].timeMs;
-         if (this.loopMs <= 0 || xx <= px) return xx;
-         const gx = xx - px;
-         return px + gx - this.loopMs * Math.floor(gx / this.loopMs)
-       }
-       findSegment(xx) {
-         const px = this.nodes,
-           gx = this.segment;
-         let Zx = gx.index;
-         for (xx < px[Zx].timeMs && (Zx = 0); Zx < px.length - 2 && px[Zx + 1].timeMs <= xx;) Zx++;
-         const Px = Math.min(Zx + 1, px.length - 1),
-           bx = px[Px].timeMs - px[Zx].timeMs;
-         return gx.index = Zx, gx.toIndex = Px, gx.segmentMs = bx, gx.u = bx > 0 ? (0, Ux.m)((xx - px[Zx].timeMs) / bx, px[Zx].easing) : 1, gx.curved = this.smooth && bx > 0, gx.beforeIndex = this.prevNodes[Zx], gx.afterIndex = this.nextNodes[Px], gx.beforeMs = this.prevGaps[Zx],  … [truncated]
+         this.removeBoard(...AP);
+         const {
+           faceOffset: wP
+         } = sP.l.find((JP => {
+           let {
+             root: RP
+           } = JP;
+           return RP === this.bloxd.getMetaInfo(PP.rootId).rootName
+         })), [IP, , gP] = sP.u[fP][1], [jP, vP] = sP.m[fP], yP = wP + .01, zP = [.5 + IP * (GP - 1) / 2 + jP * yP, .5 - (lP - 1) / 2, .5 + gP * (GP - 1) / 2 + vP * yP];
+         JP = (0, SP.p)(JP, RP, GP, lP);
+         const pP = (0, SP.u)(GP, lP),
+           xP = Math.min(256, 1024 / Math.max(pP.width, pP.height));
+         this.addBoardTextEntity(AP, 25 + Math.max(GP, lP), (() => {
+           const PP = this.createBoardTextPlane(JP, RP, pP.width, pP.height, xP);
+           return PP.rotation = new bP.Cy(0, (fP + 1) * Math.PI / 2, 0), {
+             mesh: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L675` → after: `L1458-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1458-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1458-L1470) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L675)

```diff
-       samplePosition(xx, px) {
+       createBoardTextPlane(PP, JP, RP, AP, sP) {
+         const {
+           og: GP
+         } = this.mj, {
+           Rp: lP
+         } = GP, wP = Math.round(sP * RP), IP = Math.round(sP * AP), gP = (0, CP.f)(this.mj, "BoardDynamicTexture", wP, IP, {
+           mipped: ZP.d.trilinear,
+           unmipped: ZP.d.bilinear
+         }), jP = (0, HP.o)(GP, "BoardPlane", (0, nP.h)({
+           width: RP,
+           height: AP
+         })), vP = sP / 256, yP = (0, DP.h)(gP);
+         fP.e.fontSize = SP.c[JP].ingameFontSize * vP, fP.e.fontWeight = "bold", fP.e.font = "'Jetbrains Mono', monospace", oP.featureFlags.canSeePlayerWrittenText && fP.e.drawText(yP, PP, 0, (-10 - 7 * JP) * vP, wP, IP), (0, CP.k)(gP);
```

#### 65. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L677-L683` → after: `L1472-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1472-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1472-L1488) · [Before (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L677-L683)

```diff
-           fromTangent: gx,
-           toTangent: Zx,
-           curved: Px
-         } = xx, Ux = this.nodes[xx.index].position, bx = this.nodes[xx.toIndex].position;
-         nx(this.velocities[xx.index], Ux, bx, xx.segmentMs, Px, gx), nx(this.velocities[xx.toIndex], Ux, bx, xx.segmentMs, Px, Zx);
-         const Fx = xx.u;
-         for (let fx = 0; fx < 3; fx++) px[fx] = Px ? Yx(Ux[fx], gx[fx], bx[fx], Zx[fx], Fx) : Ux[fx] + (bx[fx] - Ux[fx]) * Fx
+           mirror: zP
+         } = (0, QP.d)({
+           name: "mat",
+           Rp: lP,
+           sets: {
+             specularColor: [0, 0, 0],
+             ambientColor: [1.1, 1.1, 1.1],
+             diffuseColor: [.4, .4, .4],
+             ...(0, CP.h)(gP)
+           },
+           features: PP => {
+             (0, CP.d)(PP, "boards")
+           },
+           unrendered: !0,
+           freeze: !0
+         });
+ ... (1 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L685-L687` → after: `L1490-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1490-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1490-L1515) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L685-L687)

```diff
-       fovAt(xx, px) {
-         var gx;
-         return null !== (gx = this.nodes[xx].keyframe.fov) && void 0 !== gx ? gx : px
+       addBoardTextEntity(PP, JP, RP) {
+         const {
+           pY: AP
+         } = this.mj, fP = AP.add(PP, 1, 1);
+         let sP = null;
+         AP.oV(fP, "hidingMeshManager", {
+           addMeshComponent: () => {
+             if ((0, MP.d)(this.mj)) return;
+             const {
+               mesh: PP,
+               offset: JP
+             } = RP();
+             sP = PP, AP.oV(fP, AP.names.mesh, {
+               mesh: PP,
+               offset: JP
+             })
+ ... (10 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L689-L692` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1517-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1517-L1520) · [Before (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L689-L692)

```diff
-       neighbour(xx, px) {
-         const gx = this.nodes.length - 1,
-           Zx = xx + px;
-         return Zx >= 0 && Zx <= gx ? Zx : this.loopMs <= 0 || gx < 2 ? -1 : Zx < 0 ? gx - 1 : 1
+       removeBoard(PP, JP, RP) {
+         const AP = [PP, JP, RP];
+         for (const fP of this.bloxd.pY.YV("isBoard"))
+           if (LP().squaredDistance(this.bloxd.pY.YH(fP.rV), AP) < .01) return void this.bloxd.pY.deleteEntity(fP.rV)
```

#### 68. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L694-L698` → after: `L1522-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1522-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1522-L1525) · [Before (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L694-L698)

```diff
-       gapMs(xx, px) {
-         const gx = this.nodes.length - 1;
-         if (1 === px) {
-           const px = xx === gx ? 0 : xx;
-           return this.nodes[px + 1].timeMs - this.nodes[px].timeMs
+       removeBoardsInChunk(PP, JP, RP) {
+         for (const AP of this.bloxd.pY.YV("isBoard")) {
+           const [fP, sP, SP] = (0, cP.W)(this.bloxd.pY.YH(AP.rV));
+           fP === PP && sP === JP && SP === RP && this.bloxd.pY.deleteEntity(AP.rV)
```

#### 69. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L712-L713` → after: `L1528-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1528-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1528-L1539) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L712-L713)

```diff
-       aimPoint(xx) {
-         return "string" !== typeof xx ? (0, fx.p)(xx, 3) ? xx : null : this.resolve(xx, this.readAimPoint, this.lastAimPoints)
+       getThrowableMesh(PP) {
+         const JP = function(PP) {
+             return "Fireball" === PP ? lP("Fireball Block", .95) : "RPG" === PP ? lP("Rocket", .5) : "Obby RPG" === PP ? lP("Obby Rocket", .5) : "Super RPG" === PP ? lP("Super Rocket", .7) : "Grenade Launcher" === PP ? lP("Grenade", .357) : "Iceball" === PP ? lP("Iceball Block",  … [truncated]
+               item: "Bullet",
+               scale: 2,
+               billboard: !1,
+               thrownRole: !1
+             } : lP(PP, .13, !0)
+           }(PP),
+           RP = UP.i.itemsClient[JP.item],
+           AP = JP.thrownRole ? RP.getMeshWithRole(JP.scale, TP.b.thrown) : RP.getMesh(JP.scale);
+         return JP.billboard && (AP.billboardMode = hP.d.BILLBOARDMODE_Y), AP
```

#### 70. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L715-L717` → after: `L1541-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1541-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1541-L1544) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L715-L717)

```diff
-       currentAimPoint(xx) {
-         const px = "string" === typeof xx ? this.ys.getEntityAimPoint(xx) : xx;
-         return px && (0, fx.p)(px, 3) ? px : null
+       newMeshParticleSystem(PP, JP) {
+         const RP = this.mj.og.YM(),
+           AP = this.newParticleSystem(RP, JP);
+         return AP.emitter = PP, AP.emitRate = JP.emitRate, AP
```

#### 71. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L719-L720` → after: `L1546-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1546-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1546-L1559) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L719-L720)

```diff
-       feetPosition(xx) {
-         return this.resolve(xx, this.readFeet, this.lastFeet)
+       newParticleSystem(PP, JP) {
+         const RP = Math.ceil("manualEmitCount" in JP ? JP.manualEmitCount : JP.emitRate * JP.maxLifeTime),
+           AP = this.mj.og.QV(`${JP.texture}|minLifetime${JP.minLifeTime}`, RP);
+         if (AP.texture = (0, ZP.n)(PP, (0, zP.g)(JP.texture)), "timeFraction" in JP.colorGradients[0])
+           for (const fP of JP.colorGradients) {
+             const PP = fP.maxColor ? (0, XP.h)(fP.maxColor) : void 0;
+             AP.addColorGradient(fP.timeFraction, (0, XP.h)(fP.minColor), PP)
+           } else {
+             const PP = .99;
+             AP.addColorGradient(1, (0, XP.j)(255, 255, 255, PP), (0, XP.j)(255, 255, 255, 1)), AP.useRampGradients = !0, AP.addColorRemapGradient(0, PP, 1), AP.addColorRemapGradient(1, PP, 1), rP.b.applyRampColoursToPSystem(AP, JP.colorGradients.map((PP => PP.color)))
+           }
+         AP.blendMode = JP.blendMode, AP.minLifeTime = JP.minLifeTime, AP.maxLifeTime = JP.maxLifeTime, AP.minEmitPower = JP.minEmitPower, AP.maxEmitPower = JP.maxEmitPower, AP.minSize = JP.minSize, AP.maxSize = JP.maxSize, AP.gravity = new bP.Cy(JP.gravity[0], JP.gravity[1], JP.g … [truncated]
+         for (const fP of JP.velocityGradients) AP.addVelocityGradient(fP.timeFraction, fP.factor, fP.factor2);
+         return AP
```

#### 72. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L722-L724` → after: `L1561-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1561-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1561-L1565) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L722-L724)

```diff
-       heading(xx) {
-         const px = yx(this.lastHeadings, xx, this.ys.getEntityHeading(xx));
-         return void 0 !== px ? px : xx === this.ys.localPlayerId ? 0 : this.heading(this.ys.localPlayerId)
+       newSingleBurstParticleSystem(PP) {
+         const JP = this.mj.og.YM(),
+           RP = this.newParticleSystem(JP, PP);
+         (0, XP.s)(this.mj, RP), RP.createBoxEmitter(new bP.Cy(Math.min(PP.dir1[0], PP.dir2[0]), Math.min(PP.dir1[1], PP.dir2[1]), Math.min(PP.dir1[2], PP.dir2[2])), new bP.Cy(Math.max(PP.dir1[0], PP.dir2[0]), Math.max(PP.dir1[1], PP.dir2[1]), Math.max(PP.dir1[2], PP.dir2[2])), ne … [truncated]
+         new rP.c(RP, PP.maxLifeTime).emitAmount(PP.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(PP)
```

#### 73. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L726-L728` → after: `L1567-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1567-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1567-L1572) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L726-L728)

```diff
-       pitch(xx) {
-         var px;
-         return null !== (px = yx(this.lastPitches, xx, this.ys.getEntityPitch(xx))) && void 0 !== px ? px : 0
+       tryRetainParticleShader(PP) {
+         if (PP instanceof aP.e) return !1;
+         const JP = `${PP.blendMode}|${PP.useRampGradients}`,
+           RP = zJ.warmParticleShaderKeys,
+           AP = this.mj.og.YM();
+         return zJ.warmedForScene !== AP && (zJ.warmedForScene = AP, RP.clear()), !(RP.has(JP) || RP.size >= zJ.MAX_WARM_PARTICLE_SHADERS) && (RP.add(JP), !0)
```

#### 74. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L730-L732` → after: `L1574-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1574-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1574-L1824) · [Before (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L730-L732)

```diff
-       lookHeading(xx) {
-         var px;
-         return null !== (px = yx(this.lastLookHeadings, xx, this.ys.getEntityLookHeading(xx))) && void 0 !== px ? px : this.heading(xx)
+       getEntityMesh(PP, JP, RP) {
+         const AP = this.mj.og.YM();
+         if ("BloxdBlock" === PP) {
+           var fP, sP, SP;
+           const PP = Array.isArray(JP.size) ? JP.size[1] : JP.size,
+             AP = null !== (fP = JP.meshOffset) && void 0 !== fP ? fP : LP().cj(0, PP / 2, 0),
+             GP = PP + .3,
+             lP = IJ(this.mj, JP.blockName, JP.size);
+           if ("number" === typeof lP) return RP(lP), {
+             WU: lP,
+             mesh: null,
+             meshOffset: AP,
+             nameYOffset: GP
+           };
+           if (null !== lP) {
+             return {
+ ... (235 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L734-L737` → after: `L1826-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1826-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1826-L1849) · [Before (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L734-L737)

```diff
-       resolve(xx, px, gx) {
-         const Zx = px(xx);
-         let Px = gx.get(xx);
-         return Zx && (0, fx.p)(Zx, 3) ? (Px || (Px = [0, 0, 0], gx.set(xx, Px)), Px[0] = Zx[0], Px[1] = Zx[1], Px[2] = Zx[2], Px) : Px || (xx === this.ys.localPlayerId ? null : this.resolve(this.ys.localPlayerId, px, gx))
+       getParticleEmitter(PP, JP, RP) {
+         const AP = `ParticleEmitter|${JSON.stringify(PP)}`,
+           fP = this.mj.og.YM(),
+           sP = zJ.sourcesFor(fP);
+         if (!sP.particleEmitter) {
+           const PP = (0, HP.o)(this.mj.og, `${AP}EntityMesh`, (0, nP.c)({
+             width: 1,
+             height: 1,
+             depth: 1
+           }));
+           PP.visibility = 0, PP.Qy = !0, PP.Uy = !0, PP.lD(!1), PP.sp = !1, (0, WP.f)(PP) || PP.YM().GV(PP), (0, KP.e)(PP), sP.particleEmitter = PP
+         }
+         const SP = sP.particleEmitter.createInstance(`${AP}EntityMeshInstance`);
+         SP.rg.set(PP.width, PP.height, PP.depth), SP.sp = !1, SP.position.set(0, 0, 0);
+         const GP = this.newMeshParticleSystem(SP, PP);
+         if ((0, cP.J)(PP.dir1) || (GP.direction1._x = PP.dir1[0], GP.direction1._y = PP.dir1[1], GP.direction1._z = PP.dir1[2]), (0, cP.J)(PP.dir2) || (GP.direction2._x = PP.dir2[0], GP.direction2._y = PP.dir2[1], GP.direction2._z = PP.dir2[2]), "ring" === PP.emitterShape && (GP. … [truncated]
+ ... (8 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L740-L744` → after: `L1852-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1852-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1852-L1901) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L740-L744)

```diff
-     const Jx = 20 * Math.PI / 180,
-       Qx = Math.cos(Jx);
-     class Kx {
-       constructor() {
-         this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
+     zJ.sourcesByScene = new WeakMap, zJ.MAX_WARM_PARTICLE_SHADERS = 12, zJ.warmParticleShaderKeys = new Set, zJ.warmedForScene = null;
+     var pJ = RP(41973),
+       xJ = RP(36),
+       LJ = RP(1481),
+       HJ = RP(756),
+       ZJ = RP(6143),
+       nJ = RP(41578),
+       DJ = RP(41715),
+       TJ = RP(433),
+       hJ = RP(134),
+       aJ = RP(42173),
+       YJ = RP(3435),
+       iJ = RP(43833);
+     class WJ extends YJ.EventEmitter {
+       constructor(PP, JP) {
+         super(), JP = JP || {}, this.mj = PP;
+ ... (34 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L746-L754` → after: `L1903-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1903-L1904) · [Before (L746-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L746-L754)

```diff
-       update(xx, px, gx, Zx) {
-         this.advance(Zx);
-         const Px = this.slice;
-         xx < px && (xx < this.nearest[Px] || !this.holdsAlong(Px, gx)) && (this.nearest[Px] = xx, this.nearestDir.set(gx, 3 * Px));
-         let Ux = Math.min(xx, px);
-         for (let fx = 0; fx < 8; fx++) this.nearest[fx] < Ux && this.holdsAlong(fx, gx) && (Ux = this.nearest[fx]);
-         const bx = this.distance,
-           Fx = bx < 0 || Ux <= bx ? Ux : Ux + (bx - Ux) * Math.exp(-Zx / 150);
-         return px - Fx < .001 ? (this.reset(), px) : (this.distance = Fx, Fx)
+       y_(PP) {
+         this.element.appendChild(PP)
```

#### 78. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L756-L757` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1906-L1908) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L756-L757)

```diff
-       reset() {
-         this.distance = -1, this.clearHold()
+       Mq() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         PP || (this.mj.camera.v_ = !0), this.kY.yx = !!PP && this.P_
```

#### 79. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L760` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1911) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L760)

```diff
-         this.distance = xx.distance, this.nearest.set(xx.nearest), this.nearestDir.set(xx.nearestDir), this.slice = xx.slice, this.sliceLeftMs = xx.sliceLeftMs
+         this.kY.A_ = !!PP && this.R_ && this.P_
```

#### 80. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L762-L763` → after: `L1913-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1913-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1913-L1914) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L762-L763)

```diff
-       clearHold() {
-         this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
+       get qE() {
+         return this.XE.qE
```

#### 81. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L765-L767` → after: `L1916-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1916-L1917) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L765-L767)

```diff
-       holdsAlong(xx, px) {
-         const gx = 3 * xx;
-         return px[0] * this.nearestDir[gx] + px[1] * this.nearestDir[gx + 1] + px[2] * this.nearestDir[gx + 2] >= Qx
+       get R6() {
+         return this.XE.R6
```

#### 82. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L769-L772` → after: `L1919-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1919-L1923) · [Before (L769-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L769-L772)

```diff
-       advance(xx) {
-         if (xx >= 400) this.clearHold();
-         else
-           for (this.sliceLeftMs -= xx; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
+       get w6() {
+         return this.XE.w6
+       }
+       get JY() {
+         return this.XE.JY
```

#### 83. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L778-L779` → after: `L1935-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1935-L1936) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L778-L779)

```diff
-         heading: xx.heading,
-         pitch: xx.pitch
+         element: RP,
+         canvas: OJ(RP)
```

#### 84. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L783-L784` → after: `L1940-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1940-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1940-L1942) · [Before (L783-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L783-L784)

```diff
-     function tx(xx, px) {
-       Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) || (0, Px.o)(px, xx)
+     function OJ(PP) {
+       var JP = PP.querySelector("canvas");
+       return JP || ((JP = document.createElement("canvas")).style.position = "absolute", JP.style.left = "0px", JP.style.top = "0px", JP.style.height = "100%", JP.style.width = "100%", JP.id = "noa-canvas", PP.insertBefore(JP, PP.firstChild)), JP
```

#### 85. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L786-L790` → after: `L1944-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1944-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1944-L1962) · [Before (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L786-L790)

```diff
- 
-     function Ox(xx, px, gx, Zx, Ux) {
-       if (px) return void(0, Px.r)(px, Ux);
-       const bx = Zx.aimPoint(gx);
-       bx && (0, Px.A)(xx, bx, Ux)
+     RP(43837);
+     class rJ extends YJ.EventEmitter {
+       constructor() {
+         super(...arguments), this.snapshots = [], this.depth = 0
+       }
+       x_(PP, JP) {
+         const RP = this._events[PP];
+         if (void 0 === RP) return;
+         if ("function" === typeof RP) return void RP.call(this, JP);
+         const AP = RP.length,
+           fP = this.snapshots[this.depth] ??= [];
+         for (let sP = 0; sP < AP; sP++) fP[sP] = RP[sP];
+         this.depth++;
+         try {
+           for (let PP = 0; PP < AP; PP++) fP[PP].call(this, JP)
+         } finally {
+ ... (3 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L793-L794` → after: `L1971-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1971-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1971-L1972) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L793-L794)

```diff
-       constructor(xx, px, gx, Zx) {
-         this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.base = Wx(Zx)
+       constructor(PP, JP, RP, AP, fP, sP, SP) {
+         this.nj = new FJ(PP.base, PP.vec), this.Rg = JP, this.N_ = !0, this.friction = RP, this.restitution = AP, this.gravityMultiplier = fP, this.Nj = sP, this.r_ = !!SP, this.Cj = -1, this.fluidDrag = -1, this.fluidDragVert = -1, this.fluidDragHoriz = -1, this.kj = null, this. … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L796-L799` → after: `L1974-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1974-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1974-L1975) · [Before (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L796-L799)

```diff
-       update(xx, px, gx) {
-         var Zx;
-         const Px = this.settings;
-         (0, fx.g)(Px.position, gx.position), Ox(Px.position, Px.lookDirection, null !== (Zx = Px.lookAt) && void 0 !== Zx ? Zx : this.ys.localPlayerId, this.targets, this.base), px.apply(this.base, gx), gx.fov = Nx(Px, this.ys)
+       loadFromCopy(PP) {
+         this.nj.base[0] = PP.nj.base[0], this.nj.base[1] = PP.nj.base[1], this.nj.base[2] = PP.nj.base[2], this.nj.vec[0] = PP.nj.vec[0], this.nj.vec[1] = PP.nj.vec[1], this.nj.vec[2] = PP.nj.vec[2], this.nj.max[0] = PP.nj.max[0], this.nj.max[1] = PP.nj.max[1], this.nj.max[2] = P … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L801-L802` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1977-L1978) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L801-L802)

```diff
-       continueFrom(xx) {
-         xx instanceof Vx && (0, Px.o)(xx.base, this.base)
+       loadStateFromCopy(PP) {
+         kJ.copy(this.nj.base, PP.nj.base), kJ.copy(this.nj.vec, PP.nj.vec), kJ.copy(this.nj.max, PP.nj.max), kJ.copy(this.Yp, PP.Yp), kJ.copy(this.resting, PP.resting), this.inFluid = PP.inFluid, this.ratioInFluid = PP.ratioInFluid, kJ.copy(this.q_, PP.q_), kJ.copy(this.e_, PP.e_ … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L804-L805` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1980-L1981) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L804-L805)

```diff
-       reset(xx) {
-         tx(this.base, xx)
+       setPosition(PP) {
+         eJ(PP), kJ.subtract(PP, PP, this.nj.base), this.nj.translate(PP), this.B_()
```

#### 90. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L807-L813` → after: `L1983-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1983-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1983-L1984) · [Before (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L807-L813)

```diff
-     }
-     class Mx {
-       constructor(xx, px, gx, Zx) {
-         this.settings = xx, this.ys = px, this.targets = gx, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.TI = [0, 0, 0], this.started = !1, this.pull = new Kx, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
-           heading: 0,
-           pitch: 0
-         }, this.base = Wx(Zx), this.goal = [...Zx.position]
+       YH() {
+         return kJ.clone(this.nj.base)
```

#### 91. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L815-L880` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1986-L1987) · [Before (L815-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L815-L880)

```diff
-       update(xx, px, gx, Zx) {
-         var Ux, bx;
-         const Fx = this.settings,
-           zx = null !== (Ux = Fx.target) && void 0 !== Ux ? Ux : this.ys.localPlayerId,
-           kx = this.targets.feetPosition(zx),
-           sx = "eye" === Fx.anchor,
-           ax = sx && !Fx.lookDirection && void 0 === Fx.lookAt;
-         this.drag.update(Zx);
-         let wx = !1;
-         var Ix, cx;
-         kx && (wx = this.foundFeet && hx(this.lastFeet, kx) > 32 + .1 * xx, (0, fx.g)(kx, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ix = sx ? this.targets.aimPoint(zx) : null) && void 0 !== Ix ? Ix : kx, zx), ax || this.drag.orbit(this.goal, null !== (cx = thi … [truncated]
-         const vx = null !== (bx = Fx.smoothMs) && void 0 !== bx ? bx : 0;
-         !this.started || vx < 1 || wx ? ((0, fx.g)(this.goal, this.smoothed), this.TI.fill(0), this.started = !0) : lx(this.smoothed, this.TI, this.goal, vx, xx), wx && this.pull.reset(), (0, fx.g)(this.smoothed, gx.position);
-         const dx = !0 === Fx.avoidTerrain ? this.pullIn(zx, xx, gx) : 1;
-         let Yx = this.goal;
-         if ("target" === Fx.offsetSpace) Yx = gx.position;
- ... (50 more removed lines; see GitHub link above)
+       applyForce(PP) {
+         eJ(PP), this.q_[0] = this.q_[0] + PP[0], this.q_[1] = this.q_[1] + PP[1], this.q_[2] = this.q_[2] + PP[2], this.B_()
```

#### 92. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L882-L886` → after: `L1989-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1989-L1990) · [Before (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L882-L886)

```diff
-     }
-     class Gx {
-       constructor(xx, px, gx, Zx) {
-         var Px, Ux;
-         this.settings = xx, this.ys = px, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = xx.keyframes.length > 0 ? new Xx(xx.keyframes, null === (Px = xx.smooth) || void 0 === Px || Px, null !== (Ux = xx.loop) && void 0  … [truncated]
+       applyImpulse(PP) {
+         eJ(PP), this.e_[0] = this.e_[0] + PP[0], this.e_[1] = this.e_[1] + PP[1], this.e_[2] = this.e_[2] + PP[2], this.B_()
```

#### 93. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L888-L891` → after: `L1992-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1992-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1992-L1996) · [Before (L888-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L888-L891)

```diff
-       update(xx, px, gx) {
-         this.elapsedMs += xx;
-         const Zx = Nx(this.settings, this.ys);
-         this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Zx, this.base) : this.base.fov = Zx, (0, fx.g)(this.base.position, gx.position), gx.fov = this.base.fov, px.apply(this.base, gx)
+       B_() {
+         this._sleepFrameCount = 10
+       }
+       atRestX() {
+         return this.resting[0]
```

#### 94. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L893-L894` → after: `L1998-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L1998-L1999) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L893-L894)

```diff
-       continueFrom(xx) {
-         xx instanceof Gx && (0, Zx.v)(xx.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = xx.elapsedMs, (0, fx.d)(xx.base, this.base))
+       atRestY() {
+         return this.resting[1]
```

#### 95. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L896-L897` → after: `L2001-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2001-L2002) · [Before (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L896-L897)

```diff
-       reset(xx) {
-         tx(this.base, xx), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
+       atRestZ() {
+         return this.resting[2]
```

#### 96. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L901-L902` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2008-L2013) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L901-L902)

```diff
-     function Sx(xx, px) {
-       return (0, Zx.z)(xx, px)
+     function KJ(PP) {
+       return PP(new dJ([0, 0, 0], [1, 1, 1]), 1, 1, 0, 1, null, !1)
+     }
+ 
+     function BJ() {
+       this.Cj = .1, this.fluidDrag = .4, this.Mj = 2, this.gravity = [0, -10, 0], this.minBounceImpulse = .5
```

#### 97. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L906-L923` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2017-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2017-L2019) · [Before (L906-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L906-L923)

```diff
-         var Zx;
-         this.settings = xx, this.ys = px, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
-         const Px = null !== gx && gx.settings.mode === xx.mode,
-           Ux = Px ? gx.pose : px.getDefaultPose();
-         this.pose = (0, fx.d)(Ux, (0, fx.k)()), this.lastGoodPose = (0, fx.d)(Px ? gx.lastGoodPose : Ux, (0, fx.k)()), this.look = new cx(xx.playerLook), this.targets = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.targets) && void 0 !== Zx ? Zx : new Dx(px);
-         const bx = (0, fx.d)(Ux, (0, fx.k)());
-         Px && gx.look.unapply(bx, bx), this.mode = function(xx, px, gx, Zx) {
-           switch (xx.mode) {
-             case "fixed":
-               return new Vx(xx, px, gx, Zx);
-             case "follow":
-               return new Mx(xx, px, gx, Zx);
-             case "path":
-               return new Gx(xx, px, gx, Zx);
-             case "frame":
-               return new Ix(xx, px, gx, Zx)
- ... (2 more removed lines; see GitHub link above)
+         PP = Object.assign(new BJ, PP), this.gravity = PP.gravity, this.Cj = PP.Cj, this.Mj = PP.Mj, this.fluidDrag = PP.fluidDrag, this.minBounceImpulse = PP.minBounceImpulse, this.bodies = [], this._tickNext = 0, this._tickEnd = 0, this.qj = PP.qj, this.k_ = PP.k_, this.rollbac … [truncated]
+           return new qJ(PP, JP, RP, AP, fP, sP, SP)
+         })), this.testSolid = JP, this.testFluid = RP
```

#### 98. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L925-L926` → after: `L2021-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2021-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2021-L2031) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L925-L926)

```diff
-       update(xx, px) {
-         return this.look.update(xx, px), this.mode.update(xx, this.look, this.pose, px), (0, fx.l)(this.pose) ? (0, fx.d)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNo … [truncated]
+       Kj(PP, JP, RP, AP, fP, sP) {
+         PP = PP || new dJ([0, 0, 0], [1, 1, 1]), "undefined" == typeof JP && (JP = 1), "undefined" == typeof RP && (RP = 1), "undefined" == typeof AP && (AP = 0), "undefined" == typeof fP && (fP = 1);
+         var SP = this.M_(PP, JP, RP, AP, fP, sP);
+         return this.bodies.push(SP), SP
+       }
+       M_(PP, JP, RP, AP, fP, sP) {
+         return new qJ(PP, JP, RP, AP, fP, sP)
+       }
+       Bj(PP) {
+         var JP = this.bodies.indexOf(PP);
+         return !(JP < 0) && (this.bodies.splice(JP, 1), JP < this._tickNext && this._tickNext--, JP < this._tickEnd && this._tickEnd--, PP.nj = PP.Nj = null, !0)
```

#### 99. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L929-L932` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2034) · [Before (L929-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L929-L932)

```diff
- 
-     function ix(xx) {
-       return [0, 0, xx[2], xx[3]]
-     }
+     var CJ = RP(41586);
```

#### 100. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L934-L939` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2036-L2037) · [Before (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L934-L939)

```diff
-       constructor(xx) {
-         this.ys = xx, this.settings = {
-           mode: "default"
-         }, this.pending = null, this.fade = new Fx, this.shot = null, this.blend = null, this.mixed = (0, fx.k)(), this.output = (0, fx.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
-           length: 3
-         }, (() => [0, 0, 0]))
+       constructor(PP, JP, RP) {
+         this.dg = PP, this.maxResident = JP, this.idleSeconds = RP, this.startMs = performance.now(), this.stamp = -1, this.suppliedSinceSync = !1, this.evictedSecond = -1, this.copied = 0, this.capEvicted = 0, this.ticks = 0
```

#### 101. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L941-L969` → after: `L2039-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2039-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2039-L2054) · [Before (L941-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L941-L969)

```diff
-       setSettings(xx) {
-         const px = (0, zx.b)(xx);
-         if ((0, Zx.v)(px, this.pending ? this.pending.settings : this.settings)) return;
-         const gx = Sx(this.settings, px);
-         if (void 0 !== px.transition && !gx) return this.pending = {
-           settings: px,
-           shot: "default" === px.mode ? null : new ux(px, this.ys, null)
-         }, void this.fade.fadeOut(px.transition);
-         const Px = null !== this.pending;
-         this.pending = null, !Px && gx || this.fade.fadeIn(Zx.o.minTransitionFadeMs), this.show(px, !1)
-       }
-       show(xx, px) {
-         var gx, Px;
-         if ((0, Zx.v)(xx, this.settings)) return;
-         const bx = !px && Sx(this.settings, xx);
-         this.settings = xx;
- ... (13 more removed lines; see GitHub link above)
+       syncForTick() {
+         this.ticks++, this.sync()
+       }
+       sync() {
+         const PP = this.clockMs();
+         this.suppliedSinceSync ? (this.suppliedSinceSync = !1, this.setStamp(this.nextStamp(PP))) : PP > this.stamp && this.setStamp(PP);
+         const JP = this.clockMs(),
+           RP = Math.floor(JP / 1e3);
+         RP !== this.evictedSecond && (this.evictedSecond = RP, this.evictTo(this.maxResident, this.idleBefore(JP)))
+       }
+       beforeSupply(PP) {
+         const JP = 2 * this.maxResident,
+           RP = this.clockMs();
+         if (this.dg.Zv() + PP > JP) {
+           const AP = Math.max(1, this.maxResident >> 5);
+           this.evictTo(Math.max(0, JP - Math.max(PP, AP)), this.idleBefore(RP))
```

#### 102. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L972-L973` → after: `L2058-L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2058-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2058-L2059) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L972-L973)

```diff
-       getSettings() {
-         return this.settings
+       stampWithin(PP) {
+         return Math.max(0, this.clockMs() - Math.ceil(PP))
```

#### 103. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L975-L976` → after: `L2061-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2061-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2061-L2062) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L975-L976)

```diff
-       getScreenFade() {
-         return this.fade.getScreen()
+       evictTo(PP, JP) {
+         this.dg.evict(4294967295, JP), this.dg.Zv() > PP && (this.capEvicted += this.dg.evict(PP, JP))
```

#### 104. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L978-L979` → after: `L2064-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2064-L2065) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L978-L979)

```diff
-       getLoadingPositions() {
-         return this.loadingPositions
+       clockMs() {
+         return Math.floor(performance.now() - this.startMs)
```

#### 105. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L981-L982` → after: `L2067-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2067-L2068) · [Before (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L981-L982)

```diff
-       isActive() {
-         return null !== this.shot || null !== this.blend
+       nextStamp(PP) {
+         return Math.max(this.stamp - PP >= 1e3 ? this.stamp : this.stamp + 1, PP)
```

#### 106. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L984-L1037` → after: `L2070-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2070-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2070-L2083) · [Before (L984-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L984-L1037)

```diff
-       update(xx, px) {
-         const gx = Number.isFinite(xx) && xx > 0 ? xx : 0;
-         if (this.fade.advance(gx) && null !== this.pending) {
-           const {
-             settings: xx
-           } = this.pending;
-           this.pending = null, this.show(xx, !0)
-         }
-         this.loadingPositions.length = 0;
-         const Zx = this.pending;
-         if (null !== Zx && void 0 !== Zx && Zx.shot) {
-           const xx = "path" === Zx.settings.mode ? 0 : gx;
-           this.noteLoadingPosition(Zx.shot.update(xx, fx.b).position)
-         }
-         if (!this.isActive()) return this.hasOutput = !1, null;
-         const bx = this.shot ? this.shot.update(gx, px) : this.ys.getDefaultPose();
- ... (38 more removed lines; see GitHub link above)
+       idleBefore(PP) {
+         return Math.max(0, PP - 1e3 * this.idleSeconds)
+       }
+       setStamp(PP) {
+         PP >= 4278190080 && (this.dg.Sv(), this.startMs = performance.now(), this.evictedSecond = -1, PP = 0), PP !== this.stamp && (this.stamp = PP, this.dg.Dv(PP))
+       }
+     }
+     const UJ = new Map;
+     class tJ {
+       constructor(PP) {
+         this.error = PP
+       }
+     }
+     class bJ extends Error {}
```

#### 107. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1039-L1040` → after: `L2085-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2085-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2085-L2086) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1039-L1040)

```diff
-       dW: 0,
-       DW: 0
+       prefix: "wasm physics: ",
+       suffix: ", so the room worker restarts rather than finish in JS"
```

#### 108. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1043-L1048` → after: `L2089-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2089-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2089-L2107) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1043-L1048)

```diff
-     function Ux() {
-       return {
-         position: [0, 0, 0],
-         heading: 0,
-         pitch: 0,
-         fov: 0
+     function EJ(PP, JP, RP, AP, fP, sP) {
+       let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "it runs in JS";
+       if (RP instanceof bJ) throw RP;
+       JP.wasmFailures++;
+       const GP = ! function(PP) {
+         return PP instanceof Error && Object.getPrototypeOf(PP) === Error.prototype
+       }(RP);
+       let lP = RP instanceof Error ? RP.message : String(RP);
+       if (sP.fatal) {
+         if (RP instanceof WebAssembly.RuntimeError && /unreachable/i.test(RP.message) && null === PP.getLastBloxdWasmPanic()) {
+           const JP = PP.takeBloxdWasmRefusedAllocation();
+           JP > 0 && (lP = `alloc_failed ${JP} bytes; ${lP}`)
+         }
+         PP.markBloxdWasmFailed(RP);
+         const {
+           prefix: JP,
+ ... (3 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1052-L1053` → after: `L2114-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2114-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2114-L2122) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1052-L1053)

```diff
-     function bx(xx, px) {
-       return px[0] = xx[0], px[1] = xx[1], px[2] = xx[2], px
+     function uJ(PP, JP, RP, AP) {
+       var fP;
+       let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UJ;
+       const SP = performance.now(),
+         GP = sP.get(PP);
+       if (void 0 !== GP && SP - GP < 6e4) return;
+       sP.set(PP, SP);
+       const lP = JP();
+       AP && console.error(lP), null === (fP = RP.xg) || void 0 === fP || fP.call(RP, lP)
```

#### 110. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1056-L1057` → after: `L2125-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2125-L2126) · [Before (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1056-L1057)

```diff
-     function Fx(xx, px) {
-       return bx(xx.position, px.position), px.heading = xx.heading, px.pitch = xx.pitch, px.fov = xx.fov, px
+     function PR(PP) {
+       return "failed" !== PP.getBloxdWasmStatus()
```

#### 111. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1061` → after: `L2130-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2130-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2130-L2132) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1061)

```diff
-       return Array.isArray(xx) && xx.length === px && xx.every(Number.isFinite)
+       if (PR(PP)) try {
+         JP.free()
+       } catch {} else JP.__destroy_into_raw()
```

#### 112. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1065-L1070` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2147) · [Before (L1065-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1065-L1070)

```diff
-       return fx(xx.position, 3) && Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) && Number.isFinite(xx.fov)
-     }
- 
-     function kx(xx, px, gx, Px, Ux) {
-       for (let Zx = 0; Zx < 3; Zx++) Ux.position[Zx] = xx.position[Zx] + (px.position[Zx] - xx.position[Zx]) * Px;
-       return Ux.heading = (0, Zx.C)(xx.heading + gx * Px), Ux.pitch = xx.pitch + (px.pitch - xx.pitch) * Px, Ux.fov = xx.fov + (px.fov - xx.fov) * Px, Ux
+       return PP / jR | 0
```

#### 113. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1084-L1085` → after: `L2150-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2150-L2151) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1084-L1085)

```diff
-     function fx(xx, px, gx, Zx) {
-       return Number.isFinite(xx) ? Math.min(gx, Math.max(px, xx)) : Zx
+     function yR(PP) {
+       return PP % jR * 16
```

#### 114. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1088-L1089` → after: `L2154-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2154-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2154-L2155) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1088-L1089)

```diff
-     function zx(xx, px, gx) {
-       return void 0 !== xx && Number.isFinite(xx) ? Math.min(gx, Math.max(px, xx)) : void 0
+     function zR(PP) {
+       return PP % jR * 21
```

#### 115. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1092-L1094` → after: `L2158-L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2158-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2158-L2159) · [Before (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1092-L1094)

```diff
-     function kx(xx) {
-       const px = Zx.o.maxCoordinate;
-       return [Math.min(px, Math.max(-px, xx[0])), Math.min(px, Math.max(-px, xx[1])), Math.min(px, Math.max(-px, xx[2]))]
+     function pR() {
+       return !1
```

#### 116. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1097-L1098` → after: `L2162-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2162-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2162-L2164) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1097-L1098)

```diff
-     function sx(xx) {
-       return "string" === typeof xx ? xx : (0, Px.p)(xx, 3) ? kx(xx) : void 0
+     function xR(PP, JP) {
+       var RP = (RP, AP, fP) => null !== JP.F_ && AP <= JP.F_ || PP.testSolid(RP, AP, fP);
+       return RP.solidOwner = PP, RP
```

#### 117. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1102-L1103` → after: `L2167-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2167-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2167-L2169) · [Before (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1102-L1103)

```diff
-     function wx(xx) {
-       return "string" === typeof xx && ax.test(xx)
+     function LR(PP, JP) {
+       var RP = JP.testSolid && JP.testSolid.solidOwner;
+       return (!JP.testSolid || void 0 !== RP && RP !== PP) && (JP.testSolid = xR(PP, JP)), JP.testSolid
```

#### 118. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1107-L1111` → after: `L2183-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2183-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2183-L2185) · [Before (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1107-L1111)

```diff
-       const px = [];
-       if (!Array.isArray(xx)) return px;
-       for (const gx of xx.slice(0, Zx.o.maxFrameTargets)) {
-         const xx = sx(gx);
-         void 0 === xx || "string" === typeof xx && !wx(xx) || px.push(xx)
+       if (null === hR) {
+         const JP = PP.getBloxdWasm();
+         hR = "function" === typeof JP.Cg && "function" === typeof JP.Mg && YR(JP.Cg(), DR) && YR(JP.Mg(), TR), hR || console.error(new Error("wasm physics: the module's layout differs from wasmPhysicsLayout.ts (a stale @bloxd/wasm build?), so physics and picks cannot run in wasm" … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1116-L1120` → after: `L2190-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2190-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2190-L2194) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1116-L1120)

```diff
-     function lx(xx) {
-       if (!(0, Px.p)(xx, 3)) return;
-       const px = Math.max(Math.abs(xx[0]), Math.abs(xx[1]), Math.abs(xx[2])),
-         gx = Math.hypot(xx[0] / px, xx[1] / px, xx[2] / px);
-       return 0 === px || px * gx < Zx.o.minDirectionLength ? void 0 : [xx[0] / px / gx, xx[1] / px / gx, xx[2] / px / gx]
+     function YR(PP, JP) {
+       if (PP.length !== JP.length) return !1;
+       for (let RP = 0; RP < JP.length; RP++)
+         if (PP[RP] !== JP[RP]) return !1;
+       return !0
```

#### 120. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1124` → after: `L2198-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2198-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2198-L2204) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1124)

```diff
-       if (void 0 !== xx) return "string" === typeof xx ? Ux.includes(xx) ? xx : void 0 : (0, Px.p)(xx, 4) ? [fx(xx[0], 0, 1, 0), fx(xx[1], Zx.o.minEasingY, Zx.o.maxEasingY, 0), fx(xx[2], 0, 1, 1), fx(xx[3], Zx.o.minEasingY, Zx.o.maxEasingY, 1)] : "linear"
+       if (Number.isNaN(PP)) return "NaN";
+       if (!Number.isFinite(PP)) return PP > 0 ? "inf" : "-inf";
+       if (0 === PP) return Object.is(PP, -0) ? "-0.0" : "0.0";
+       const JP = Math.abs(PP);
+       if (JP >= 1e16 || JP < 1e-4) return PP.toExponential().replace("e+", "e");
+       const RP = String(PP);
+       return RP.includes(".") ? RP : RP + ".0"
```

#### 121. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1128-L1132` → after: `L2208-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2208-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2208-L2214) · [Before (L1128-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1128-L1132)

```diff
-       if (xx) return {
-         maxYaw: fx(xx.maxYaw, 0, Zx.o.maxPlayerLook, 0),
-         maxPitch: fx(xx.maxPitch, 0, Zx.o.maxPlayerLook, 0),
-         returnMs: zx(xx.returnMs, 0, Zx.o.maxReturnMs)
-       }
+       const JP = ["dir", "base", "max", "left"][PP[0]],
+         RP = [PP[2], PP[3], PP[4]].map(iR).join(", ");
+       return "voxel sweep rejected a move it would never finish: " + JP + "[" + PP[1] + "] of [" + RP + "]"
+     }
+ 
+     function mR(PP, JP) {
+       return PP ? JP : 0
```

#### 122. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1137-L1145` → after: `L2218-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2218-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2218-L2237) · [Before (L1137-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1137-L1145)

```diff
-       var px;
-       if ("object" !== typeof xx || null === xx) return;
-       const gx = Zx.o.maxTransitionMs,
-         Px = Zx.o.minTransitionFadeMs;
-       return {
-         colour: "string" === typeof xx.colour && vx.test(xx.colour) ? xx.colour : Zx.h,
-         outMs: fx(xx.outMs, Px, gx, Px),
-         holdMs: fx(null !== (px = xx.holdMs) && void 0 !== px ? px : 0, 0, gx, 0),
-         inMs: fx(xx.inMs, Px, gx, Px)
+       const JP = mR(PP.N_, 1) | mR(PP.r_, 2) | mR(PP.preventFallOffEdge, 4) | mR(PP.alwaysApplyHorizFriction, 8) | mR(PP.slideOnCollision, 16) | mR(PP.rolledBackLastTick, 32) | mR(PP.depenetrate, 64) | mR(PP.inFluid, lR) | mR(PP.Nj, wR) | mR(PP.kj, 512) | mR(PP.wakeInFluid, gR),
+         RP = PP.F_;
+       return null === RP ? JP : "number" === typeof RP ? JP | IR : null
+     }
+ 
+     function rR(PP, JP, RP, AP, fP) {
+       const sP = yR(RP),
+         SP = zR(RP),
+         GP = PP[sP + AR];
+       AP.ratioInFluid = PP[sP + 8], AP._sleepFrameCount = PP[sP + 9];
+       const lP = AP.resting;
+       lP[0] = PP[sP + RR], lP[1] = PP[sP + RR + 1], lP[2] = PP[sP + RR + 2], XR(AP, "inFluid", GP & lR), XR(AP, "rolledBackLastTick", 32 & GP);
+       const wP = AP.nj;
+       if (wP) {
+         const {
+           base: PP,
+ ... (4 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1149-L1150` → after: `L2247-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2247-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2247-L2249) · [Before (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1149-L1150)

```diff
-     function Yx(xx) {
-       return !0 === xx || void 0
+     function XR(PP, JP, RP) {
+       const AP = 0 !== RP;
+       !!PP[JP] !== AP && (PP[JP] = AP)
```

#### 124. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1154-L1156` → after: `L2253-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2253-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2253-L2255) · [Before (L1154-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1154-L1156)

```diff
-       if ("object" !== typeof xx || null === xx) return !1;
-       const px = xx.lookAt;
-       return Number.isFinite(xx.timeMs) && (0, Px.p)(xx.position, 3) && (void 0 === px || "string" === typeof px || (0, Px.p)(px, 3))
+       var JP;
+       const RP = NR(PP);
+       return 65536 * (null !== (JP = PP.U_) && void 0 !== JP ? JP : 0) + RP
```

#### 125. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1160-L1168` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2259) · [Before (L1160-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1160-L1168)

```diff
-       return {
-         ...xx,
-         timeMs: fx(xx.timeMs, 0, Zx.o.maxPathMs, 0),
-         position: kx(xx.position),
-         lookAt: sx(xx.lookAt),
-         lookDirection: lx(xx.lookDirection),
-         fov: zx(xx.fov, Zx.o.minFov, Zx.o.maxFov),
-         easing: Ix(xx.easing)
-       }
+       return Math.max(PP.mv.length, PP.Wv.length)
```

#### 126. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1171-L1175` → after: `L2262-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2262-L2266) · [Before (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1171-L1175)

```diff
-     function nx(xx) {
-       const px = [];
-       if (!Array.isArray(xx)) return px;
-       for (const gx of xx.slice(0, Zx.o.maxKeyframes)) {
-         if (!qx(gx)) continue;
+     function cR(PP, JP) {
+       const RP = new Uint8Array(PP + 1),
+         AP = new Uint32Array(PP + 2),
+         fP = [];
+       for (let sP = 0; sP <= PP; sP++) {
```

#### 127. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1177` → after: `L2268-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2268-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2268-L2280) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1177)

```diff
-         (0 === px.length || xx.timeMs > px[px.length - 1].timeMs) && px.push(xx)
+         if (RP[sP] = FR(PP), Array.isArray(PP)) {
+           if (PP.length % 6 !== 0) return null;
+           for (const JP of PP) {
+             if ("number" !== typeof JP) return null;
+             fP.push(JP)
+           }
+         }
+         AP[sP + 1] = fP.length
+       }
+       return {
+         kinds: RP,
+         shapeOffsets: AP,
+         shapes: Float64Array.from(fP)
```

#### 128. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1183-L1249` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2285) · [Before (L1183-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1183-L1249)

```diff
-       if ("object" !== typeof xx || null === xx) return {
-         mode: "default"
-       };
-       const px = {
-           blendInMs: zx(xx.blendInMs, 0, Zx.o.maxBlendInMs),
-           blendEasing: Ix(xx.blendEasing),
-           transition: dx(xx.transition),
-           letterbox: Yx(xx.letterbox),
-           hideHud: Yx(xx.hideHud)
-         },
-         gx = {
-           mode: "default",
-           ...px
-         };
-       if ("default" === xx.mode || "fixed" === xx.mode && !(0, Px.p)(xx.position, 3)) return gx;
-       const Ux = {
- ... (51 more removed lines; see GitHub link above)
+       return Array.isArray(PP) ? 2 : PP ? 1 : 0
```

#### 129. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1266-L1277` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2289) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1266-L1277)

```diff
-         this.host = xx, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
-       }
-       get wantsEligible() {
-         return this.bodyIn || this.exitPending
-       }
-       Hs(xx) {
-         const px = xx.bodyInLava,
-           gx = this.prevVy,
-           Px = this.prevHspeed;
-         this.prevVy = (0, Zx.d)(xx.pW, 0), this.prevHspeed = (0, Zx.d)(xx.hspeed, 0);
-         const bx = this.prevEligible;
-         this.prevEligible = xx.eligible, this.primed || (this.primed = !0, this.bodyIn = px, this.inSinceMs = px ? xx.nowMs : 1 / 0, this.outSinceMs = px ? 1 / 0 : -1 / 0, this.lastJumpMs = xx.nowMs), xx.jumped && (this.lastJumpMs = xx.nowMs), px !== this.bodyIn && (this.bodyIn = … [truncated]
+         this.mirror = PP, this.supplied = new Set, this.absentMisses = !1
```

#### 130. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1279-L1280` → after: `L2291-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2291-L2292) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1279-L1280)

```diff
-       reset() {
-         this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
+       Yg() {
+         this.supplied.size > 0 && this.supplied.clear(), this.absentMisses = this.mirror.picksSupplyAbsent
```

#### 131. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1282-L1288` → after: `L2294-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2294-L2295) · [Before (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1282-L1288)

```diff
-       enter(xx, px, gx) {
-         const Ux = xx.nowMs - this.outSinceMs;
-         if (this.outSinceMs = 1 / 0, this.inSinceMs = xx.nowMs, this.exitPending = !1, !xx.eligible || !(xx.nowMs - this.lastJumpMs >= 1e3) || !(Ux >= 1e3) || !(xx.nowMs - this.lastEnterMs >= 1e3)) return;
-         this.lastEnterMs = xx.nowMs;
-         const bx = Math.max(-Math.min((0, Zx.d)(xx.pW, px), px), .5 * Math.max((0, Zx.d)(xx.hspeed, gx), gx)),
-           Fx = Math.min(1, Math.max(0, (0, Zx.d)(bx, 0) / 15));
-         this.host.play(Px, .3 + (.55 - .3) * Fx, .95 + .1 * this.host.random())
+       supply(PP) {
+         PP.missRounds++, this.absentMisses && this.alreadySupplied() && (this.absentMisses = !1), this.mirror.supplyMisses(this.absentMisses ? "generate" : "load")
```

#### 132. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1290-L1314` → after: `L2297-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2297-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2297-L2306) · [Before (L1290-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1290-L1314)

```diff
-     }
-   },
-   42697: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Ux
-     });
-     var Zx = gx(42690),
-       Px = gx(42701);
-     const Ux = [...Zx.e, ...Px.e]
-   },
-   42853: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(3941),
-       Px = gx.n(Zx);
- ... (9 more removed lines; see GitHub link above)
+       alreadySupplied() {
+         const PP = this.mirror.dg,
+           JP = PP.vv(),
+           RP = this.mirror.wasm.wasmView(Int32Array, PP.yv(), 3 * JP);
+         let AP = JP > 0;
+         for (let fP = 0; fP < RP.length; fP += 3) {
+           const PP = `${RP[fP]},${RP[fP+1]},${RP[fP+2]}`;
+           this.supplied.has(PP) || (AP = !1, this.supplied.add(PP))
+         }
+         return AP
```

#### 133. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1336` → after: `L2311-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2311-L2312) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1336)

```diff
-       return px / (2 * Math.tan(gx / 2)) > bx ? xx : zx(xx)
+       if (!JP.b_) throw new Error(`wasm physics: a pick ${RP}, and picks here run only in wasm`);
+       return PP.jsPicks++, JP.b_()
```

#### 134. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1338-L1357` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2314) · [Before (L1338-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1338-L1357)

```diff
- 
-     function zx(xx) {
-       return xx.map((xx => xx.replace(Ux, "/textures/skyBoxes/$1/1024/$2")))
-     }
-   },
-   42701: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => kx,
-       e: () => sx,
-       i: () => ax
-     });
-     var Zx = gx(42692);
-     const Px = "waterEnter",
-       Ux = "waterDive",
-       bx = "waterSwim",
-       Fx = "waterUnder",
- ... (4 more removed lines; see GitHub link above)
+     const eR = null;
```

#### 135. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1360` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2317) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1360)

```diff
-         this.host = xx, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.e … [truncated]
+         this.mirror = PP, this.tables = new Map, this.pickIoView = null, this.rounds = void 0, this.rounds = new kR(PP)
```

#### 136. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1362-L1365` → after: `L2319-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2319-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2319-L2328) · [Before (L1362-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1362-L1365)

```diff
-       Hs(xx) {
-         const px = xx.eligible && xx.bodyInWater,
-           gx = xx.eligible && xx.eyeInWater;
-         this.primed || (this.primed = !0, this.bodyIn = px, this.outSinceMs = px ? 1 / 0 : -1 / 0, this.left(xx.y, !1)), px !== this.bodyIn ? (this.bodyIn = px, px ? this.enter(xx) : (this.outSinceMs = xx.nowMs, this.left(xx.y, xx.onGround || xx.nowMs - this.floorMs <= 500 && xx. … [truncated]
+       pv(PP, JP) {
+         if (!this.mirror.usable()) return qR(PP, JP, "found wasm unusable");
+         let RP;
+         try {
+           RP = this.wasmPick(JP, PP)
+         } catch (AP) {
+           if (AP instanceof tJ) throw AP.error;
+           this.mirror.failed(AP, "a pick", PP), RP = eR
+         }
+         return RP === eR ? qR(PP, JP, "could not settle in wasm") : (PP.wasmPicks++, RP)
```

#### 137. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1367-L1424` → after: `L2330-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2330-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2330-L2347) · [Before (L1367-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1367-L1424)

```diff
-       reset() {
-         if (this.looping) {
-           for (const xx of kx) this.host.stopLoop(xx);
-           this.looping = !1
-         }
-         this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs … [truncated]
-       }
-       left(xx, px) {
-         this.outY = xx, this.outPeak = xx, this.outLanded = px
-       }
-       enter(xx) {
-         const px = xx.nowMs - this.outSinceMs;
-         this.outSinceMs = 1 / 0;
-         const gx = px >= 1e3,
-           Zx = this.outLanded || this.outPeak - this.outY >= 1;
-         (gx || Zx) && (this.swum = 0);
- ... (42 more removed lines; see GitHub link above)
+       wasmPick(PP, JP) {
+         const RP = this.mirror;
+         if (!RP.beforePick()) return eR;
+         const AP = this.table(PP.test);
+         if (AP < 0) return eR;
+         const {
+           origin: fP,
+           direction: sP,
+           offset: SP
+         } = PP, GP = RP.dg, lP = this.rounds;
+         lP.Yg();
+         for (let wP = 0; wP < 64; wP++) {
+           const RP = this.pickIo();
+           RP[0] = fP[0], RP[1] = fP[1], RP[2] = fP[2], RP[3] = sP[0], RP[4] = sP[1], RP[5] = sP[2], RP[6] = PP.maxDistance, RP[7] = SP ? SP[0] : 0, RP[8] = SP ? SP[1] : 0, RP[9] = SP ? SP[2] : 0, RP[10] = AP, RP[11] = lP.absentMisses ? 1 : 0;
+           const wP = GP.pv();
+           if (2 === wP) {
+ ... (2 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1457-L1461` → after: `L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2377) · [Before (L1457-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1457-L1461)

```diff
-       Ux = null !== xx && void 0 !== xx ? xx : Px
-     }
- 
-     function Fx() {
-       return Ux
+       return Number.isInteger(PP) && Math.abs(PP) <= 1073741823
```

#### 139. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1463-L1475` → after: `L2379-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2379-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2379-L2381) · [Before (L1463-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1463-L1475)

```diff
-     const fx = new Set,
-       zx = new Set;
-     let kx = -1;
-     const sx = new Set,
-       ax = new Set;
-     let wx = 0,
-       Nx = 0;
-     const lx = new Set,
-       Ix = new Set;
- 
-     function cx(xx) {
-       return fx.add(xx), () => {
-         fx.delete(xx)
+     class BR {
+       constructor() {
+         this.engine = null, this.offsets = new Float64Array(6), this.source = null, this.desyncVersion = -1, this.types = [], this.walkRects = [], this.cantRects = [], this.nonEmpty = !1, this.valid = !0, this.packedDesyncs = new WeakMap
```

#### 140. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1477-L1483` → after: `L2383-L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2383-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2383-L2387) · [Before (L1477-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1477-L1483)

```diff
-     }
- 
-     function vx(xx, px) {
-       for (const Zx of fx) try {
-         Zx(xx)
-       } catch (gx) {
-         px(gx)
+       setOffsets(PP, JP, RP) {
+         if (!KR(JP[0]) || !KR(JP[1]) || !KR(JP[2])) return !1;
+         this.adopt(PP);
+         const AP = this.offsets;
+         return AP[0] === JP[0] && AP[1] === JP[1] && AP[2] === JP[2] && Object.is(AP[3], RP[0]) && Object.is(AP[4], RP[1]) && Object.is(AP[5], RP[2]) || (AP[0] = JP[0], AP[1] = JP[1], AP[2] = JP[2], AP[3] = RP[0], AP[4] = RP[1], AP[5] = RP[2], PP.Dj(AP[0], AP[1], AP[2], AP[3], AP … [truncated]
```

#### 141. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1485-L1489` → after: `L2389-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2389-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2389-L2404) · [Before (L1485-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1485-L1489)

```diff
-     }
- 
-     function dx(xx) {
-       return zx.add(xx), () => {
-         zx.delete(xx)
+       uploadOverrides(PP, JP) {
+         var RP, AP, fP, sP;
+         this.adopt(PP);
+         const SP = null !== (RP = null === (AP = JP.getDesyncedBlockCount) || void 0 === AP ? void 0 : AP.call(JP)) && void 0 !== RP ? RP : 0,
+           GP = 0 === SP ? 0 : null !== (fP = null === (sP = JP.getDesyncVersion) || void 0 === sP ? void 0 : sP.call(JP)) && void 0 !== fP ? fP : -1;
+         if (JP === this.source && GP === this.desyncVersion && -1 !== GP && function(PP, JP) {
+             let RP = 0;
+             for (const AP of PP)
+               if ("number" === typeof AP && JP[RP++] !== AP) return !1;
+             return RP === JP.length
+           }(JP.I9, this.types) && CR(JP.XJ, this.walkRects) && CR(JP.i9, this.cantRects)) return this.valid;
+         this.source = JP, this.desyncVersion = GP, this.types.length = 0;
+         for (const wP of JP.I9) "number" === typeof wP && this.types.push(wP);
+         if (MR(JP.XJ, this.walkRects), MR(JP.i9, this.cantRects), 0 === SP && 0 === this.types.length && 0 === this.walkRects.length && 0 === this.cantRects.length) return this.nonEmpty && (PP.Zj(), this.nonEmpty = !1), this.valid = !0, !0;
+         const lP = 0 === SP ? QR : this.packDesync(JP, SP, GP);
+         return this.valid = null !== lP, lP && (PP.Tj(lP, Float64Array.from(this.types), Float64Array.from(this.walkRects), Float64Array.from(this.cantRects)), this.nonEmpty = !0), this.valid
```

#### 142. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1491-L1499` → after: `L2406-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2406-L2407) · [Before (L1491-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1491-L1499)

```diff
-     }
- 
-     function Yx(xx, px) {
-       const gx = kx < 0 ? 0 : xx - kx;
-       kx = xx;
-       for (const Px of zx) try {
-         Px(gx)
-       } catch (Zx) {
-         px(Zx)
+       adopt(PP) {
+         PP !== this.engine && (this.engine = PP, this.offsets.fill(NaN), this.source = null, this.nonEmpty = !1, this.valid = !0)
```

#### 143. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1501-L1505` → after: `L2409-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2409-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2409-L2422) · [Before (L1501-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1501-L1505)

```diff
-     }
- 
-     function qx(xx) {
-       return sx.add(xx), () => {
-         sx.delete(xx)
+       packDesync(PP, JP, RP) {
+         var AP;
+         const fP = this.packedDesyncs.get(PP);
+         if (fP && fP.version === RP && -1 !== RP) return fP.packed;
+         let sP = new Int32Array(4 * JP),
+           SP = 0;
+         return null === (AP = PP.forEachDesyncedBlock) || void 0 === AP || AP.call(PP, ((PP, JP, RP, AP) => {
+           !sP || SP >= sP.length || ! function(PP, JP, RP, AP) {
+             return UR(PP) && UR(JP) && UR(RP) && Number.isInteger(AP) && AP >= 0 && AP <= 65535
+           }(PP, JP, RP, AP) ? sP = null : (sP[SP++] = PP, sP[SP++] = JP, sP[SP++] = RP, sP[SP++] = AP)
+         })), sP && SP !== sP.length && (sP = null), this.packedDesyncs.set(PP, {
+           version: RP,
+           packed: sP
+         }), sP
```

#### 144. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1509-L1511` → after: `L2427-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2427-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2427-L2432) · [Before (L1509-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1509-L1511)

```diff
-     function hx(xx) {
-       return ax.add(xx), () => {
-         ax.delete(xx)
+     function CR(PP, JP) {
+       if (6 * PP.length !== JP.length) return !1;
+       for (let RP = 0; RP < PP.length; RP++) {
+         const AP = PP[RP];
+         for (let PP = 0; PP < 6; PP++)
+           if (!Object.is(AP[PP], JP[6 * RP + PP])) return !1
```

#### 145. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1513-L1517` → after: `L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2434) · [Before (L1513-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1513-L1517)

```diff
-     }
-     let nx = 0;
- 
-     function ox(xx) {
-       nx += xx
+       return !0
```

#### 146. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1520-L1522` → after: `L2437-L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2437-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2437-L2440) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1520-L1522)

```diff
-     function Lx() {
-       const xx = nx;
-       return nx = 0, xx
+     function MR(PP, JP) {
+       JP.length = 0;
+       for (const RP of PP)
+         for (let PP = 0; PP < 6; PP++) JP.push(RP[PP])
```

#### 147. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1526-L1528` → after: `L2444-L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2444-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2444-L2786) · [Before (L1526-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1526-L1528)

```diff
-       return lx.add(xx), () => {
-         lx.delete(xx)
-       }
+       return PP === (0 | PP)
+     }
+     const tR = new Uint8Array(0);
+     class bR {
+       constructor(PP, JP, RP, AP, fP) {
+         var sP;
+         this.wasm = PP, this.Hg = JP, this.options = RP, this.label = AP, this.handling = fP, this.dg = void 0, this.eviction = void 0, this.registryState = -1, this.unsupported = !1, this.broken = !1, this.Yy = !1, this.picks = new dR(this), this.unreadable = new Map, this.unloa … [truncated]
+       }
+       static acquire(PP, JP, RP, AP, fP, sP) {
+         if (!aR(RP)) return null;
+         let SP;
+         try {
+           SP = PP()
+         } catch (GP) {
+           return EJ(RP, AP, GP, `${fP} mirror`, "creating it", sP), null
+         }
+ ... (327 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1531-L1533` → after: `L2789-L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2789-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L2789-L3365) · [Before (L1531-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1531-L1533)

```diff
-     function Cx(xx) {
-       return Ix.add(xx), () => {
-         Ix.delete(xx)
+     function JA(PP, JP) {
+       PP[0] = JP[0], PP[1] = JP[1], PP[2] = JP[2]
+     }
+     var RA = RP(43850);
+     class AA {
+       constructor(PP, JP, RP) {
+         this.physics = PP, this.d = JP, this.f = RP
+       }
+       f64Rows() {
+         return this.d
+       }
+       f32Rows() {
+         return this.f
+       }
+     }
+     class fA extends PA {
+ ... (561 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1537-L1538` → after: `L39379-L39385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39379-L39385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39379-L39385) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1537-L1538)

```diff
-     function Hx() {
-       wx = 0, Nx = 0, kx = -1
+     function GP(PP, JP, RP) {
+       const AP = "Slab" === RP ? vP : IP,
+         fP = {};
+       return JP.forEach((JP => {
+         const sP = `${JP} ${PP}`;
+         Object.assign(fP, AP(`${sP} ${RP}`, sP))
+       })), fP
```

#### 150. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1542-L1545` → after: `L39389-L39396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39389-L39396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39389-L39396) · [Before (L1542-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1542-L1545)

```diff
-       if ("paced" === xx) return Nx += px, null;
-       if ("drawn" !== xx && "skipped" !== xx) return null;
-       const gx = px + Nx;
-       return Nx = 0, gx
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       const AP = {};
+       return JP.forEach((JP => {
+         AP[`${JP} ${PP}`] = [{
+           item: "Maple Wood Planks",
+           amt: RP
+         }]
+       })), AP
```

#### 151. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1548-L1577` → after: `L39399-L39408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39399-L39408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39399-L39408) · [Before (L1548-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1548-L1577)

```diff
-     function ex(xx, px, gx, Px) {
-       const Ux = (0, Zx.g)(px),
-         bx = xx > 0 ? performance.now() : 0;
-       for (let Zx = 0; Zx < xx; Zx++)
-         for (const xx of lx) try {
-           xx()
-         } catch (Fx) {
-           Px(Fx)
-         }
-       if (xx > 0 && ox(performance.now() - bx), null !== gx) {
-         for (const xx of sx) try {
-           xx(gx)
-         } catch (Fx) {
-           Px(Fx)
-         }
-         wx += gx
- ... (14 more removed lines; see GitHub link above)
+     function wP(PP, JP, RP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: RP
+           }],
+           produces: 4,
+           station: "Artisan Bench"
+         }]
```

#### 152. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1590-L1595` → after: `L39412-L39413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39412-L39413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39412-L39413) · [Before (L1590-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1590-L1595)

```diff
-     function Ux(xx) {
-       let {
-         action: px,
-         flags: gx
-       } = xx;
-       return "mid-fire" === px && 0 !== (gx & Zx.c.AltLeftClick)
+     function IP(PP, JP) {
+       return wP(PP, JP, 3)
```

#### 153. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1599-L1601` → after: `L39416-L39425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39416-L39425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39416-L39425) · [Before (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1599-L1601)

```diff
-     function Fx(xx) {
-       return bx.add(xx), () => {
-         bx.delete(xx)
+     function gP(PP, JP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: 5
+           }],
+           produces: 3,
+           station: "Workbench"
+         }]
```

#### 154. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1605-L1932` → after: `L39429-L39438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39429-L39438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39429-L39438) · [Before (L1605-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1605-L1932)

```diff
-     function fx(xx) {
-       const px = Px.d[255 & xx];
-       if (void 0 === px) return;
-       const gx = xx >>> 8 & 255,
-         Ux = {
-           action: px,
-           down: 0 !== (gx & Zx.c.Down),
-           flags: gx,
-           press: xx >>> 16
-         };
-       for (const Zx of bx) Zx(Ux)
-     }
-   },
-   6839: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Px,
- ... (312 more removed lines; see GitHub link above)
+     function jP(PP, JP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: 4
+           }],
+           produces: 1,
+           station: "Workbench"
+         }]
```

#### 155. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1938-L1943` → after: `L39443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39443) · [Before (L1938-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1938-L1943)

```diff
-       var gx;
-       let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
-       let Ux = 0;
-       for (const Px of fx.values()) Ux |= Px;
-       return (0, Px.J)(xx, Ux & xx)
+       return wP(PP, JP, 2)
```

#### 156. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1946` → after: `L39446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39446) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1946)

```diff
-   42840: (xx, px, gx) => {
+   42943: (PP, JP, RP) => {
```

#### 157. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1948` → after: `L39448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39448) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1948)

```diff
-       c: () => Px
+       c: () => AP.d
```

#### 158. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1950-L1990` → after: `L39450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39450) · [Before (L1950-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1950-L1990)

```diff
-     var Zx = gx(909);
- 
-     function Px(xx, px, gx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
-       const ax = Zx.f.Is,
-         wx = Ux - gx;
-       let Nx = wx * (bx - Px);
-       kx.fill(0, 0, Nx);
-       for (let Zx = Math.floor((fx - 1) / ax);
-         (Zx + 1) * ax > Fx; Zx--) {
-         const lx = Zx * ax;
-         for (let Ix = Math.floor(gx / ax); Ix * ax < Ux; Ix++) {
-           const cx = Ix * ax,
-             vx = Math.max(gx - cx, 0),
-             dx = Math.min(Ux - cx, ax);
-           for (let Ux = Math.floor(Px / ax); Ux * ax < bx; Ux++) {
-             const Yx = xx(Ix, Zx, Ux);
- ... (25 more removed lines; see GitHub link above)
+     var AP = RP(898)
```

#### 159. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1992` → after: `L39452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39452) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1992)

```diff
-   36674: (xx, px, gx) => {
+   36872: (PP, JP, RP) => {
```

#### 160. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1996-L2098` → after: `L39455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39455) · [Before (L1996-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L1996-L2098)

```diff
-       f: () => bx,
-       i: () => Px,
-       k: () => Zx
-     });
-     const Zx = {
-         default: {
-           type: "earth",
-           vertexTint: [137, 207, 240]
-         },
-         gloomy: {
-           type: "custom",
-           nx: "/textures/skyBoxes/gloomy/_nx.jpg",
-           ny: "/textures/skyBoxes/gloomy/_ny.jpg",
-           nz: "/textures/skyBoxes/gloomy/_nz.jpg",
-           px: "/textures/skyBoxes/gloomy/_px.jpg",
-           py: "/textures/skyBoxes/gloomy/_py.jpg",
- ... (87 more removed lines; see GitHub link above)
+       f: () => fP
```

#### 161. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2100-L2105` → after: `L39457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39457) · [Before (L2100-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2100-L2105)

```diff
-     const Zx = 64,
-       Px = 8e3,
-       Ux = 20,
-       bx = 10,
-       Fx = 5e3,
-       fx = Fx + 3e3;
+     const AP = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((PP => [PP, `${PP}_block`])));
```

#### 162. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2107-L2112` → after: `L39459-L39461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39459-L39461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39459-L39461) · [Before (L2107-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2107-L2112)

```diff
-     function zx(xx, px) {
-       const gx = JSON.stringify(px);
-       return 0 === xx.length || xx.length > Zx || gx.length > Px ? (console.error(`Not sending game message ${JSON.stringify(xx.slice(0,Zx))}: its type must be 1-${Zx} characters and its data's JSON at most ${Px} (${gx.length})`), null) : {
-         mk: xx,
-         Ek: gx
-       }
+     function fP(PP) {
+       var JP;
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : PP
```

#### 163. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2115` → after: `L39464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39464) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2115)

```diff
-   42986: (xx, px, gx) => {
+   42766: (PP, JP, RP) => {
```

#### 164. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2120-L2123` → after: `L39468-L39469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39468-L39469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39468-L39469) · [Before (L2120-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2120-L2123)

```diff
-     var Zx = gx(488),
-       Px = gx(6026);
-     const Ux = new Set(Px.m),
-       bx = new Map;
+     var AP = RP(3038);
+     const fP = ["none", "idle", "now"];
```

#### 165. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2125-L2129` → after: `L39471-L39506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39471-L39506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39471-L39506) · [Before (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2125-L2129)

```diff
-     function Fx(xx, px) {
-       let gx = bx.get(px);
-       void 0 === gx && (gx = new Map, bx.set(px, gx));
-       let Px = gx.get(xx);
-       return void 0 === Px && (Px = `${xx}${(0,Zx.z)(px)}`, gx.set(xx, Px)), Px
+     function sP() {
+       const PP = () => (0, AP.D)();
+       return {
+         memoryBytes: () => (0, AP.w)().buffer.byteLength,
+         reserveUpFront: JP => PP().sw(JP),
+         reserveAhead: JP => PP().ll(JP),
+         setCeiling: JP => {
+           PP().wg(JP)
+         },
+         lowWater: () => fP[PP().EG()] ?? "none",
+         stats: () => function(PP) {
+           const JP = new Uint32Array((0, AP.w)().buffer, PP, 17),
+             RP = PP => JP[PP] ?? 0,
+             fP = PP => ({
+               upFront: RP(PP),
+               ahead: RP(PP + 1),
+ ... (20 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2132` → after: `L39509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39509) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2132)

```diff
-   42926: (xx, px, gx) => {
+   8741: (PP, JP, RP) => {
```

#### 167. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2141-L2142` → after: `L39517-L39518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39517-L39518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39517-L39518) · [Before (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2141-L2142)

```diff
-       v: () => fx,
-       z: () => Fx
+       t: () => GP,
+       x: () => lP
```

#### 168. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2144-L2147` → after: `L39520-L39523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39520-L39523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39520-L39523) · [Before (L2144-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2144-L2147)

```diff
-     const Zx = ["linear", "easeIn", "easeOut", "easeInOut"],
-       Px = ["feet", "eye"],
-       Ux = ["movement", "camera", "cursor"],
-       bx = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];
+     const AP = ["terrain", "liquid", "model", "sky"],
+       fP = "bloxdSkyLight",
+       sP = "bloxdSky",
+       SP = "bloxdDefaultSkyLight";
```

#### 169. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2149-L2150` → after: `L39525-L39540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39525-L39540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39525-L39540) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2149-L2150)

```diff
-     function Fx(xx, px) {
-       return fx(xx, px, bx)
+     function GP() {
+       const PP = [];
+       for (const JP of [!1, !0])
+         for (const RP of AP) PP.push({
+           strict: JP,
+           program: RP
+         });
+       return PP
+     }
+ 
+     function lP(PP) {
+       return `${PP.strict?"strict":"allow"}.${PP.program}`
+     }
+ 
+     function wP(PP) {
+       return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
```

#### 170. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2154-L2161` → after: `L39544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R39544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L39544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/117.js#L39544) · [Before (L2154-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/117.js#L2154-L2161)

```diff
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       if (xx === px || Number.isNaN(xx) && Number.isNaN(px)) return !0;
-       if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
-       const Zx = xx,
-         Px = px;
-       for (const Ux of new Set([...Object.keys(Zx), ...Object.keys(Px)]))
-         if (!gx.includes(Ux) && !fx(Zx[Ux], Px[Ux])) return !1;
-       return !0
+       return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L4-L1318) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   6814: (xx, px, gx) => {
+   43183: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP,
+       g: () => fP
+     });
+     var AP = RP(42420);
+     const fP = {
+         now: () => performance.now(),
+         after: (PP, JP) => {
+           const RP = setTimeout(JP, PP);
+           return () => {
+             clearTimeout(RP)
+           }
+         }
+       },
+       sP = AP.e / AP.i * 1e3 + 200;
+ ... (1299 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16-L17` → after: `L1441-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1441-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1441-L1443) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L16-L17)

```diff
-       l: () => Bx,
-       p: () => cx,
+       i: () => xP,
+       k: () => DP,
+       n: () => HP,
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19-L20` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1445-L1446) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L19-L20)

```diff
-       t: () => dx,
-       x: () => qx
+       u: () => YP,
+       y: () => iP
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1448) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L22)

```diff
-     var Zx = gx(6816);
+     var AP = RP(6837);
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L31` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1457) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L31)

```diff
-       Ux = null !== xx && void 0 !== xx ? xx : Px
+       sP = null !== PP && void 0 !== PP ? PP : fP
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L123` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1549) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L123)

```diff
-       const Ux = (0, Zx.g)(px),
+       const sP = (0, AP.k)(JP),
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L155` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1581) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L155)

```diff
-   6839: (xx, px, gx) => {
+   6859: (PP, JP, RP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L157-L161` → after: `L1583-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1583-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1583-L1624) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L157-L161)

```diff
-       d: () => Px,
-       h: () => Ux,
-       j: () => bx,
-       k: () => Zx,
-       n: () => Fx
+       e: () => lP,
+       f: () => sP,
+       g: () => GP
+     });
+     var AP = RP(3827),
+       fP = RP(6864);
+ 
+     function sP(PP) {
+       let {
+         action: JP,
+         flags: RP
+       } = PP;
+       return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
+     }
+     const SP = new Set;
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L435-L456` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1898) · [Before (L435-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L435-L456)

```diff
-   44731: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       f: () => Ux,
-       i: () => Px
-     });
-     let Zx = null;
- 
-     function Px(xx) {
-       Zx = xx
-     }
- 
-     function Ux(xx) {
-       Zx === xx && (Zx = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6872: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L459-L460` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1901-L1902) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L459-L460)

```diff
-       f: () => bx,
-       i: () => zx
+       c: () => SP,
+       f: () => wP
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L462-L463` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1904-L1905) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L462-L463)

```diff
-     var Zx = gx(3846),
-       Px = gx(3851);
+     var AP = RP(3827),
+       fP = RP(3833);
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L474` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1916) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L474)

```diff
-           Px !== px && (px = Px, xx(Zx.i.UiCapture, Zx.y.Keyboard, 0, 0, Px ? Zx.y.Keyboard : 0))
+           fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L498` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1940) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L498)

```diff
-       fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
+       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L501` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1943) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L501)

```diff
-       return (0, Px.J)(xx, Ux & xx)
+       return (0, fP.G)(PP, sP & PP)
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L504` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1946) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L504)

```diff
-   44678: (xx, px, gx) => {
+   43179: (PP, JP, RP) => {
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L506-L519` → after: `L1948-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1948-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1948-L1994) · [Before (L506-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L506-L519)

```diff
-       $: () => vx,
-       B: () => Cx,
-       F: () => Lx,
-       G: () => nx,
-       K: () => Bx,
-       L: () => Yx,
-       M: () => qx,
-       N: () => Ix,
-       O: () => Tx,
-       P: () => Xx,
-       T: () => Nx,
-       X: () => Qx,
-       db: () => cx,
-       e: () => Px,
+       d: () => fP
+     });
+     var AP = RP(898);
+ 
+     function fP(PP, JP, RP, fP, sP, SP, GP, lP, wP, IP, gP) {
+       const jP = AP.d.hg,
+         vP = sP - RP;
+       let yP = vP * (SP - fP);
+       IP.fill(0, 0, yP);
+       for (let AP = Math.floor((lP - 1) / jP);
+         (AP + 1) * jP > GP; AP--) {
+         const zP = AP * jP;
+         for (let pP = Math.floor(RP / jP); pP * jP < sP; pP++) {
+           const xP = pP * jP,
+             LP = Math.max(RP - xP, 0),
+             HP = Math.min(sP - xP, jP);
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L521-L529` → after: `L1996-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1996-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L1996-L1998) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L521-L529)

```diff
-       hb: () => dx,
-       j: () => yx,
-       kb: () => hx,
-       l: () => ex,
-       n: () => wx,
-       q: () => lx,
-       s: () => Hx,
-       v: () => ox,
-       x: () => Jx
+       h: () => SP,
+       k: () => fP,
+       m: () => AP
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L533-L561` → after: `L2001-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2001-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L2001-L2105) · [Before (L533-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L533-L561)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (13 more removed lines; see GitHub link above)
+         default: {
+           type: "earth",
+           vertexTint: [137, 207, 240]
+         },
+         gloomy: {
+           type: "custom",
+           nx: "/textures/skyBoxes/gloomy/_nx.jpg",
+           ny: "/textures/skyBoxes/gloomy/_ny.jpg",
+           nz: "/textures/skyBoxes/gloomy/_nz.jpg",
+           px: "/textures/skyBoxes/gloomy/_px.jpg",
+           py: "/textures/skyBoxes/gloomy/_py.jpg",
+           pz: "/textures/skyBoxes/gloomy/_pz.jpg"
+         },
+         interstellar: {
+           type: "custom",
+           nx: "/textures/skyBoxes/interstellar/_nx.jpg",
+ ... (89 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L564-L571` → after: `L2108-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2108-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L2108-L2111) · [Before (L564-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L564-L571)

```diff
-       return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => px(xx))) : xx : Array.from(xx, (xx => px(xx)))
-     }
- 
-     function bx(xx) {
-       if ("string" !== typeof xx) return xx;
-       for (let px = 0; px < xx.length; px++) {
-         const gx = xx.charCodeAt(px);
-         if (gx >= 55296 && gx <= 57343) return fx.decode(Fx.encode(xx))
+       const RP = JSON.stringify(JP);
+       return 0 === PP.length || PP.length > AP || RP.length > fP ? (console.error(`Not sending game message ${JSON.stringify(PP.slice(0,AP))}: its type must be 1-${AP} characters and its data's JSON at most ${fP} (${RP.length})`), null) : {
+         KI: PP,
+         BI: RP
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L686-L687` → after: `L2125-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L2125-L2129) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L686-L687)

```diff
-     function Dx(xx) {
-       return bx(xx)
+     function GP(PP, JP) {
+       let RP = SP.get(JP);
+       void 0 === RP && (RP = new Map, SP.set(JP, RP));
+       let fP = RP.get(PP);
+       return void 0 === fP && (fP = `${PP}${(0,AP.y)(JP)}`, RP.set(PP, fP)), fP
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L690-L692` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L2149-L2150) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L690-L692)

```diff
-     function Jx(xx) {
-       return null === (px = xx) || "object" !== typeof px ? px : [bx(px.mk), bx(px.Ek)];
-       var px
+     function GP(PP, JP) {
+       return lP(PP, JP, SP)
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L695-L697` → after: `L2153-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2153-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/118.js#L2153-L2161) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/118.js#L695-L697)

```diff
-     function Qx(xx) {
-       return null === (px = xx) || "object" !== typeof px ? px : [px.Ab, px.xF, px.pF];
-       var px
+     function lP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       if (PP === JP || Number.isNaN(PP) && Number.isNaN(JP)) return !0;
+       if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
+       const AP = PP,
+         fP = JP;
+       for (const sP of new Set([...Object.keys(AP), ...Object.keys(fP)]))
+         if (!RP.includes(sP) && !lP(AP[sP], fP[sP])) return !1;
+       return !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L4)

```diff
-   6830: (xx, px, gx) => {
+   6833: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6-L17` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L6-L9) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L6-L17)

```diff
-       $: () => hx,
-       $b: () => Px,
-       A: () => Fx,
-       B: () => Zx,
-       Bb: () => Vx,
-       Cb: () => Qx,
-       F: () => Ux,
-       Fb: () => tx,
-       Gb: () => Kx,
-       Hb: () => cx,
-       J: () => qx,
-       Kb: () => Bx,
+       C: () => WP,
+       G: () => LP,
+       H: () => SP,
+       L: () => GP,
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L19-L32` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L11) · [Before (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L19-L32)

```diff
-       Nb: () => Hx,
-       Ob: () => Wx,
-       Q: () => ax,
-       Qb: () => ux,
-       Rb: () => Ox,
-       S: () => wx,
-       Sb: () => Mx,
-       Tb: () => Gx,
-       U: () => sx,
-       Ub: () => Tx,
-       W: () => kx,
-       Xb: () => Cx,
-       Yb: () => rx,
-       Z: () => fx,
+       b: () => hP,
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L34-L39` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L13-L14) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L34-L39)

```diff
-       cb: () => zx,
-       dc: () => Rx,
-       eb: () => Ix,
-       f: () => vx,
-       gb: () => lx,
-       hb: () => ex,
+       g: () => OP,
+       h: () => mP,
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L41-L45` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L16-L17) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L41-L45)

```diff
-       jb: () => yx,
-       l: () => Yx,
-       nb: () => Dx,
-       p: () => Ex,
-       q: () => Nx,
+       k: () => DP,
+       n: () => HP,
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L47-L54` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L19-L20) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L47-L54)

```diff
-       rb: () => Xx,
-       s: () => mx,
-       v: () => ox,
-       vb: () => Jx,
-       x: () => nx,
-       y: () => bx,
-       yb: () => ix,
-       zb: () => Sx
+       u: () => YP,
+       y: () => iP
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L56-L587` → after: `L22-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L22-L153) · [Before (L56-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L56-L587)

```diff
-     const Zx = 32,
-       Px = 33.333333333333336,
-       Ux = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (516 more removed lines; see GitHub link above)
+     var AP = RP(6837);
+     const fP = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let sP = fP;
+ 
+     function SP(PP) {
+       sP = null !== PP && void 0 !== PP ? PP : fP
+     }
+ 
+     function GP() {
+       return sP
+     }
+     const lP = new Set,
+ ... (116 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L589-L961` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L155) · [Before (L589-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L589-L961)

```diff
-   6824: (xx, px, gx) => {
-     gx.d(px, {
-       A: () => Bx,
-       Ab: () => kx,
-       Ad: () => Zx.Xb,
-       Ae: () => fx,
-       B: () => bx,
-       Bd: () => Zx.$b,
-       Cb: () => Zx.J,
-       Cc: () => vx,
-       Ec: () => Up,
-       Ee: () => Kx,
-       F: () => yx,
-       Fd: () => Ux,
-       Fe: () => vp,
-       Gb: () => Sx,
- ... (357 more removed lines; see GitHub link above)
+   6864: (PP, JP, RP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L965` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L159-L161) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L965)

```diff
-       g: () => Px
+       e: () => SP,
+       i: () => AP,
+       j: () => GP
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L967-L971` → after: `L163-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L163-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L163-L493) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L967-L971)

```diff
-     var Zx = gx(6824);
- 
-     function Px(xx) {
-       return "none" !== xx
-     }
+     const AP = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+ ... (315 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L974-L986` → after: `L496-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L496-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/119.js#L496-L697) · [Before (L974-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/119.js#L974-L986)

```diff
-       if (!xx) return "none";
-       switch (px) {
-         case Zx.fb.Drawn:
-           return "drawn";
-         case Zx.fb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
-     }
- 
-     function bx(xx) {
-       return "drawn" === xx
+       var RP;
+       let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
+       let sP = 0;
+       for (const fP of lP.values()) sP |= fP;
+       return (0, fP.G)(PP, sP & PP)
+     }
+   },
+   45128: (PP, JP, RP) => {
+     RP.d(JP, {
+       A: () => NP,
+       E: () => iP,
+       F: () => aP,
+       H: () => TP,
+       K: () => mP,
+       L: () => ZP,
+ ... (186 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L385` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L4-L385)

```diff
-   39762: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => kx,
-       g: () => Fx,
-       h: () => zx,
-       i: () => fx,
-       j: () => dx
-     });
-     var Zx = gx(766),
-       Px = gx(2176),
-       Ux = gx(6830);
-     class bx {
-       constructor(xx, px) {
-         this.width = xx, this.capacity = px, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * px)
-       }
-       push(xx) {
- ... (366 more removed lines; see GitHub link above)
+   6854: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L390-L393` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L8-L10) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L390-L393)

```diff
-       B: () => Zx,
-       Bb: () => Vx,
-       Cb: () => Qx,
-       F: () => Ux,
+       Ab: () => cP,
+       Db: () => qP,
+       E: () => SP,
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L395-L404` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L12-L20) · [Before (L395-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L395-L404)

```diff
-       Gb: () => Kx,
-       Hb: () => cx,
-       J: () => qx,
-       Kb: () => Bx,
-       M: () => Ax,
-       Nb: () => Hx,
-       Ob: () => Wx,
-       Q: () => ax,
-       Qb: () => ux,
-       Rb: () => Ox,
+       G: () => GP,
+       H: () => AP,
+       Ib: () => xP,
+       K: () => sP,
+       Lb: () => mP,
+       N: () => nP,
+       O: () => uP,
+       Pb: () => WP,
+       R: () => jP,
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L408-L410` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L23-L24) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L408-L410)

```diff
-       U: () => sx,
-       Ub: () => Tx,
-       W: () => kx,
+       V: () => gP,
+       X: () => IP,
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L413-L414` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L27-L28) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L413-L414)

```diff
-       Z: () => fx,
-       c: () => dx,
+       Zb: () => KP,
+       bc: () => BP,
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L416` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L30) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L416)

```diff
-       dc: () => Rx,
+       d: () => HP,
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L418` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L32-L33) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L418)

```diff
-       f: () => vx,
+       fc: () => YP,
+       g: () => LP,
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L421` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L37-L38) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L421)

```diff
-       i: () => jx,
+       ib: () => OP,
+       j: () => VP,
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L425-L426` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L45-L46) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L425-L426)

```diff
-       p: () => Ex,
-       q: () => Nx,
+       o: () => yP,
+       pc: () => EP,
```

#### 10. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L429-L434` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/120.js#L49-L53) · [Before (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/120.js#L429-L434)

```diff
-       s: () => mx,
-       v: () => ox,
-       vb: () => Jx,
-       x: () => nx,
-       y: () => bx,
-       yb: () => ix,
+       t: () => tP,
+       ub: () => NP,
+       w: () => hP,
+       wb: () => MP,
+       xb: () => QP,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L133` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L4-L10) · [Before (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L4-L133)

```diff
-   54524: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       CLASSIC_MAX_PLAYERS: () => yx.e,
-       DOCS_AGENT_PART_CHARS: () => Wp.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => Wp.h,
-       DOCS_LLMS_TXT_PATH: () => Wp.j,
-       DOCS_LLMS_TXT_URL: () => Wp.n,
-       ROOT_LLMS_TXT_PATH: () => Wp.o,
-       allGamemodeSettings: () => Zx.d,
-       arcadeModeStaticConfig: () => lx.b,
-       arenaStaticConfig: () => bp,
-       backroomsStaticConfig: () => Up.d,
-       battleBoxStaticConfig: () => kp,
-       bedwarsStaticConfig: () => Bx.b,
-       bloxdAggregatorConfig: () => Fx.e,
-       bloxdPreprodAggregatorConfig: () => fx.c,
- ... (114 more removed lines; see GitHub link above)
+   39974: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => IP,
+       f: () => GP,
+       g: () => wP,
+       h: () => lP,
+       i: () => HP
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L135-L416` → after: `L12-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L12-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L12-L74) · [Before (L135-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L135-L416)

```diff
-     var Zx = gx(135),
-       Px = gx(39950),
-       Ux = gx(1327),
-       bx = gx(1346),
-       Fx = gx(1323),
-       fx = gx(1310),
-       zx = gx(1315),
-       kx = gx(1302),
-       sx = gx(1296),
-       ax = gx(145),
-       wx = gx(176),
-       Nx = gx(150),
-       lx = gx(154),
-       Ix = gx(163),
-       cx = gx(169),
-       vx = gx(182),
- ... (266 more removed lines; see GitHub link above)
+     var AP = RP(770),
+       fP = RP(2179),
+       sP = RP(6854);
+     class SP {
+       constructor(PP, JP) {
+         this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
+       }
+       push(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = this.data,
+           AP = this.next * this.width;
+         for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L419-L420` → after: `L77-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L77-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L77-L197) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L419-L420)

```diff
-       return xx.map((xx => `<p>${(0,Cp.f)(xx)}</p>`)).join("")
-     }
+       return "js" === PP ? IP.jsClient : IP.wasmClient
+     }
+     class LP {
+       constructor() {
+         this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
+       }
+     }
+     const HP = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(PP, JP) {
+         this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
+ ... (105 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L423` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L200) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L423)

```diff
-       return `<ul>${xx.map((xx=>`<li>${xx}</li>`)).join("")}</ul>`
+       return (0, sP.I)(PP).toFixed(1)
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L426-L473` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L203-L207) · [Before (L426-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L426-L473)

```diff
-     function yp(xx) {
-       return Xp(xx.map(Cp.f))
-     }
- 
-     function Dp(xx, px) {
-       return Xp(xx.similarGames.map((xx => {
-         var gx, Px;
-         const Ux = null !== (gx = null === (Px = Hp.b[xx]) || void 0 === Px ? void 0 : Px.name) && void 0 !== gx ? gx : px(Zx.d[xx].title);
-         return `<a href="${(0,Cp.f)((0,Cp.z)(xx))}">${(0,Cp.f)(Ux)}</a>`
-       })))
-     }
-     async function Jp(xx, px) {
-       const gx = (0, Cp.D)(xx);
-       if (!gx) return null;
-       const Zx = await (0, Hp.g)(gx),
-         Px = (0, Hp.d)(Zx),
- ... (32 more removed lines; see GitHub link above)
+     function lP(PP, JP) {
+       return `camera set by ${SP.get(PP[JP+1])}: heading ${`${GP(PP[JP+2])} -> ${GP(PP[JP+4])}`} deg, pitch ${`${GP(PP[JP+3])} -> ${GP(PP[JP+5])}`} deg, at ${PP[JP].toFixed(1)} ms`
+     }
+     var wP = RP(39974);
+     const IP = 2;
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L476` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L210) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L476)

```diff
-       return xx || "index"
+       return Number.isFinite(PP) ? String(Math.round(10 * PP) / 10) : String(PP)
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L480-L486` → after: `L214-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L214-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L214-L356) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L480-L486)

```diff
-       return `/docs/${zx(xx)}.md`
-     }
- 
-     function sx(xx, px) {
-       return `/docs/${zx(xx)}/${px+1}.md`
-     }
-     const ax = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+       return Number.isFinite(PP) ? PP.toFixed(1) : String(PP)
+     }
+     class vP {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.rC = 0, this.pastLimit = 0, this.lockSkips = 0, this.Wp = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rC > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+ ... (127 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L489-L495` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L359-L361) · [Before (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L489-L495)

```diff
-       const px = ax.exec(xx);
-       return null === px ? null : {
-         name: px[1],
-         part: void 0 === px[2] ? null : Number(px[2])
-       }
-     }
-     const Nx = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return zP ??= new yP, zP.start(PP, JP), zP.record
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L497-L501` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L363-L365) · [Before (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L497-L501)

```diff
-     function lx(xx) {
-       const px = Nx.exec(xx);
-       if (null === px) return null;
-       const [, gx = "", Zx] = px;
-       return void 0 === Zx ? kx(gx) : sx(gx, Number(Zx) - 1)
+     function xP() {
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.endTake()
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L504-L505` → after: `L368-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L368-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L368-L382) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L504-L505)

```diff
-     function Ix(xx) {
-       return `/docsHtml/${zx(xx)}.html`
+     function LP() {
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.droppedCopy()
+     }
+     async function HP(PP) {
+       var JP;
+       null === (JP = zP) || void 0 === JP || JP.takeRecords();
+       const {
+         clientHintsRead: AP,
+         debugDeviceLines: fP
+       } = await RP.e(38).then((() => RP(36846)));
+       await AP, wP.i.save({
+         ...PP,
+         device: fP()
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L508` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L385) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L508)

```diff
-   39950: (xx, px, gx) => {
+   6854: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L510` → after: `L387-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L387-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L387-L435) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L510)

```diff
-       c: () => Px
+       $: () => lP,
+       A: () => TP,
+       Ab: () => cP,
+       Db: () => qP,
+       E: () => SP,
+       Fb: () => FP,
+       G: () => GP,
+       H: () => AP,
+       Ib: () => xP,
+       K: () => sP,
+       Lb: () => mP,
+       N: () => nP,
+       O: () => uP,
+       Pb: () => WP,
+       R: () => jP,
+       S: () => vP,
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L512-L517` → after: `L437-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L437-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/121.js#L437-L968) · [Before (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/121.js#L512-L517)

```diff
-     var Zx = gx(135);
- 
-     function Px(xx) {
-       var px, gx;
-       return null !== (px = null === (gx = (0, Zx.i)(xx)) || void 0 === gx ? void 0 : gx.defaultListedVariation) && void 0 !== px ? px : xx
-     }
+     const AP = 32,
+       fP = 33.333333333333336,
+       sP = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (516 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   6900: (xx, px, gx) => {
+   55246: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L13` → after: `L6-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/122.js#L6-L133) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/122.js#L6-L13)

```diff
-       Howl: () => Px.Howl,
-       Howler: () => Px.Howler,
-       howlerOutput: () => fx,
-       howlerResumed: () => nx,
-       musicOutput: () => Yx,
-       readyAudioContext: () => Lx,
-       resumeHowler: () => hx,
-       whenAudioOutput: () => Ix
+       CLASSIC_MAX_PLAYERS: () => XP.d,
+       DOCS_AGENT_PART_CHARS: () => kJ.b,
+       DOCS_LLMS_FULL_TXT_PATH: () => kJ.e,
+       DOCS_LLMS_TXT_PATH: () => kJ.f,
+       DOCS_LLMS_TXT_URL: () => kJ.j,
+       ROOT_LLMS_TXT_PATH: () => kJ.l,
+       allGamemodeSettings: () => AP.e,
+       arcadeModeStaticConfig: () => zP.d,
+       arenaStaticConfig: () => SJ,
+       backroomsStaticConfig: () => sJ.c,
+       battleBoxStaticConfig: () => IJ,
+       bedwarsStaticConfig: () => mP.e,
+       bloxdAggregatorConfig: () => GP.b,
+       bloxdPreprodAggregatorConfig: () => lP.e,
+       bloxdStagingAggregatorConfig: () => wP.d,
+       bridgeBattleStaticConfig: () => eP.d,
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15-L21` → after: `L135-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L135-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/122.js#L135-L514) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/122.js#L15-L21)

```diff
-     var Zx, Px = gx(6906),
-       Ux = gx(5493),
-       bx = gx(6272);
-     const Fx = Px.Howler,
-       fx = Fx;
- 
-     function zx() {
+     var AP = RP(143),
+       fP = RP(40188),
+       sP = RP(1314),
+       SP = RP(1330),
+       GP = RP(1307),
+       lP = RP(1301),
+       wP = RP(1304),
+       IP = RP(1298),
+       gP = RP(1293),
+       jP = RP(156),
+       vP = RP(181),
+       yP = RP(158),
+       zP = RP(163),
+       pP = RP(171),
+       xP = RP(179),
+       LP = RP(185),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23-L177` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/122.js#L516-L517) · [Before (L23-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/122.js#L23-L177)

```diff
-       if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
-       const gx = navigator.audioSession;
-       let Zx;
-       "auto" === (null === gx || void 0 === gx ? void 0 : gx.type) && (gx.type = "ambient");
-       try {
-         Zx = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Px = Zx.createGain();
-       Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
-     }
-     Fx._mobileUnloaded = !0;
-     const kx = Fx.volume.bind(Px.Howler);
- ... (139 more removed lines; see GitHub link above)
+       return null !== (JP = null === (RP = (0, AP.n)(PP)) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : PP
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L2)

```diff
- export const ids = [122, 123];
+ export const ids = [123];
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L4-L77)

```diff
-   39790: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       countDecodesAs: () => sx,
-       decodedAudio: () => ax
-     });
-     var Zx = gx(5082),
-       Px = gx(6900);
-     const Ux = Px.Howler,
-       bx = new Map;
-     let Fx = 0;
-     const fx = {
-         song: 0,
-         sound: 0
-       },
-       zx = new WeakMap,
-       kx = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   6921: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L88-L90)

```diff
-     var Zx, Px = gx(6906),
-       Ux = gx(5493),
-       bx = gx(6272);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L96)

```diff
-       if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L108)

```diff
-       Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L152)

```diff
-     }, (0, bx.f)() && (Fx._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L177)

```diff
-           } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
+           } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/123.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/123.js#L185)

```diff
-       for (const Ux of bx.b) document.addEventListener(Ux, zx, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [122, 123, 124];
+ export const ids = [123, 124];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   39790: (xx, px, gx) => {
+   40015: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L9-L10)

```diff
-     var Zx = gx(5082),
-       Px = gx(6900);
+     var AP = RP(5199),
+       fP = RP(6921);
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L47)

```diff
-               Fx += gx - (null !== (Zx = bx.get(px)) && void 0 !== Zx ? Zx : 0), bx.set(px, gx);
+               GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L77-L90)

```diff
-   39824: (xx, px, gx) => {
-     async function Zx(xx) {
-       const px = await fetch(xx, {
-         priority: "low"
-       });
-       if (!px.ok) throw new Error(`Fetching ${xx} failed: HTTP ${px.status}`);
-       const gx = px.body.getReader();
-       for (; !(await gx.read()).done;);
-     }
-     gx.d(px, {
-       b: () => Zx
-     })
-   },
-   6900: (xx, px, gx) => {
+   6921: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L101-L103` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L88-L90) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L101-L103)

```diff
-     var Zx, Px = gx(6906),
-       Ux = gx(5493),
-       bx = gx(6272);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L109` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L96) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L109)

```diff
-       if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L108) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L121)

```diff
-       Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L165` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L152) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L165)

```diff
-     }, (0, bx.f)() && (Fx._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L177) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L190)

```diff
-           } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
+           } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L198` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/124.js#L185) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/124.js#L198)

```diff
-       for (const Ux of bx.b) document.addEventListener(Ux, zx, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [122, 125];
+ export const ids = [123, 124, 125];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   39889: (xx, px, gx) => {
+   40015: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L11` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L6-L31) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L6-L11)

```diff
-       recoverAudio: () => Fx
-     });
-     var Zx = gx(5493),
-       Px = gx(6900),
-       Ux = gx(6272);
-     let bx = null;
+       countDecodesAs: () => gP,
+       decodedAudio: () => jP
+     });
+     var AP = RP(5199),
+       fP = RP(6921);
+     const sP = fP.Howler,
+       SP = new Map;
+     let GP = 0;
+     const lP = {
+         song: 0,
+         sound: 0
+       },
+       wP = new WeakMap,
+       IP = new WeakSet;
+ 
+     function gP(PP, JP) {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L25` → after: `L34-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L34-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L34-L80) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L14-L25)

```diff
-       var px;
-       const gx = Px.howlerOutput.ctx;
-       if (!gx) return;
-       if (null === (px = bx) || void 0 === px || px.abort(), bx = null, "hidden" !== document.visibilityState && ("running" === gx.state ? (0, Px.howlerResumed)() : (0, Px.resumeHowler)(), xx()), "running" === gx.state) return;
-       const Fx = new AbortController;
-       bx = Fx;
-       const fx = xx => {
-         "running" !== gx.state ? (0, Zx.c)(xx.timeStamp, Px.resumeHowler) : Fx.abort()
-       };
-       for (const Zx of Ux.c) document.addEventListener(Zx, fx, {
-         capture: !0,
-         signal: Fx.signal
+       if (IP.has(PP)) return;
+       IP.add(PP);
+       const JP = 1 === PP.decodeAudioData.length,
+         RP = PP.decodeAudioData.bind(PP);
+       PP.decodeAudioData = (PP, AP, fP) => {
+         const IP = PP => {
+           const JP = sP._howls.filter((PP => "loaded" !== PP._state));
+           try {
+             null === AP || void 0 === AP || AP(PP)
+           } finally {
+             const RP = JP.find((PP => "loaded" === PP._state));
+             void 0 !== RP && "string" === typeof RP._src && function(PP, JP, RP) {
+               var AP;
+               GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
+               const fP = wP.get(PP);
+               void 0 !== fP && lP[fP]++
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L27-L34` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L82-L90) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L27-L34)

```diff
-       gx.addEventListener("statechange", (() => {
-         "running" === gx.state && Fx.abort()
-       }), {
-         signal: Fx.signal
-       })
-     }
-   },
-   6900: (xx, px, gx) => {
+       if (!JP.ok) throw new Error(`Fetching ${PP} failed: HTTP ${JP.status}`);
+       const RP = JP.body.getReader();
+       for (; !(await RP.read()).done;);
+     }
+     RP.d(JP, {
+       c: () => AP
+     })
+   },
+   6921: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L45-L47` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L101-L103) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L45-L47)

```diff
-     var Zx, Px = gx(6906),
-       Ux = gx(5493),
-       bx = gx(6272);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L53` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L109) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L53)

```diff
-       if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L65` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L121) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L65)

```diff
-       Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L109` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L165) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L109)

```diff
-     }, (0, bx.f)() && (Fx._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L134` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L190) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L134)

```diff
-           } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
+           } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L142` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/125.js#L198) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/125.js#L142)

```diff
-       for (const Ux of bx.b) document.addEventListener(Ux, zx, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L3)

```diff
- export const ids = [126];
+ export const ids = [123, 126];
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L5-L9)

```diff
-   6906: (xx, px, gx) => {
-     var Zx;
-     ! function() {
-       var Px = function() {
-         this.init()
+   40134: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       recoverAudio: () => GP
+     });
+     var AP = RP(5610),
+       fP = RP(6921),
+       sP = RP(6333);
+     let SP = null;
+ 
+     function GP(PP) {
+       var JP;
+       const RP = fP.howlerOutput.ctx;
+       if (!RP) return;
+       if (null === (JP = SP) || void 0 === JP || JP.abort(), SP = null, "hidden" !== document.visibilityState && ("running" === RP.state ? (0, fP.howlerResumed)() : (0, fP.resumeHowler)(), PP()), "running" === RP.state) return;
+       const GP = new AbortController;
+       SP = GP;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L11-L163)

```diff
-       Px.prototype = {
-         init: function() {
-           var xx = this || Ux;
-           return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, x … [truncated]
-         },
-         volume: function(xx) {
-           var px = this || Ux;
-           if (xx = parseFloat(xx), px.ctx || wx(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
-             if (px._volume = xx, px._muted) return px;
-             px.usingWebAudio && px.masterGain.gain.setValueAtTime(xx, Ux.ctx.currentTime);
-             for (var gx = 0; gx < px._howls.length; gx++)
-               if (!px._howls[gx]._webAudio)
-                 for (var Zx = px._howls[gx]._getSoundIds(), Px = 0; Px < Zx.length; Px++) {
-                   var bx = px._howls[gx]._soundById(Zx[Px]);
-                   bx && bx._node && (bx._node.volume = bx._volume * xx)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const AP of sP.f) document.addEventListener(AP, lP, {
+         capture: !0,
+         signal: GP.signal
+       });
+       RP.addEventListener("statechange", (() => {
+         "running" === RP.state && GP.abort()
+       }), {
+         signal: GP.signal
+       })
+     }
+   },
+   6921: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Howl: () => fP.Howl,
+       Howler: () => fP.Howler,
+       howlerOutput: () => lP,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L165-L168)

```diff
-       };
-       var Ux = new Px,
-         bx = function(xx) {
-           xx.src && 0 !== xx.src.length ? this.init(xx) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
+       const PP = GP.ctx;
+       if (GP._audioUnlocked || !PP) return;
+       GP.autoUnlock = !1;
+       const JP = PP.createBuffer(1, 1, 22050);
+       GP._scratchBuffer = JP;
+       const RP = new AbortController;
+       let AP = "afterPaint";
+       const fP = () => {
+           var AP;
+           if (GP._audioUnlocked) return;
+           null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
+           const fP = PP.createBufferSource();
+           fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
+             fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L170-L266)

```diff
-       bx.prototype = {
-         init: function(xx) {
-           var px = this;
-           return Ux.ctx || wx(), px._autoplay = xx.autoplay || !1, px._format = "string" !== typeof xx.format ? xx.format : [xx.format], px._html5 = xx.html5 || !1, px._muted = xx.mute || !1, px._loop = xx.loop || !1, px._pool = xx.pool || 5, px._preload = "boolean" !== typeof xx … [truncated]
-             method: xx.xhr && xx.xhr.method ? xx.xhr.method : "GET",
-             headers: xx.xhr && xx.xhr.headers ? xx.xhr.headers : null,
-             withCredentials: !(!xx.xhr || !xx.xhr.withCredentials) && xx.xhr.withCredentials
-           }, px._duration = 0, px._state = "unloaded", px._sounds = [], px._endTimers = {}, px._queue = [], px._playLock = !1, px._onend = xx.onend ? [{
-             bs: xx.onend
-           }] : [], px._onfade = xx.onfade ? [{
-             bs: xx.onfade
-           }] : [], px._onload = xx.onload ? [{
-             bs: xx.onload
-           }] : [], px._onloaderror = xx.onloaderror ? [{
-             bs: xx.onloaderror
-           }] : [], px._onplayerror = xx.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
+         capture: !0,
+         signal: RP.signal
+       });
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
+         capture: !0,
+         signal: RP.signal
+       })
+     });
+     let LP = 0;
+     const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);
+ 
+     function ZP() {
+       aP();
+       const {
+         ctx: PP,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L268-L891)

```diff
-           if (!(zx >= wx)) {
-             var lx = Fx._node;
-             if (gx._webAudio) {
-               var Ix = function() {
-                 gx._playLock = !1, Nx(), gx._refreshBuffer(Fx);
-                 var xx = Fx._muted || gx._muted ? 0 : Fx._volume;
-                 lx.gain.setValueAtTime(xx, Ux.ctx.currentTime), Fx._playStart = Ux.ctx.currentTime, "undefined" === typeof lx.bufferSource.start ? Fx._loop ? lx.bufferSource.noteGrainOn(0, zx, 86400) : lx.bufferSource.noteGrainOn(0, zx, kx) : Fx._loop ? lx.bufferSource.start(0, z … [truncated]
-                   gx._emit("play", Fx._id), gx._loadQueue()
-                 }), 0)
-               };
-               "running" === Ux.state && "interrupted" !== Ux.ctx.state ? Ix() : (gx._playLock = !0, gx.once("resume", Ix), gx._clearTimer(Fx._id))
-             } else {
-               var cx = function() {
-                 lx.currentTime = zx, lx.muted = Fx._muted || gx._muted || Ux._muted || lx.muted, lx.volume = Fx._volume * Ux.volume(), lx.playbackRate = Fx._rate;
-                 try {
-                   var Zx = lx.play();
- ... (608 more removed lines; see GitHub link above)
+           PP.suspend().then(AP, AP)
+         },
+         wake: DP
+       } : null
+     }
+ 
+     function nP() {
+       GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
+     }
+ 
+     function DP() {
+       const PP = GP.ctx;
+       if (PP && "running" !== PP.state) {
+         if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
+         nP(), PP.resume().then(hP, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L893` → after: `L190-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L190-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/126.js#L190-L207) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/126.js#L893)

```diff
-     }()
+     }
+ 
+     function TP() {
+       "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
+     }
+ 
+     function hP() {
+       var PP;
+       GP.state = "running";
+       for (const JP of GP._howls) JP._emit("resume");
+       null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
+     }
+ 
+     function aP() {
+       var PP;
+       (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L39` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/127.js#L5-L9) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/127.js#L4-L39)

```diff
-   6919: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Yx
-     });
-     var Zx = gx(1855),
-       Px = gx(74),
-       Ux = gx(1429),
-       bx = gx(1369),
-       Fx = gx(1363),
-       fx = gx(2627),
-       zx = gx(1844),
-       kx = gx(1780),
-       sx = gx(1359),
-       ax = gx(24),
-       wx = gx(1770),
-       Nx = gx(1693),
- ... (20 more removed lines; see GitHub link above)
+   6930: (PP, JP, RP) => {
+     var AP;
+     ! function() {
+       var fP = function() {
+         this.init()
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L41-L47` → after: `L11-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/127.js#L11-L737) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/127.js#L41-L47)

```diff
- 
-     function Yx() {
-       const {
-         t: xx
-       } = (0, Ux.D)(), px = (0, zx.useNavigatePreserveSearch)(), gx = (0, Zx.t)(), {
-         isUserContextUpdating: Yx
-       } = (0, bx.c)(), qx = (0, fx.b)("studio"), hx = (0, Fx.m)(), nx = (ox = gx.pathname).startsWith(Ix.r) ? null : ox.startsWith(dx.docs) ? "docs" : ox.startsWith(dx.leaderboard) ? "leaderboard" : "myGames";
+       fP.prototype = {
+         init: function() {
+           var PP = this || sP;
+           return PP._counter = 1e3, PP._html5AudioPool = [], PP.html5PoolSize = 10, PP._codecs = {}, PP._howls = [], PP._muted = !1, PP._volume = 1, PP._canPlayEvent = "canplaythrough", PP._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, P … [truncated]
+         },
+         volume: function(PP) {
+           var JP = this || sP;
+           if (PP = parseFloat(PP), JP.ctx || vP(), "undefined" !== typeof PP && PP >= 0 && PP <= 1) {
+             if (JP._volume = PP, JP._muted) return JP;
+             JP.usingWebAudio && JP.masterGain.gain.setValueAtTime(PP, sP.ctx.currentTime);
+             for (var RP = 0; RP < JP._howls.length; RP++)
+               if (!JP._howls[RP]._webAudio)
+                 for (var AP = JP._howls[RP]._getSoundIds(), fP = 0; fP < AP.length; fP++) {
+                   var SP = JP._howls[RP]._soundById(AP[fP]);
+                   SP && SP._node && (SP._node.volume = SP._volume * PP)
+                 }
+ ... (711 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L49-L57` → after: `L739-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L739-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/127.js#L739-L887) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/127.js#L49-L57)

```diff
-       const Lx = function(xx) {
-         return xx.startsWith(Ix.r) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: dx.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(PP) {
+         var JP = this;
+         if (!JP.ctx || !JP.ctx.listener) return JP;
+         for (var RP = JP._howls.length - 1; RP >= 0; RP--) JP._howls[RP].stereo(PP);
+         return JP
+       }, HowlerGlobal.prototype.pos = function(PP, JP, RP) {
+         var AP = this;
+         return AP.ctx && AP.ctx.listener ? (JP = "number" !== typeof JP ? AP._pos[1] : JP, RP = "number" !== typeof RP ? AP._pos[2] : RP, "number" !== typeof PP ? AP._pos : (AP._pos = [PP, JP, RP], "undefined" !== typeof AP.ctx.listener.positionX ? (AP.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(PP, JP, RP, AP, fP, sP) {
+         var SP = this;
+         if (!SP.ctx || !SP.ctx.listener) return SP;
+         var GP = SP._orientation;
+         return JP = "number" !== typeof JP ? GP[1] : JP, RP = "number" !== typeof RP ? GP[2] : RP, AP = "number" !== typeof AP ? GP[3] : AP, fP = "number" !== typeof fP ? GP[4] : fP, sP = "number" !== typeof sP ? GP[5] : sP, "number" !== typeof PP ? GP : (SP._orientation = [PP, J … [truncated]
+       }, Howl.prototype.init = (PP = Howl.prototype.init, function(JP) {
+         var RP = this;
+         return RP._orientation = JP.orientation || [1, 0, 0], RP._stereo = JP.stereo || null, RP._pos = JP.pos || null, RP._pannerAttr = {
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L59-L111` → after: `L889-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/127.js#L889-L893) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/127.js#L59-L111)

```diff
-       }(gx.pathname);
-       return (0, Px.useEffect)((() => {
-         ax.e.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, cx.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [qx && (0, cx.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, cx.jsx)(lx.b, {})
-         }), (0, cx.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, cx.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, cx.jsx)(sx.c, {
- ... (37 more removed lines; see GitHub link above)
+       }(Sound.prototype.reset);
+       var JP = function(PP, JP) {
+         "spatial" === (JP = JP || "spatial") ? (PP._panner = Howler.ctx.createPanner(), PP._panner.coneInnerAngle = PP._pannerAttr.coneInnerAngle, PP._panner.coneOuterAngle = PP._pannerAttr.coneOuterAngle, PP._panner.coneOuterGain = PP._pannerAttr.coneOuterGain, PP._panner.distan … [truncated]
+       }
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/128.js#L4-L47)

```diff
-   6936: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => ax
-     });
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1693),
-       bx = gx(1780),
-       Fx = gx(4595),
-       fx = gx(825),
-       zx = gx(4559),
-       kx = gx(5610),
-       sx = gx(1526);
- 
-     function ax(xx) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   6939: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L51-L72` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/128.js#L8-L40) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/128.js#L51-L72)

```diff
-     gx(6929);
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(475),
-       Fx = gx(1333),
-       fx = gx(462),
-       zx = gx(1429),
-       kx = gx(1369),
-       sx = gx(1834),
-       ax = gx(6936),
-       wx = gx(1770),
-       Nx = gx(6938),
-       lx = gx(1780),
-       Ix = gx(1844),
-       cx = gx(6207),
- ... (6 more removed lines; see GitHub link above)
+     var AP = RP(1871),
+       fP = RP(71),
+       sP = RP(1442),
+       SP = RP(1357),
+       GP = RP(1348),
+       lP = RP(2632),
+       wP = RP(1857),
+       IP = RP(1797),
+       gP = RP(1345),
+       jP = RP(16),
+       vP = RP(1784),
+       yP = RP(1706),
+       zP = RP(4733),
+       pP = RP(1890),
+       xP = RP(1536);
+     const LP = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L77-L114` → after: `L45-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L45-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/128.js#L45-L96) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/128.js#L77-L114)

```diff
-       } = (0, zx.D)(), px = (0, Ix.useNavigatePreserveSearch)(), gx = (0, Yx.m)(), Px = (0, Zx.useMemo)((() => [...dx.b].sort(((px, Zx) => {
-         var Px, Ux;
-         const bx = (null !== (Px = (0, Yx.e)(Zx, gx)) && void 0 !== Px ? Px : 0) - (null !== (Ux = (0, Yx.e)(px, gx)) && void 0 !== Ux ? Ux : 0);
-         return 0 !== bx ? bx : (0, hx.m)(px, xx).localeCompare((0, hx.m)(Zx, xx))
-       }))), [gx, xx]);
-       return (0, nx.jsxs)(nx.Fragment, {
-         children: [(0, nx.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, nx.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: xx("studio:firstPartyGames")
-           })
-         }), (0, nx.jsx)(Nx.c, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, sP.A)(), JP = (0, wP.useNavigatePreserveSearch)(), RP = (0, AP.s)(), {
+         isUserContextUpdating: ZP
+       } = (0, SP.e)(), nP = (0, lP.e)("studio"), DP = (0, GP.o)(), TP = (hP = RP.pathname).startsWith(pP.w) ? null : hP.startsWith(HP.docs) ? "docs" : hP.startsWith(HP.leaderboard) ? "leaderboard" : "myGames";
+       var hP;
+       const aP = function(PP) {
+         return PP.startsWith(pP.w) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: HP.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(RP.pathname);
+       return (0, fP.useEffect)((() => {
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L116-L117` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/128.js#L98-L108) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/128.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, xP.jsxs)("main", {
+             className: "StudioBottom",
+             children: [ZP && (0, xP.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, xP.jsx)(IP.b, {})
+             }), !ZP && (0, xP.jsx)("div", {
+               className: "StudioContent",
+               children: (0, xP.jsx)(AP.h, {})
+             })]
+           })]
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L121-L304` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/128.js#L112) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/128.js#L121-L304)

```diff
- 
-     function Lx() {
-       const {
-         t: xx
-       } = (0, zx.D)(), px = (0, Ix.useNavigatePreserveSearch)(), {
-         userContext: gx,
-         isUserContextUpdating: Px
-       } = (0, kx.c)(), {
-         isCreating: dx,
-         create: Yx
-       } = (0, cx.g)(), [Lx, Tx] = (0, Zx.useState)(null), [Cx, Hx] = (0, Zx.useState)(null), [Bx, ex] = (0, Zx.useState)(!1);
-       (0, Zx.useEffect)((() => {
-         Px || (ex(!1), sx.e.getPublishedGamePreviews(gx, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   6936: (xx, px, gx) => {
+   6957: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L8)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L10-L16)

```diff
-       Ux = gx(1693),
-       bx = gx(1780),
-       Fx = gx(4595),
-       fx = gx(825),
-       zx = gx(4559),
-       kx = gx(5610),
-       sx = gx(1526);
+       sP = RP(1706),
+       SP = RP(1797),
+       GP = RP(4639),
+       lP = RP(832),
+       wP = RP(4610),
+       IP = RP(5716),
+       gP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L23-L24)

```diff
-         Zx = (0, zx.e)(px, gx),
-         ax = (0, Fx.g)(Zx),
+         AP = (0, wP.d)(JP, RP),
+         jP = (0, GP.f)(AP),
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L28)

```diff
-         children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
+         children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L47)

```diff
-   8602: (xx, px, gx) => {
+   6946: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L51-L53)

```diff
-     gx(6929);
-     var Zx = gx(74),
-       Px = gx(1352),
+     RP(6949);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L55-L143` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L55-L72) · [Before (L55-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L55-L143)

```diff
-       bx = gx(475),
-       Fx = gx(1333),
-       fx = gx(462),
-       zx = gx(1327),
-       kx = gx(1429),
-       sx = gx(1834),
-       ax = gx(5632),
-       wx = gx(1369),
-       Nx = gx(6936),
-       lx = gx(4384),
-       Ix = gx(1770),
-       cx = gx(6152),
-       vx = gx(6938),
-       dx = gx(1780),
-       Yx = gx(1844),
-       qx = gx(6146),
- ... (73 more removed lines; see GitHub link above)
+       SP = RP(445),
+       GP = RP(1316),
+       lP = RP(433),
+       wP = RP(1442),
+       IP = RP(1357),
+       gP = RP(1843),
+       jP = RP(6957),
+       vP = RP(1784),
+       yP = RP(6963),
+       zP = RP(1797),
+       pP = RP(1857),
+       xP = RP(6276),
+       LP = RP(1706),
+       HP = RP(1314),
+       ZP = RP(4088),
+       nP = RP(6968),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L149-L252` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L77-L82) · [Before (L149-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L149-L252)

```diff
-       } = (0, kx.D)(), Px = (0, Yx.useNavigatePreserveSearch)(), {
-         userContext: Ux,
-         isUserContextUpdating: ox
-       } = (0, wx.c)(), Dx = (0, hx.m)(), [Wx, tx] = (0, qx.l)(), Ox = (Vx = Wx.get(Bx), Cx.some((xx => xx.scope === Vx)) ? Vx : Xx);
-       var Vx;
-       const Mx = function(xx) {
-           return bx.O.includes(xx) ? xx : null
-         }(Wx.get(ex)),
-         Gx = (0, qx.e)(Wx.get(qx.d)),
-         [Sx, ux] = (0, Zx.useState)(null),
-         [ix, rx] = (0, Zx.useState)(!1);
- 
-       function mx(xx) {
-         tx((px => {
-           (0, qx.f)(px, Bx, xx.scope === Xx ? null : xx.scope), (0, qx.f)(px, ex, xx.category), (0, qx.j)(px, xx.page)
-         }))
- ... (88 more removed lines; see GitHub link above)
+       } = (0, wP.A)(), JP = (0, pP.useNavigatePreserveSearch)(), RP = (0, ZP.l)(), fP = (0, AP.useMemo)((() => [...HP.d].sort(((JP, AP) => {
+         var fP, sP;
+         const SP = (null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0) - (null !== (sP = (0, ZP.c)(JP, RP)) && void 0 !== sP ? sP : 0);
+         return 0 !== SP ? SP : (0, DP.r)(JP, PP).localeCompare((0, DP.r)(AP, PP))
+       }))), [RP, PP]);
+       return (0, TP.jsxs)(TP.Fragment, {
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L257-L352` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L87-L102) · [Before (L257-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L257-L352)

```diff
-             children: gx("studio:leaderboard")
-           })
-         }), (0, Tx.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Rx && (0, Tx.jsx)("div", {
-             children: gx("studio:leaderboardBanner")
-           }), Rx && (0, Tx.jsx)("div", {
-             children: gx("studio:leaderboardDormantBanner")
-           }), (0, Tx.jsx)("div", {
-             children: gx("studio:leaderboardMetricsBanner", {
-               days: yx
-             })
-           })]
-         }), Ex && (0, Tx.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: Cx.map((xx => (0, Tx.jsx)(Ix.S, {
- ... (80 more removed lines; see GitHub link above)
+             children: PP("studio:firstPartyGames")
+           })
+         }), (0, TP.jsx)(yP.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: PP("general:game")
+           }, {
+             key: "ccu",
+             header: PP("studio:metricCcu")
+           }],
+           rows: fP,
+           getRowKey: PP => PP,
+           renderRow: AP => {
+             var fP;
+             return (0, TP.jsxs)("tr", {
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L354` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L104) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L354)

```diff
-                 Px(xx.url)
+                 JP((0, DP.v)((0, GP.f)(AP, !0)))
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L356-L357` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L106-L112) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L356-L357)

```diff
-               children: [(0, Tx.jsx)(Jx, {
-                 position: xx.position
+               children: [(0, TP.jsx)("td", {
+                 children: (0, TP.jsx)(nP.f, {
+                   thumbnail: (0, TP.jsx)(nP.b, {
+                     game: AP
+                   }),
+                   name: (0, DP.r)(AP, PP)
+                 })
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L359-L379` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L114) · [Before (L359-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L359-L379)

```diff
-                 children: (0, Tx.jsx)(nx.i, {
-                   thumbnail: xx.thumbnail,
-                   name: xx.name
-                 })
-               }), (0, Tx.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === xx.owner && "-", null !== xx.owner && (0, Tx.jsx)(lx.d, {
-                   playerSocialPreview: xx.owner,
-                   showLocation: !1,
-                   opensProfileCard: !1
-                 })]
-               }), null === Mx && (0, Tx.jsx)("td", {
-                 children: (0, bx._)(xx.category)
-               }), Ex && (0, Tx.jsx)(Kx, {
-                 discoverability: xx.discoverability
-               }), (0, Tx.jsx)(Qx, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, lP.X)(null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L398)

```diff
-   6946: (xx, px, gx) => {
+   6968: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L400-L401` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L237-L238) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L400-L401)

```diff
-       e: () => bx,
-       i: () => Ux
+       b: () => SP,
+       f: () => sP
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L403-L404)

```diff
-     var Zx = gx(1867),
-       Px = gx(1526);
+     var AP = RP(1890),
+       fP = RP(1536);
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L429)

```diff
-         src: (0, Zx.k)(px),
+         src: (0, AP.p)(JP),
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L434-L444` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L271) · [Before (L434-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L434-L444)

```diff
-   8486: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Zx
-     });
-     const Zx = {
-       1: gx(8488),
-       2: gx(8492),
-       3: gx(8501)
-     }
-   },
-   6938: (xx, px, gx) => {
+   6963: (PP, JP, RP) => {
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L448-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L275-L276) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L448-L449)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L451)

```diff
-       bx = gx(1526);
+       SP = RP(1536);
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/129.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/129.js#L477-L486)

```diff
-   6929: () => {},
-   8488: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   8492: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   8501: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   6949: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   6936: (xx, px, gx) => {
+   6957: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L8)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L10-L16)

```diff
-       Ux = gx(1693),
-       bx = gx(1780),
-       Fx = gx(4595),
-       fx = gx(825),
-       zx = gx(4559),
-       kx = gx(5610),
-       sx = gx(1526);
+       sP = RP(1706),
+       SP = RP(1797),
+       GP = RP(4639),
+       lP = RP(832),
+       wP = RP(4610),
+       IP = RP(5716),
+       gP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L23-L24)

```diff
-         Zx = (0, zx.e)(px, gx),
-         ax = (0, Fx.g)(Zx),
+         AP = (0, wP.d)(JP, RP),
+         jP = (0, GP.f)(AP),
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L28)

```diff
-         children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
+         children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L47-L49)

```diff
-   7075: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ix
+   8607: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => kP
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L51-L52` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L51-L53) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L51-L52)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
+     RP(6949);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L54-L72` → after: `L55-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L55-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L55-L146) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L54-L72)

```diff
-       bx = gx(7013),
-       Fx = gx(1780),
-       fx = gx(1429),
-       zx = gx(5212),
-       kx = gx(5342),
-       sx = gx(1693),
-       ax = gx(5217),
-       wx = gx(7083),
-       Nx = gx(7090),
-       lx = gx(1526);
- 
-     function Ix(xx) {
-       let {
-         folderName: px,
-         onTexturePackUpdated: Px,
-         disabled: Ix = !1,
- ... (3 more removed lines; see GitHub link above)
+       SP = RP(445),
+       GP = RP(1316),
+       lP = RP(433),
+       wP = RP(1314),
+       IP = RP(1442),
+       gP = RP(1843),
+       jP = RP(5734),
+       vP = RP(1357),
+       yP = RP(6957),
+       zP = RP(4418),
+       pP = RP(1784),
+       xP = RP(6218),
+       LP = RP(6963),
+       HP = RP(1797),
+       ZP = RP(1857),
+       nP = RP(6212),
+ ... (76 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L75-L111` → after: `L149-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L149-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L149-L191) · [Before (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L75-L111)

```diff
-       } = (0, fx.D)(), [Yx, qx] = (0, Zx.useState)(!1), [hx, nx] = (0, Zx.useState)(null), [ox, Lx] = (0, Zx.useState)(null), Tx = (0, Zx.useRef)(null);
-       async function Cx(xx) {
-         qx(!0);
-         try {
-           const px = await (0, zx.o)(xx);
-           if ("customGame" === vx && (0, kx.k)(px)) return void nx(dx(kx.c));
-           if (void 0 !== cx) {
-             const xx = JSON.stringify(px).length / 1048576;
-             if (xx > cx) return void nx(dx("customTexturePack:packTooBig", {
-               size: xx.toFixed(1),
-               max: cx
-             }))
-           }
-           nx(null), Lx(null), Px(px), Tx.current = px,
-             function(xx, px) {
-               const Zx = xx.modelOverrides;
- ... (21 more removed lines; see GitHub link above)
+       } = (0, IP.A)(), fP = (0, ZP.useNavigatePreserveSearch)(), {
+         userContext: sP,
+         isUserContextUpdating: hP
+       } = (0, vP.e)(), oP = (0, DP.l)(), [kP, qP] = (0, nP.q)(), eP = (dP = kP.get(mP), iP.some((PP => PP.scope === dP)) ? dP : rP);
+       var dP;
+       const KP = function(PP) {
+           return SP.cb.includes(PP) ? PP : null
+         }(kP.get(OP)),
+         BP = (0, nP.h)(kP.get(nP.e)),
+         [QP, CP] = (0, AP.useState)(null),
+         [MP, UP] = (0, AP.useState)(!1);
+ 
+       function tP(PP) {
+         qP((JP => {
+           (0, nP.i)(JP, mP, PP.scope === rP ? null : PP.scope), (0, nP.i)(JP, OP, PP.category), (0, nP.m)(JP, PP.page)
+         }))
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L113-L125` → after: `L193-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L193-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L193-L250) · [Before (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L113-L125)

```diff
-       }
-       const {
-         getRootProps: Hx,
-         getInputProps: Bx,
-         isDragActive: ex,
-         open: Xx
-       } = (0, bx.d)({
-         onDrop: Cx,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Ix
-       });
+       }), [hP, VP, EP, KP, BP, sP]);
+       const uP = null !== (PP = null === QP || void 0 === QP ? void 0 : QP.results) && void 0 !== PP ? PP : null,
+         PJ = function(PP, JP, RP) {
+           const [fP, sP] = (0, AP.useState)({}), SP = RP ? (null !== PP && void 0 !== PP ? PP : []).flatMap((PP => "firstPartyGame" === PP.type ? [(0, GP.f)(PP.gameNameWithVariation, !0)] : [])).join(",") : "", lP = (0, AP.useMemo)((() => "" === SP ? [] : SP.split(",")), [SP]);
+           return (0, AP.useEffect)((() => {
+             if (0 === lP.length) return void sP({});
+             let PP = !1;
+             return gP.e.getGamesByAnalyticsIds(JP, lP).then((JP => {
+               PP || sP(JP)
+             })).catch((PP => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", PP)
+             })), () => {
+               PP = !0
+             }
+           }), [lP, JP]), fP
+         }(uP, sP, bP),
+ ... (42 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L127-L141` → after: `L252-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L252-L258) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L127-L141)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, lx.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [dx("settingsMenu:customTextureWarning"), ".", (0, lx.jsx)("br", {}), dx("settingsMenu:viewDocumentation"), ":", " ", (0, lx.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), hx && (0, lx.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [dx("general:error"), ": ", hx]
-         }), ox && (0, lx.jsx)("div", {
-           className: "CustomTextureError",
-           children: ox
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, YP.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, YP.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: RP("studio:leaderboard")
+           })
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L143-L146` → after: `L260-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L260-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L260-L267) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L143-L146)

```diff
-           ...Hx({
-             className: Ux()("CustomTextureFolderUpload", {
-               ActiveDrag: ex,
-               Disabled: Ix
+           className: "StudioLeaderboardBanner",
+           children: [!EP && (0, YP.jsx)("div", {
+             children: RP("studio:leaderboardBanner")
+           }), EP && (0, YP.jsx)("div", {
+             children: RP("studio:leaderboardDormantBanner")
+           }), (0, YP.jsx)("div", {
+             children: RP("studio:leaderboardMetricsBanner", {
+               days: XP
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L298-L299` → after: `L271-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L271-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L271-L393) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L298-L299)

```diff
-           className: "SettingNote",
-           children: kx
+           className: "StudioLeaderboardScopes",
+           children: iP.map((PP => (0, YP.jsx)(pP.O, {
+             active: eP === PP.scope,
+             onClick: () => {
+               tP({
+                 scope: PP.scope,
+                 category: KP,
+                 page: 1
+               })
+             },
+             children: RP(PP.title)
+           }, PP.scope)))
+         }), (0, YP.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, YP.jsx)(pP.O, {
+             active: null === KP,
+ ... (107 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L303-L543` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L397-L398) · [Before (L303-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L303-L543)

```diff
- 
-     function lx(xx) {
-       let {
-         name: px,
-         onChange: gx,
-         min: Px,
-         max: Ux,
-         step: Fx,
-         initValue: fx,
-         circleInfoText: kx,
-         format: sx,
-         formatLabel: ax = sx,
-         className: Nx,
-         padStep: lx,
-         disabled: Ix = !1,
-         selectableMax: cx,
- ... (225 more removed lines; see GitHub link above)
+   },
+   6968: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L548-L647` → after: `L403-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L403-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L403-L412) · [Before (L548-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L548-L647)

```diff
-     var Zx = gx(5212),
-       Px = gx(2751),
-       Ux = gx(74),
-       bx = gx(1352),
-       Fx = gx.n(bx),
-       fx = gx(1780),
-       zx = gx(5206),
-       kx = gx(1648),
-       sx = gx(7045),
-       ax = gx(7075),
-       wx = gx(1046),
-       Nx = gx(7099),
-       lx = gx(1526);
- 
-     function Ix(xx) {
-       var px;
- ... (84 more removed lines; see GitHub link above)
+     var AP = RP(1890),
+       fP = RP(1536);
+ 
+     function sP(PP) {
+       let {
+         thumbnail: JP,
+         name: RP
+       } = PP;
+       return (0, fP.jsxs)("div", {
+         className: "StudioTableGameCell",
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L649-L657` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L414) · [Before (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L649-L657)

```diff
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: cx ? `url(${cx})` : void 0
-           }
-         }), kx && (0, lx.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, lx.jsx)(fx.e, {})
-         }), !kx && ax && (0, lx.jsx)("div", {
-           className: "TexturePackName",
+           className: "StudioTableThumbnail",
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L659-L660` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L416-L417) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L659-L660)

```diff
-         }), !kx && Nx && (0, lx.jsx)("div", {
-           className: "TexturePackAuthor",
+         }), (0, fP.jsx)("span", {
+           className: "StudioTableGameName",
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L665-L666` → after: `L422-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L422-L434) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L665-L666)

```diff
-   },
-   7083: (xx, px, gx) => {
+ 
+     function SP(PP) {
+       let {
+         game: JP
+       } = PP;
+       return (0, fP.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, AP.p)(JP),
+         alt: ""
+       })
+     }
+   },
+   8481: (PP, JP, RP) => {
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L668-L670` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L436) · [Before (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L668-L670)

```diff
-       e: () => Fx,
-       h: () => bx,
-       k: () => Ux
+       d: () => AP
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L672-L722` → after: `L438-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L438-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L438-L444) · [Before (L672-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L672-L722)

```diff
-     var Zx = gx(4890);
-     const Px = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
- 
-     function Ux(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zx = {};
-       for (const Px in gx) Zx[Px] = `\0${Px}\0`;
-       return xx(px, Zx).replace(/\0(\w+)\0/g, ((xx, px) => gx[px]))
-     }
- 
-     function bx(xx) {
-       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
-     }
- 
-     function Fx(xx) {
-       const px = new Map(xx.map((xx => [fx(xx).join("."), xx])));
- ... (35 more removed lines; see GitHub link above)
+     const AP = {
+       1: RP(8485),
+       2: RP(8492),
+       3: RP(8501)
+     }
+   },
+   6963: (PP, JP, RP) => {
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L724-L725` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L446) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L724-L725)

```diff
-       d: () => Ux,
-       h: () => bx
+       c: () => GP
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L727-L748` → after: `L448-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L448-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L448-L467) · [Before (L727-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L727-L748)

```diff
-     var Zx = gx(74);
-     const Px = new WeakMap,
-       Ux = xx => {
-         var px;
-         const gx = xx.closest("[data-pad-slider]");
-         return gx && null !== (px = Px.get(gx)) && void 0 !== px ? px : null
-       },
-       bx = (xx, px) => {
-         const gx = (0, Zx.useRef)(px);
-         gx.current = px, (0, Zx.useEffect)((() => {
-           if (xx.current) return ((xx, px) => (Px.set(xx, px), () => {
-             Px.get(xx) === px && Px.delete(xx)
-           }))(xx.current, {
-             adjust: xx => {
-               gx.current.adjust(xx)
-             },
- ... (6 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1536);
+ 
+     function GP(PP) {
+       let {
+         columns: JP,
+         rows: RP,
+         getRowKey: fP,
+         renderRow: GP,
+         className: lP
+       } = PP;
+       return (0, SP.jsxs)("table", {
+         className: sP()("Table", lP),
+         children: [(0, SP.jsx)("thead", {
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L750-L806` → after: `L469-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L469-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/130.js#L469-L485) · [Before (L750-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/130.js#L750-L806)

```diff
-         }), [xx])
-       }
-   },
-   7101: (xx, px, gx) => {
-     function Zx(xx, px) {
-       return bx(xx, px)
-     }
- 
-     function Px(xx, px) {
-       return bx(Ux(xx), Ux(px))
-     }
- 
-     function Ux(xx) {
-       var px, gx, Zx, Px, Ux;
-       return {
-         textureOverrides: null !== (px = xx.textureOverrides) && void 0 !== px ? px : {},
- ... (41 more removed lines; see GitHub link above)
+         }), (0, SP.jsx)("tbody", {
+           children: RP.map(((PP, JP) => (0, SP.jsx)(AP.Fragment, {
+             children: GP(PP, JP)
+           }, fP(PP))))
+         })]
+       })
+     }
+   },
+   6949: () => {},
+   8485: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   8492: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   8501: PP => {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   6967: (xx, px, gx) => {
+   6957: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L6-L8)

```diff
-       e: () => sx,
-       i: () => kx,
-       l: () => ax
+       e: () => jP
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L10-L12)

```diff
-     gx(6974);
-     var Zx = gx(1429),
-       Px = gx(1352),
+     var AP = RP(1337),
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L14-L17` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L10-L16) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L14-L17)

```diff
-       bx = gx(1662),
-       Fx = (gx(74), gx(5872)),
-       fx = gx(1693),
-       zx = gx(1526);
+       sP = RP(1706),
+       SP = RP(1797),
+       GP = RP(4639),
+       lP = RP(832),
+       wP = RP(4610),
+       IP = RP(5716),
+       gP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L21-L26)

```diff
-         children: px,
-         label: gx,
-         className: Px,
-         circleInfoText: Fx,
-         disabled: kx,
-         onLabelClick: sx
+         game: JP
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L28-L38` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L22-L25) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L28-L38)

```diff
-       const {
-         t: ax
-       } = (0, Zx.D)(), wx = (0, zx.jsxs)("div", {
-         className: Ux()("Label", {
-           ClickableLabel: void 0 !== sx
-         }),
-         onClick: sx,
-         children: [ax(gx), Fx && (0, zx.jsx)(fx.b, {
-           name: "circle-info"
-         })]
-       });
+       const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         AP = (0, wP.d)(JP, RP),
+         jP = (0, GP.f)(AP),
+         vP = void 0 !== jP.blurhash;
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L40-L47` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L27-L32) · [Before (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L40-L47)

```diff
-         className: Ux()("LabeledInput", {
-           [Px]: Px,
-           DisabledLabelInput: kx
-         }),
-         children: [Fx && (0, zx.jsx)(bx.h, {
-           tooltipInner: (0, zx.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: ax(Fx)
+         className: "SchematicImageContainer",
+         children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
+           loaderType: "Secondary"
+         }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
+           className: fP()("SchematicImage", IP.j, {
+             SchematicImageFadeIn: jP.fadeIn && !vP
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L49-L97` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L34-L43) · [Before (L49-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L49-L97)

```diff
-           children: wx
-         }), !Fx && wx, px]
-       })
-     }
- 
-     function sx(xx) {
-       let {
-         checked: px,
-         setChecked: gx,
-         disabled: Zx = !1
-       } = xx;
-       return (0, zx.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": Zx || void 0,
-         onClick: xx => {
- ... (33 more removed lines; see GitHub link above)
+           style: (0, IP.f)(jP),
+           children: (0, gP.jsx)(IP.e, {
+             image: jP
+           })
+         }), jP.failed && (0, gP.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, gP.jsx)(sP.b, {
+             name: "face-dizzy"
+           })
+         })]
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L101` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L47) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L101)

```diff
-   6980: (xx, px, gx) => {
+   7111: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L105` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L51-L52) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L105)

```diff
-     var Zx = gx(1352),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L107-L138` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L54-L63) · [Before (L107-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L107-L138)

```diff
-       Ux = gx(6198),
-       bx = gx(1429),
-       Fx = gx(1526);
-     const fx = [...Ux.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function zx(xx) {
-       const {
-         disabled: px,
-         hideWrapper: gx
-       } = xx, {
-         t: Zx
-       } = (0, bx.D)(), zx = xx.advancedMode ? fx.map((px => [px, xx.callbacks[px]])) : Ux.p.map((px => [px, xx.callbacks[px]])), sx = (0, Fx.jsx)("div", {
-         className: Px()("PluginsGrid", {
-           SectionBody: !gx
-         }),
-         children: zx.map((xx => {
- ... (16 more removed lines; see GitHub link above)
+       SP = RP(7038),
+       GP = RP(1797),
+       lP = RP(1442),
+       wP = RP(5324),
+       IP = RP(5452),
+       gP = RP(1706),
+       jP = RP(5329),
+       vP = RP(7114),
+       yP = RP(7119),
+       zP = RP(1536);
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L142-L147` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L67-L71) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L142-L147)

```diff
-         plugin: px,
-         callbacks: {
-           isEnabled: gx,
-           pT: Zx
-         },
-         disabled: Ux
+         folderName: JP,
+         onTexturePackUpdated: fP,
+         disabled: pP = !1,
+         maxFileSizeMb: xP,
+         packOwner: LP
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L151` → after: `L75-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L75-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L75-L125) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L151)

```diff
-       } = (0, bx.D)(), zx = gx();
+       } = (0, lP.A)(), [ZP, nP] = (0, AP.useState)(!1), [DP, TP] = (0, AP.useState)(null), [hP, aP] = (0, AP.useState)(null), YP = (0, AP.useRef)(null);
+       async function iP(PP) {
+         nP(!0);
+         try {
+           const JP = await (0, wP.t)(PP);
+           if ("customGame" === LP && (0, IP.j)(JP)) return void TP(HP(IP.b));
+           if (void 0 !== xP) {
+             const PP = JSON.stringify(JP).length / 1048576;
+             if (PP > xP) return void TP(HP("customTexturePack:packTooBig", {
+               size: PP.toFixed(1),
+               max: xP
+             }))
+           }
+           TP(null), aP(null), fP(JP), YP.current = JP,
+             function(PP, JP) {
+               const AP = PP.modelOverrides;
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L153-L167` → after: `L127-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L127-L141) · [Before (L153-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L153-L167)

```diff
-         className: Px()("PluginCard", {
-           PluginCardEnabled: zx,
-           PluginCardDisabledForm: Ux
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": Ux || void 0,
-         onClick: () => {
-           Ux || Zx(!zx)
-         },
-         children: [(0, Fx.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Fx.jsx)("img", {
-             src: `/textures/games/classic/customGames/${px}.png`,
-             alt: px
-           })
+         className: "CustomTexturePackContainer",
+         children: [(0, zP.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [HP("settingsMenu:customTextureWarning"), ".", (0, zP.jsx)("br", {}), HP("settingsMenu:viewDocumentation"), ":", " ", (0, zP.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), DP && (0, zP.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [HP("general:error"), ": ", DP]
+         }), hP && (0, zP.jsx)("div", {
+           className: "CustomTextureError",
+           children: hP
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L169-L175` → after: `L143-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L143-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L143-L181) · [Before (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L169-L175)

```diff
-           className: "PluginCardBody",
-           children: [(0, Fx.jsx)("div", {
-             className: "PluginCardTitle",
-             children: fx(sx[px])
-           }), (0, Fx.jsx)("div", {
-             className: "PluginCardDescription",
-             children: fx(ax[px])
+           ...WP({
+             className: sP()("CustomTextureFolderUpload", {
+               ActiveDrag: OP,
+               Disabled: pP
+             })
+           }),
+           children: [(0, zP.jsx)("input", {
+             ...mP({
+               webkitdirectory: "true"
+             })
+           }), ZP && (0, zP.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, zP.jsx)(GP.b, {})
+           }), !ZP && !OP && JP && (0, zP.jsxs)(zP.Fragment, {
+             children: [(0, zP.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L202` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L187) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L202)

```diff
-   7002: (xx, px, gx) => {
+   7119: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L204` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L189-L190) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L204)

```diff
-       b: () => zx
+       c: () => IP,
+       g: () => wP
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L206-L210` → after: `L192-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L192-L201) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L206-L210)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1429),
-       bx = gx(1693),
-       Fx = gx(1526);
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(115),
+       GP = RP(5286),
+       lP = RP(1536);
+ 
+     function wP() {
+       return !(0, SP.isMobile)()
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L214-L215` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L205-L207) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L214-L215)

```diff
-         textKey: px,
-         allowed: gx
+         disabled: JP,
+         openFolderPicker: RP,
+         onFiles: SP
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L219-L225` → after: `L211-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L211-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L211-L233) · [Before (L219-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L219-L225)

```diff
-       } = (0, Ux.D)();
-       return (0, Fx.jsxs)("li", {
-         className: Px()("PolicyListItem", gx ? "Allowed" : "NotAllowed"),
-         children: [(0, Fx.jsx)(bx.b, {
-           name: gx ? "check" : "x"
-         }), (0, Fx.jsx)("span", {
-           children: Zx(px)
+       } = (0, sP.A)(), gP = (0, AP.useRef)(null);
+       return (0, lP.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, lP.jsx)("input", {
+           ref: gP,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(PP) {
+             const JP = Array.from(PP.target.files);
+             PP.target.value = "", SP(JP)
+           }
+         }), wP() && (0, lP.jsx)(fP.c, {
+           disabled: JP,
+           onClick: RP,
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L247` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L238) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L247)

```diff
-   6994: (xx, px, gx) => {
+   7075: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L250` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L242-L243) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L250)

```diff
-       g: () => qx
+       h: () => zP,
+       i: () => HP
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L252-L253` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L245-L250) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L252-L253)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
+     var AP = RP(71),
+       fP = RP(7079),
+       sP = RP(5937),
+       SP = RP(1673),
+       GP = RP(4538),
+       lP = RP(1337),
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L255-L264` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L252-L255) · [Before (L255-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L255-L264)

```diff
-       bx = gx(92),
-       Fx = gx(3604),
-       fx = gx(1429),
-       zx = gx(6967),
-       kx = gx(1693),
-       sx = gx(1656),
-       ax = gx(1770),
-       wx = gx(6160),
-       Nx = gx(7002),
-       lx = gx(1526);
+       IP = RP(1658),
+       gP = RP(2160),
+       jP = RP(7105),
+       vP = RP(1536);
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L267-L269` → after: `L258-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L258-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L258-L301) · [Before (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L267-L269)

```diff
-       return (0, bx.createPortal)((0, lx.jsx)(sx.d, {
-         ...xx
-       }), document.body)
+       let {
+         label: JP,
+         onClick: RP,
+         checked: AP,
+         circleInfoText: fP,
+         className: GP,
+         disabled: lP,
+         note: IP
+       } = PP;
+       return (0, vP.jsxs)("div", {
+         "aria-disabled": lP || void 0,
+         "data-pad-focusable": !0,
+         className: wP()("SettingBox CheckboxContainer", {
+           [GP]: GP,
+           SettingBoxDisabled: lP
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L276` → after: `L306-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L306-L323) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L276)

```diff
-         onScrolledToEnd: px
+         name: JP,
+         onChange: RP,
+         min: fP,
+         max: sP,
+         step: GP,
+         initValue: lP,
+         circleInfoText: IP,
+         format: gP,
+         formatLabel: jP = gP,
+         className: yP,
+         padStep: zP,
+         disabled: pP = !1,
+         selectableMax: xP,
+         cappedNote: HP,
+         cappedNoteOnPush: ZP = !1,
+         note: nP,
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L278-L287` → after: `L325-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L325-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L325-L347) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L278-L287)

```diff
-       const gx = (0, Zx.useRef)(null),
-         {
-           after: Px
-         } = (0, wx.f)(gx, "y");
-       return (0, Zx.useEffect)((() => {
-         Px || null === px || void 0 === px || px()
-       }), [Px, px]), (0, lx.jsx)("div", {
-         ref: gx,
-         className: Ux()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: Px
+       const [hP, aP] = (0, AP.useState)(lP), YP = (0, AP.useRef)(lP), [iP, WP] = (0, AP.useState)(!1);
+       (0, AP.useEffect)((() => {
+         lP !== YP.current && WP(!1), YP.current = lP, aP(lP)
+       }), [lP]), (0, AP.useEffect)((() => {
+         WP(!1)
+       }), [xP]);
+       const mP = void 0 !== xP && xP < sP,
+         OP = mP ? {
+           "--slider-selectable": (xP - fP) / (sP - fP)
+         } : void 0,
+         rP = mP && HP && (!ZP || iP) ? HP : nP,
+         XP = (0, vP.jsxs)("div", {
+           className: "SliderText",
+           children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: IP
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L289-L294` → after: `L349-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L349-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L349-L375) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L289-L294)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, lx.jsx)(Nx.b, {
-           allowed: cx,
-           notAllowed: vx
-         })
+         style: OP,
+         children: [void 0 === TP && XP, void 0 !== TP && (0, vP.jsxs)("div", {
+           className: "SliderHeader",
+           children: [XP, TP]
+         }), (0, vP.jsx)("div", {
+           className: "SliderDiv",
+           children: (0, vP.jsx)(LP, {
+             value: hP,
+             min: fP,
+             max: sP,
+             step: GP,
+             onChange: PP => {
+               if (mP && PP > xP && WP(!0), mP && PP >= xP && hP === xP) return;
+               const JP = mP ? Math.min(PP, xP) : PP;
+               mP && JP < xP && WP(!1), YP.current = JP, aP(JP), RP(JP)
+             },
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L300` → after: `L387-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L387-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L387-L402) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L300)

```diff
-         onAnswer: px
+         value: JP,
+         min: RP,
+         max: sP,
+         step: SP,
+         onChange: GP,
+         orientation: lP,
+         reverse: wP,
+         setIsChanging: IP,
+         tooltip: gP,
+         labels: yP,
+         handleLabel: zP,
+         format: LP,
+         onChangeStart: HP,
+         onChangeComplete: ZP,
+         padStep: nP,
+         disabled: DP = !1
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L302-L303` → after: `L404-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L404-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L404-L431) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L302-L303)

```diff
-       const [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(!1), Fx = (0, Zx.useCallback)((() => {
-         bx(!0)
+       const TP = (0, AP.useRef)(null),
+         hP = (0, AP.useRef)(null);
+       (0, AP.useLayoutEffect)((() => {
+         var PP, JP, RP;
+         const AP = null !== (PP = null === (JP = TP.current) || void 0 === JP ? void 0 : JP.querySelector(".rangeslider")) && void 0 !== PP ? PP : null;
+         null === AP || void 0 === AP || AP.setAttribute("data-pad-slider", ""), null === AP || void 0 === AP || AP.setAttribute("data-pad-focusable", ""), null === AP || void 0 === AP || null === (RP = AP.querySelector(".rangeslider__handle")) || void 0 === RP || RP.setAttribute( … [truncated]
+       }), []), (0, AP.useLayoutEffect)((() => {
+         var PP, JP;
+         DP ? null === (PP = hP.current) || void 0 === PP || PP.setAttribute("aria-disabled", "true") : null === (JP = hP.current) || void 0 === JP || JP.removeAttribute("aria-disabled")
+       }), [DP]);
+       const aP = Math.max(xP(SP), xP(RP)),
+         YP = PP => {
+           if (PP >= sP) return sP;
+           if (PP <= RP) return RP;
+           const JP = Number((Math.round((PP - RP) / SP) * SP + RP).toFixed(aP));
+           return Math.min(sP, Math.max(RP, JP))
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L305-L307` → after: `L433-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L433-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L433-L468) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L305-L307)

```diff
-       return (0, lx.jsx)(Ix, {
-         close: () => {
-           px(!1)
+       const WP = (0, AP.useRef)(null),
+         mP = (0, AP.useRef)((() => {}));
+       mP.current = () => {
+         null === IP || void 0 === IP || IP(!1), null === ZP || void 0 === ZP || ZP()
+       }, (0, AP.useLayoutEffect)((() => {
+         const PP = WP.current,
+           JP = TP.current;
+         let RP = !1;
+         const AP = () => {
+             PP.state.active && PP.handleEnd()
+           },
+           fP = PP => {
+             RP = Array.from(PP.touches).some((PP => PP.target instanceof Node && JP.contains(PP.target))), "touchcancel" !== PP.type || RP || AP()
+           },
+           sP = () => {
+             RP || document.hasFocus() || AP()
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L309-L318` → after: `L470-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L470-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L470-L487) · [Before (L309-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L309-L318)

```diff
-         disableExitButton: !0,
-         body: (0, lx.jsxs)(sx.h, {
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           padStartsOn: "content",
-           confirm: {
-             text: "worldBuilder:publishAsGame",
-             disabled: !gx,
-             onClick: () => {
-               px(!0)
+         endDrag: () => {
+           OP.current && (OP.current = !1, null === ZP || void 0 === ZP || ZP())
+         }
+       }), (0, vP.jsx)("div", {
+         ref: TP,
+         style: {
+           display: "contents"
+         },
+         children: (0, vP.jsx)(fP.d, {
+           ref: WP,
+           value: JP,
+           min: RP,
+           max: sP,
+           step: SP,
+           onChange: (PP, JP) => {
+             if ("keydown" !== JP.type) {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L321-L325` → after: `L491-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L491-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L491-L498) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L321-L325)

```diff
-           cancel: {
-             text: "general:cancel",
-             onClick: () => {
-               px(!1)
-             }
+           orientation: lP,
+           reverse: wP,
+           tooltip: gP,
+           labels: yP,
+           handleLabel: zP,
+           format: LP,
+           onChangeStart: () => {
+             null === HP || void 0 === HP || HP(), null === IP || void 0 === IP || IP(!0)
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L327-L341` → after: `L500-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L500-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L500-L502) · [Before (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L327-L341)

```diff
-           children: [(0, lx.jsx)(dx, {
-             onScrolledToEnd: Fx
-           }), (0, lx.jsx)(zx.i, {
-             className: "PublishingPolicyAgree",
-             label: Ux ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
-             disabled: !Ux,
-             onLabelClick: () => {
-               Px(!gx)
-             },
-             children: (0, lx.jsx)(zx.e, {
-               checked: gx,
-               setChecked: Px,
-               disabled: !Ux
-             })
-           })]
+           onChangeComplete: () => {
+             mP.current()
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L346-L367` → after: `L518-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L518-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L518-L538) · [Before (L346-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L346-L367)

```diff
-     function qx() {
-       const {
-         t: xx
-       } = (0, fx.D)(), [px, gx] = (0, Zx.useState)(!1);
-       return (0, lx.jsxs)(lx.Fragment, {
-         children: [(0, lx.jsxs)(ax.S, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             gx(!0)
-           },
-           children: [(0, lx.jsx)(kx.b, {
-             name: "shield-halved"
-           }), " ", xx("worldBuilder:publishingPolicy")]
-         }), px && (0, lx.jsx)(Ix, {
-           close: () => {
-             gx(!1)
- ... (6 more removed lines; see GitHub link above)
+     function ZP(PP) {
+       let {
+         label: JP,
+         options: RP,
+         value: AP,
+         onChange: fP,
+         circleInfoText: sP
+       } = PP;
+       return (0, vP.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, vP.jsxs)("div", {
+           className: "SliderText",
+           children: [JP, sP && (0, vP.jsx)(SP.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: sP
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L372` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L543) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L372)

```diff
-   6961: (xx, px, gx) => {
+   7072: (PP, JP, RP) => {
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L374-L377` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L545-L546) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L374-L377)

```diff
-       h: () => sp,
-       d: () => kp,
-       e: () => zp,
-       l: () => ap
+       c: () => pP,
+       g: () => xP
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L379-L388` → after: `L548-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L548-L551) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L379-L388)

```diff
-     var Zx = gx(74),
-       Px = gx(1648),
-       Ux = gx(1770),
-       bx = gx(2074),
-       Fx = gx(1429),
-       fx = gx(1780),
-       zx = gx(1662),
-       kx = gx(1693),
-       sx = gx(462),
-       ax = gx(1352),
+     var AP = RP(5324),
+       fP = RP(2780),
+       sP = RP(71),
+       SP = RP(1337),
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L390-L396` → after: `L553-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L553-L560) · [Before (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L390-L396)

```diff
-       Nx = gx(475),
-       lx = gx(6198),
-       Ix = gx(792),
-       cx = gx(6967),
-       vx = gx(5152),
-       dx = gx(6980),
-       Yx = gx(1526);
+       lP = RP(1797),
+       wP = RP(5319),
+       IP = RP(1658),
+       gP = RP(7075),
+       jP = RP(7111),
+       vP = RP(1054),
+       yP = RP(7125),
+       zP = RP(1536);
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L400-L403` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L565) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L400-L403)

```diff
-         icon: px,
-         title: gx,
-         disabled: Zx,
-         children: Px
+         setApplySettingsCallback: RP
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L405-L410` → after: `L567-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L567-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L567-L603) · [Before (L405-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L405-L410)

```diff
-       return (0, Yx.jsxs)("div", {
-         className: wx()("ManageCard", {
-           ManageCardDisabled: Zx
-         }),
-         children: [(0, Yx.jsxs)("div", {
-           className: "ManageCardHead",
+       const [, SP] = (0, sP.useReducer)((PP => PP + 1), 0), GP = (0, sP.useRef)(!1), lP = (0, sP.useRef)(null);
+ 
+       function pP(PP, JP) {
+         wP.c.setFromJson(PP, "player");
+         const AP = wP.c.saveTexturePack();
+         if (vP.B) {
+           const PP = wP.c.toJson();
+           AP.then((JP => {
+             JP && (0, yP.b)(PP)
+           }))
+         } else GP.current ||= JP, lP.current !== wP.c.getId() || wP.c.getId() === fP.o.CUSTOM && GP.current ? RP((() => gP.i)) : RP(null);
+         SP()
+       }
+       async function LP(PP) {
+         if (wP.c.getId() !== PP.metaData.id) {
+           if (wP.c.getId() === fP.o.CUSTOM && wP.c.getFromFolderName()) {
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L412-L425` → after: `L605-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L605-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L605-L616) · [Before (L412-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L412-L425)

```diff
-             className: "ManageCardIcon",
-             children: (0, Yx.jsx)(kx.b, {
-               name: px
-             })
-           }), (0, Yx.jsx)("div", {
-             children: (0, Yx.jsx)("h2", {
-               className: "ManageCardTitle",
-               children: gx
-             })
-           })]
-         }), (0, Yx.jsxs)("div", {
-           className: "ManageCardBody",
-           children: [Px, Zx && (0, Yx.jsx)("div", {
-             className: "ManageCardDisabledOverlay"
+             className: "TexturePackList",
+             children: ZP.map((PP => (0, zP.jsx)(xP, {
+               id: PP,
+               isSelected: PP === wP.c.getId(),
+               setSelected: LP
+             }, PP)))
+           }), wP.c.getId() === fP.o.CUSTOM && (0, zP.jsx)(jP.d, {
+             folderName: null !== (JP = wP.c.getFromFolderName()) && void 0 !== JP ? JP : null,
+             onTexturePackUpdated: function(PP) {
+               pP(PP, !0)
+             },
+             packOwner: "player"
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L427` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L618) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L427)

```diff
-         })]
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L433-L435` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L624-L627) · [Before (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L433-L435)

```diff
-         label: px,
-         caption: gx,
-         children: Zx
+         id: JP,
+         isSelected: RP,
+         setSelected: SP,
+         disabled: wP = !1
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L437-L680` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L629-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L629-L635) · [Before (L437-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L437-L680)

```diff
-       return (0, Yx.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [(0, Yx.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: px
-         }), Zx, gx && (0, Yx.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: gx
-         })]
-       })
-     }
- 
-     function nx(xx) {
-       let {
-         label: px,
-         caption: gx,
- ... (228 more removed lines; see GitHub link above)
+       const [IP, gP] = (0, sP.useState)(!0), [jP, vP] = (0, sP.useState)(""), [yP, pP] = (0, sP.useState)(""), [xP, LP] = (0, sP.useState)(""), HP = (0, sP.useRef)({});
+       return (0, sP.useEffect)((() => {
+         (0, AP.p)(JP).then((PP => {
+           var JP;
+           PP && (HP.current = PP, gP(!1), vP(HP.current.metaData.name), pP(HP.current.metaData.author), LP(null !== (JP = HP.current.metaData.previewImage) && void 0 !== JP ? JP : ""))
+         })).catch((PP => {
+           console.warn(`Failed to fetch texture pack ${JP}`, PP)
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L682-L724` → after: `L637-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L637-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L637-L646) · [Before (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L682-L724)

```diff
-       }(px);
-       if (gx.naturalHeight > gx.naturalWidth) throw new tx;
-       const Zx = 1024 * Qx,
-         {
-           dataUrl: Px,
-           finalQuality: Ux
-         } = function(xx, px) {
-           const gx = document.createElement("canvas");
-           gx.width = xx.naturalWidth, gx.height = xx.naturalHeight, gx.getContext("2d").drawImage(xx, 0, 0);
-           let Zx = .92,
-             Px = gx.toDataURL("image/jpeg", Zx);
-           for (; .75 * Px.length > px && Zx > .05;) Zx -= .05, Px = gx.toDataURL("image/jpeg", Zx);
-           return {
-             dataUrl: Px,
-             finalQuality: Zx
-           }
- ... (27 more removed lines; see GitHub link above)
+       }), [JP]), (0, zP.jsxs)("div", {
+         "data-pad-focusable": !0,
+         "aria-disabled": wP || void 0,
+         className: GP()("TexturePack", {
+           Selected: RP,
+           Custom: JP === fP.o.CUSTOM,
+           Disabled: wP
+         }),
+         onClick: () => {
+           IP || wP || SP(HP.current)
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L726-L738` → after: `L648-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L648-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L648-L651) · [Before (L726-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L726-L738)

```diff
-         multiple: !1,
-         onDrop: async xx => {
-           if (0 === xx.length) return;
-           const px = xx[0],
-             gx = ++Dx.current;
-           Cx(null), Bx(!1), lx(null), cx(px.name);
-           try {
-             const xx = await Wx(px);
-             if (gx !== Dx.current) return;
-             lx(xx), Bx(xx.heavilyCompressed)
-           } catch (Zx) {
-             if (gx !== Dx.current) return;
-             Cx(ax(Zx instanceof tx ? "thumbnail:portraitImagesNotAllowed" : Zx instanceof Ox ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
+         children: [(0, zP.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: xP ? `url(${xP})` : void 0
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L816-L834` → after: `L654-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L654-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L654-L660) · [Before (L816-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L816-L834)

```diff
-           className: "ThumbnailUploadError",
-           children: ax("thumbnail:nameRequired", {
-             min: sx.j,
-             max: sx.i
-           })
-         }), (0, Yx.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, Yx.jsx)("input", {
-             type: "checkbox",
-             checked: qx,
-             onChange: xx => {
-               hx(xx.target.checked)
-             }
-           }), ax("thumbnail:setAsThumbnailOnceApproved")]
-         }), Hx && (0, Yx.jsx)("div", {
-           className: "ThumbnailUploadWarning",
- ... (3 more removed lines; see GitHub link above)
+           className: "TexturePackName",
+           children: (0, zP.jsx)(lP.b, {})
+         }), !IP && jP && (0, zP.jsx)("div", {
+           className: "TexturePackName",
+           children: jP
+         }), !IP && yP && (0, zP.jsx)("div", {
+           className: "TexturePackAuthor",
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L963-L1004` → after: `L675-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L675-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L675-L679) · [Before (L963-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L963-L1004)

```diff
-     function Sx(xx) {
-       let {
-         imageUrl: px,
-         thumbnailName: gx,
-         onClose: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, Fx.D)();
-       return (0, Yx.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, Yx.jsx)("div", {
-           className: "ThumbnailDeleteConfirmTitle",
-           children: Px("thumbnail:deleteThumbnail")
-         }), (0, Yx.jsxs)("div", {
-           className: "ThumbnailDeleteConfirmImageContainer",
- ... (26 more removed lines; see GitHub link above)
+     function sP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = {};
+       for (const fP in RP) AP[fP] = `\0${fP}\0`;
+       return PP(JP, AP).replace(/\0(\w+)\0/g, ((PP, JP) => RP[JP]))
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1047-L1068` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L683) · [Before (L1047-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1047-L1068)

```diff
-       let {
-         rejectedThumbnails: px,
-         isAcknowledging: gx,
-         onAcknowledge: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, Fx.D)();
-       return (0, Yx.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, Yx.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: Px("thumbnail:rejectedByModerators")
-         }), px.map((xx => (0, Yx.jsx)(Ex, {
-           rejected: xx
-         }, xx.thumbnail.id))), (0, Yx.jsx)(Ux.p, {
- ... (6 more removed lines; see GitHub link above)
+       return null === PP.file ? null : PP.line > 0 ? `${PP.file}:${PP.line}` : PP.file
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1072-L1119` → after: `L687-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L687-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L687-L690) · [Before (L1072-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1072-L1119)

```diff
-       var px;
-       let {
-         rejected: {
-           thumbnail: gx,
-           rejection: Zx
-         }
-       } = xx;
-       const {
-         t: Px
-       } = (0, Fx.D)(), Ux = null !== (px = (0, ux.d)(rx, Zx.policyId)) && void 0 !== px ? px : rx["custom-game-bad-thumbnail"], bx = new Date(Zx.at).toLocaleDateString();
-       return (0, Yx.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, Yx.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== gx.preview && (0, Yx.jsx)("img", {
-             src: gx.preview,
- ... (32 more removed lines; see GitHub link above)
+       const JP = new Map(PP.map((PP => [lP(PP).join("."), PP])));
+       if (0 === JP.size) return [];
+       const RP = IP([...JP.values()]);
+       return 0 === RP[0].length ? [] : RP
```

#### 52. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1124` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L694) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1124)

```diff
-       return null !== xx.preview ? xx.preview : xx.approved ? `${jx.clientSideServerUrls.s3Url}/${(0,Tx.h)(xx.id)}` : null
+       return fP.map((JP => JP(PP)))
```

#### 53. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1128-L1131` → after: `L699-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L699-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L699-L707) · [Before (L1128-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1128-L1131)

```diff
-       return null !== xx.pendingKey ? {
-         pendingKey: xx.pendingKey
-       } : {
-         thumbnailId: xx.id
+       const JP = fP.map((JP => new Set(PP.map(JP)))),
+         RP = JP.reduce(((PP, JP) => PP * JP.size), 1),
+         AP = JP.every(((PP, JP) => 1 === PP.size || PP.size === wP[JP]));
+       if (RP === PP.length && AP) return [fP.filter(((PP, RP) => 1 === JP[RP].size)).map((JP => JP(PP[0])))];
+       let sP = null;
+       for (let SP = 0; SP < fP.length; SP++) {
+         if (1 === JP[SP].size) continue;
+         const RP = gP(PP, fP[SP]).flatMap(IP);
+         (null === sP || RP.length < sP.length) && (sP = RP)
```

#### 54. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1135-L1212` → after: `L712-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L712-L717) · [Before (L1135-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1135-L1212)

```diff
-     function xp(xx) {
-       var px, gx;
-       let {
-         schematicData: bx,
-         updateSchematicData: zx,
-         publishFormEnabled: sx,
-         onClose: ax
-       } = xx;
-       const {
-         t: Nx
-       } = (0, Fx.D)(), {
-         userContext: lx,
-         isUserContextUpdating: Ix
-       } = (0, Bx.c)(), cx = (0, Hx.c)(), [vx, dx] = (0, Zx.useState)([]), [qx, hx] = (0, Zx.useState)([]), [nx, ox] = (0, Zx.useState)(!0), [Lx, Tx] = (0, Zx.useState)(!1), [Xx, yx] = (0, Zx.useState)(null !== (px = bx.customThumbnailId) && void 0 !== px ? px : null), [Dx, Jx] =  … [truncated]
- 
-       function Mx(xx, px) {
- ... (62 more removed lines; see GitHub link above)
+     function gP(PP, JP) {
+       const RP = new Map;
+       for (const fP of PP) {
+         var AP;
+         const PP = JP(fP);
+         RP.set(PP, [...null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [], fP])
```

#### 55. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1214-L1361` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L719) · [Before (L1214-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1214-L1361)

```diff
-       return (0, Zx.useEffect)((() => {
-         !1 === Ix && ux()
-       }), [Ix, ux]), (0, Yx.jsxs)("div", {
-         className: "BloxdForm ThumbnailSection",
-         children: [(0, Yx.jsxs)("div", {
-           className: "SectionTitle",
-           children: [Nx("thumbnail:gameThumbnail"), Dx && (0, Yx.jsx)("span", {
-             className: wx()("ThumbnailActionMsg", `ThumbnailActionMsg--${Dx.type}`),
-             children: Dx.text
-           })]
-         }), (0, Yx.jsxs)("div", {
-           className: "SectionBody",
-           children: [qx.length > 0 && (0, Yx.jsx)(mx, {
-             rejectedThumbnails: qx,
-             isAcknowledging: Lx,
-             onAcknowledge: async function() {
- ... (132 more removed lines; see GitHub link above)
+       return [...RP.values()]
```

#### 56. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1363-L1379` → after: `L721-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L721-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L721-L729) · [Before (L1363-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1363-L1379)

```diff
-     var pp = gx(2751),
-       gp = gx(7037),
-       Zp = gx(7043),
-       Pp = gx(7075);
- 
-     function Up(xx) {
-       let {
-         schematicData: px,
-         setTexturePack: gx,
-         initializeTexturePack: Px,
-         publishFormEnabled: Ux
-       } = xx;
-       const {
-         t: bx
-       } = (0, Fx.D)(), [fx, zx] = (0, Zx.useState)(null), [kx, sx] = (0, Zx.useState)(null), [ax, Nx] = (0, Zx.useState)(!1), lx = (0, Hx.c)(), Ix = Ux && !ax, cx = px.customTexturePackKey;
- 
- ... (1 more removed lines; see GitHub link above)
+   },
+   7105: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP,
+       f: () => SP
+     });
+     var AP = RP(71);
+     const fP = new WeakMap,
+       sP = PP => {
```

#### 57. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1381-L1405` → after: `L731-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L731-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L731-L741) · [Before (L1381-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1381-L1405)

```diff
-         zx(xx.metaData.id), sx(null !== (px = xx.metaData.fromFolderName) && void 0 !== px ? px : null), (xx.metaData.id !== pp.o.CUSTOM || xx.metaData.fromFolderName) && gx(xx)
-       }
-       return (0, Zx.useEffect)((() => {
-         cx && (Nx(!0), (0, gp.d)(cx).then((xx => {
-           var px;
-           lx.current && (xx ? (zx(xx.metaData.id), sx(null !== (px = xx.metaData.fromFolderName) && void 0 !== px ? px : null), Px(xx)) : console.error(`No texture pack at ${cx}`))
-         })).catch((xx => {
-           console.error("Error fetching texture pack: ", xx)
-         })).finally((() => {
-           Nx(!1)
-         })))
-       }), [cx, Px, lx]), (0, Yx.jsxs)("div", {
-         className: "BloxdForm TexturePackSection",
-         children: [(0, Yx.jsx)("div", {
-           className: "SectionTitle",
-           children: bx("customTexturePack:customTexturePack")
- ... (9 more removed lines; see GitHub link above)
+         const RP = PP.closest("[data-pad-slider]");
+         return RP && null !== (JP = fP.get(RP)) && void 0 !== JP ? JP : null
+       },
+       SP = (PP, JP) => {
+         const RP = (0, AP.useRef)(JP);
+         RP.current = JP, (0, AP.useEffect)((() => {
+           if (PP.current) return ((PP, JP) => (fP.set(PP, JP), () => {
+             fP.get(PP) === JP && fP.delete(PP)
+           }))(PP.current, {
+             adjust: PP => {
+               RP.current.adjust(PP)
```

#### 58. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1407-L1518` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L743-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L743-L747) · [Before (L1407-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1407-L1518)

```diff
-             children: (0, Yx.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(pp.o).map((xx => (0, Yx.jsx)(Zp.f, {
-             id: xx,
-             isSelected: xx === fx,
-             setSelected: vx,
-             disabled: !Ix
-           }, xx)))]
-         }), fx === pp.o.CUSTOM && (0, Yx.jsx)(Pp.b, {
-           folderName: kx,
-           onTexturePackUpdated: vx,
-           disabled: !Ix,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
- ... (96 more removed lines; see GitHub link above)
+             setFraction: PP => {
+               RP.current.setFraction(PP)
+             },
+             endDrag: () => {
+               RP.current.endDrag()
```

#### 59. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1536-L1537` → after: `L750-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L750-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L750-L755) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1536-L1537)

```diff
-         })]
-       })
+         }), [PP])
+       }
+   },
+   7129: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return SP(PP, JP)
```

#### 60. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1540-L1579` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L758-L759) · [Before (L1540-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1540-L1579)

```diff
-     function kp(xx) {
-       let {
-         editor: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, Fx.D)(), {
-         schematicData: Zx,
-         formEnabled: Px,
-         hasUnsavedChanges: bx,
-         publishSuspendedUntil: sx
-       } = px, ax = (0, Dx.f)(), wx = !0 === Zx.gamePublished ? sx : null, Nx = Px && bx && null === wx;
-       return (0, Yx.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== wx && (0, Yx.jsx)("div", {
-           className: "SchematicPageFooterNotice",
- ... (24 more removed lines; see GitHub link above)
+     function fP(PP, JP) {
+       return SP(sP(PP), sP(JP))
```

#### 61. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1583-L1595` → after: `L763-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L763-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L763-L772) · [Before (L1583-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1583-L1595)

```diff
-       let {
-         schematic: px,
-         onSchematicUpdate: gx,
-         onClose: Px,
-         inSourceWorld: bx,
-         presetGameCategory: fx
-       } = xx;
-       const {
-         t: zx
-       } = (0, Fx.D)();
- 
-       function kx() {
-         null === Px || void 0 === Px || Px()
+       var JP, RP, AP, fP, sP;
+       return {
+         textureOverrides: null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {},
+         modelOverrides: null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {},
+         skyBoxes: null !== (AP = PP.skyBoxes) && void 0 !== AP ? AP : {},
+         customCss: null !== (fP = PP.customCss) && void 0 !== fP ? fP : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (sP = PP.animations) && void 0 !== sP ? sP : {}
```

#### 62. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1628-L1731` → after: `L776-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L776-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L776-L782) · [Before (L1628-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1628-L1731)

```diff
-     function ap(xx) {
-       let {
-         schematic: px,
-         onSchematicUpdate: gx,
-         onClose: Zx,
-         inSourceWorld: Ux,
-         presetGameCategory: bx
-       } = xx;
-       Px.NotificationProvider.showCustomPopup({
-         body: xx => (0, Yx.jsx)(sp, {
-           schematic: px,
-           onSchematicUpdate: gx,
-           onClose: xx,
-           inSourceWorld: Ux,
-           presetGameCategory: bx
-         }),
- ... (88 more removed lines; see GitHub link above)
+     function SP(PP, JP) {
+       if (PP === JP) return !0;
+       if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
+       const RP = PP,
+         AP = JP,
+         fP = Object.keys(RP);
+       return fP.length === Object.keys(AP).length && fP.every((PP => Object.prototype.hasOwnProperty.call(AP, PP) && SP(RP[PP], AP[PP])))
```
