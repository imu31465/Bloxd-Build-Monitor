# Changed — Bundle Modifications Report (Part 028 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `28 / 87` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1353-L1421` → after: `L361-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L361-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L361-L389) · [Before (L1353-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1353-L1421)

```diff
-       })()))), qU.slice(0, RU)
-     }
- 
-     function co(UU) {
-       const oU = [];
-       let yU = 0;
-       for (const nU of UU) oU.push(yU), yU += nU.byteLength;
-       let qU = 0;
-       const RU = yU => {
-           for (; oU[qU] > yU;) qU--;
-           for (; qU + 1 < oU.length && oU[qU + 1] <= yU;) qU++;
-           return UU[qU][yU - oU[qU]]
-         },
-         DU = UU => RU(UU) * 2 ** 24 + 65536 * RU(UU + 1) + 256 * RU(UU + 2) + RU(UU + 3);
-       let VU = 0,
-         kU = !1,
- ... (53 more removed lines; see GitHub link above)
+         this.stencil.copyTo(uU.stencil);
+         for (const tU in this._textures) uU.setTexture(tU, this._textures[tU]);
+         for (const tU in this._internalTextures) uU.setInternalTexture(tU, this._internalTextures[tU]);
+         for (const tU in this._textureArrays) uU.setTextureArray(tU, this._textureArrays[tU]);
+         for (const tU in this._externalTextures) uU.setExternalTexture(tU, this._externalTextures[tU]);
+         for (const tU in this._ints) uU.setInt(tU, this._ints[tU]);
+         for (const tU in this._uints) uU.setUInt(tU, this._uints[tU]);
+         for (const tU in this._floats) uU.setFloat(tU, this._floats[tU]);
+         for (const tU in this._floatsArrays) uU.setFloats(tU, this._floatsArrays[tU]);
+         for (const tU in this._colors3) uU.setColor3(tU, this._colors3[tU]);
+         for (const tU in this._colors3Arrays) uU._colors3Arrays[tU] = this._colors3Arrays[tU];
+         for (const tU in this._colors4) uU.setColor4(tU, this._colors4[tU]);
+         for (const tU in this._colors4Arrays) uU._colors4Arrays[tU] = this._colors4Arrays[tU];
+         for (const tU in this._vectors2) uU.setVector2(tU, this._vectors2[tU]);
+         for (const tU in this._vectors3) uU.setVector3(tU, this._vectors3[tU]);
+         for (const tU in this._vectors4) uU.setVector4(tU, this._vectors4[tU]);
+ ... (13 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1423-L1451` → after: `L391-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L391-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L391-L399) · [Before (L1423-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1423-L1451)

```diff
-     }
- 
-     function Uy(UU, oU) {
-       return `${UU}/${oU}`
-     }
- 
-     function oy(UU) {
-       const oU = function(UU) {
-         return UU.map(((oU, yU) => {
-           const qU = UU[yU + 1];
-           return void 0 === qU ? oU.endMs : Math.min(oU.endMs, qU.startMs)
-         }))
-       }(UU);
-       return UU.map(((UU, yU) => ({
-         ...UU,
-         endMs: oU[yU]
- ... (13 more removed lines; see GitHub link above)
+       dispose(UU, uU, FU) {
+         if (uU) {
+           let UU;
+           for (UU in this._textures) this._textures[UU].dispose();
+           for (UU in this._internalTextures) this._internalTextures[UU].dispose();
+           for (UU in this._textureArrays) {
+             const uU = this._textureArrays[UU];
+             for (let UU = 0; UU < uU.length; UU++) uU[UU].dispose()
+           }
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1453-L1488` → after: `L401-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L401-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L401-L410) · [Before (L1453-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1453-L1488)

```diff
-       }
-       return null
-     }
- 
-     function qy(UU, oU) {
-       return (oU - UU.startMs) / 1e3
-     }
- 
-     function Ry(UU) {
-       return Math.max(.4, .1 * UU)
-     }
- 
-     function Dy(UU) {
-       return Math.max(.0625, Math.min(16, UU))
-     }
-     class Vy {
- ... (20 more removed lines; see GitHub link above)
+         this._textures = {}, this._internalTextures = {}, super.dispose(UU, uU, FU)
+       }
+       serialize() {
+         const UU = tU.b.Serialize(this);
+         let uU;
+         for (uU in UU.customType = "BABYLON.ShaderMaterial", UU.uniqueId = this.uniqueId, UU.options = this._options, UU.shaderPath = this._shaderPath, UU.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, UU.stencil = this.stencil.serialize(), UU.textures = {}, this._texture … [truncated]
+         for (uU in UU.textureArrays = {}, this._textureArrays) {
+           UU.textureArrays[uU] = [];
+           const FU = this._textureArrays[uU];
+           for (let tU = 0; tU < FU.length; tU++) UU.textureArrays[uU].push(FU[tU].serialize())
```

#### 57. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1490-L1518` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L412-L418) · [Before (L1490-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1490-L1518)

```diff
-       }
-       failedAt(UU) {
-         const oU = yy(this.segments, UU);
-         return null !== oU && this.failed.has(oU.sequence)
-       }
-       replaceSegments(UU, oU) {
-         for (const yU of this.slots.values()) this.release(yU);
-         this.slots.clear(), this.failed.clear(), this.segments = oy(UU), this.segmentUrls.reset(this.segments), this.still = oU
-       }
-       update(UU) {
-         var oU, yU;
-         this.segmentUrls.update(this.segments, UU, this.clock.speed);
-         const qU = yy(this.segments, UU),
-           RU = function(UU, oU) {
-             const yU = UU.find((UU => UU.startMs > oU));
-             return void 0 === yU ? null : yU.startMs - oU <= ("parts" in yU ? 15e3 : 8e3) ? yU : null
- ... (13 more removed lines; see GitHub link above)
+         for (uU in UU.ints = {}, this._ints) UU.ints[uU] = this._ints[uU];
+         for (uU in UU.uints = {}, this._uints) UU.uints[uU] = this._uints[uU];
+         for (uU in UU.floats = {}, this._floats) UU.floats[uU] = this._floats[uU];
+         for (uU in UU.floatsArrays = {}, this._floatsArrays) UU.floatsArrays[uU] = this._floatsArrays[uU];
+         for (uU in UU.colors3 = {}, this._colors3) {
+           const FU = this._colors3[uU];
+           UU.colors3[uU] = [FU.r, FU.g, FU.b]
```

#### 58. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1520-L1534` → after: `L420-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L420-L423) · [Before (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1520-L1534)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: UU,
-           sumAbsDriftMs: oU,
-           maxAbsDriftMs: yU,
-           withinOneFrame: qU,
-           seeks: RU
-         } = this.stats;
-         return {
-           frames: UU,
-           meanAbsDriftMs: 0 === UU ? 0 : oU / UU,
-           maxAbsDriftMs: yU,
-           withinOneFrame: 0 === UU ? 1 : qU / UU,
-           seeks: RU
+         for (uU in UU.colors3Arrays = {}, this._colors3Arrays) UU.colors3Arrays[uU] = this._colors3Arrays[uU];
+         for (uU in UU.colors4 = {}, this._colors4) {
+           const FU = this._colors4[uU];
+           UU.colors4[uU] = [FU.r, FU.g, FU.b, FU.a]
```

#### 59. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1536-L1543` → after: `L425-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L425-L428) · [Before (L1536-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1536-L1543)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         for (uU in UU.colors4Arrays = {}, this._colors4Arrays) UU.colors4Arrays[uU] = this._colors4Arrays[uU];
+         for (uU in UU.vectors2 = {}, this._vectors2) {
+           const FU = this._vectors2[uU];
+           UU.vectors2[uU] = [FU.x, FU.y]
```

#### 60. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1545-L1743` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L430-L432) · [Before (L1545-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1545-L1743)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const UU of this.slots.values()) this.release(UU);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(UU, oU) {
-         const {
-           video: yU
-         } = UU;
-         if (yU.seeking) return;
-         const {
-           playing: qU,
-           speed: RU
- ... (183 more removed lines; see GitHub link above)
+         for (uU in UU.vectors3 = {}, this._vectors3) {
+           const FU = this._vectors3[uU];
+           UU.vectors3[uU] = [FU.x, FU.y, FU.z]
```

#### 61. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1745-L1756` → after: `L434-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L434-L436) · [Before (L1745-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1745-L1756)

```diff
-       }
-       getState() {
-         const UU = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(UU),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(UU),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         for (uU in UU.vectors4 = {}, this._vectors4) {
+           const FU = this._vectors4[uU];
+           UU.vectors4[uU] = [FU.x, FU.y, FU.z, FU.w]
```

#### 62. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1759-L1813` → after: `L449-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L449-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L449-L471) · [Before (L1759-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1759-L1813)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (39 more removed lines; see GitHub link above)
+     }
+ 
+     function qU(UU, uU, FU) {
+       const aU = tU.b.Parse((() => new bU(UU.name, uU, UU.shaderPath, UU.options, UU.storeEffectOnSubMeshes)), UU, uU, FU);
+       let pU;
+       for (pU in UU.stencil && aU.stencil.parse(UU.stencil, uU, FU), UU.textures) aU.setTexture(pU, nU.h.Parse(UU.textures[pU], uU, FU));
+       for (pU in UU.textureArrays) {
+         const tU = UU.textureArrays[pU],
+           gU = [];
+         for (let UU = 0; UU < tU.length; UU++) gU.push(nU.h.Parse(tU[UU], uU, FU));
+         aU.setTextureArray(pU, gU)
+       }
+       for (pU in UU.ints) aU.setInt(pU, UU.ints[pU]);
+       for (pU in UU.uints) aU.setUInt(pU, UU.uints[pU]);
+       for (pU in UU.floats) aU.setFloat(pU, UU.floats[pU]);
+       for (pU in UU.floatsArrays) aU.setFloats(pU, UU.floatsArrays[pU]);
+ ... (7 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1815-L1816` → after: `L473-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L473-L488) · [Before (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1815-L1816)

```diff
-       seekToTime(UU) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, UU))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       for (pU in UU.colors3Arrays) {
+         const uU = UU.colors3Arrays[pU].reduce(((UU, uU, FU) => (FU % 3 === 0 ? UU.push([uU]) : UU[UU.length - 1].push(uU), UU)), []).map((UU => ({
+           r: UU[0],
+           g: UU[1],
+           b: UU[2]
+         })));
+         aU.setColor3Array(pU, uU)
+       }
+       for (pU in UU.colors4) {
+         const uU = UU.colors4[pU];
+         aU.setColor4(pU, {
+           r: uU[0],
+           g: uU[1],
+           b: uU[2],
+           a: uU[3]
+         })
```

#### 64. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1818-L1820` → after: `L490-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L490-L497) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1818-L1820)

```diff
-       syncDom() {
-         var UU;
-         null === (UU = this.domLayer) || void 0 === UU || UU.sync(this.clock.timeMs(), this.clock.playing)
+       for (pU in UU.colors4Arrays) {
+         const uU = UU.colors4Arrays[pU].reduce(((UU, uU, FU) => (FU % 4 === 0 ? UU.push([uU]) : UU[UU.length - 1].push(uU), UU)), []).map((UU => ({
+           r: UU[0],
+           g: UU[1],
+           b: UU[2],
+           a: UU[3]
+         })));
+         aU.setColor4Array(pU, uU)
```

#### 65. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1822-L1823` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L499-L504) · [Before (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1822-L1823)

```diff
-       emit() {
-         this.emitState(this.getState())
+       for (pU in UU.vectors2) {
+         const uU = UU.vectors2[pU];
+         aU.setVector2(pU, {
+           x: uU[0],
+           y: uU[1]
+         })
```

#### 66. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1825-L1827` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L506-L512) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1825-L1827)

```diff
-       emitState(UU) {
-         this.lastState = UU;
-         for (const oU of this.listeners) oU(UU)
+       for (pU in UU.vectors3) {
+         const uU = UU.vectors3[pU];
+         aU.setVector3(pU, {
+           x: uU[0],
+           y: uU[1],
+           z: uU[2]
+         })
```

#### 67. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1829-L2011` → after: `L514-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L514-L520) · [Before (L1829-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L1829-L2011)

```diff
-     }
-     const ny = 2500,
-       Ty = 5;
- 
-     function hy(UU) {
-       let {
-         label: oU,
-         AZ: yU,
-         wide: qU = !1
-       } = UU;
-       return (0, CU.jsx)("span", {
-         className: `brv-key${yU?" brv-key-held":""}${qU?" brv-key-wide":""}`,
-         children: oU
-       })
-     }
-     const Py = [{
- ... (167 more removed lines; see GitHub link above)
+       for (pU in UU.vectors4) {
+         const uU = UU.vectors4[pU];
+         aU.setVector4(pU, {
+           x: uU[0],
+           y: uU[1],
+           z: uU[2],
+           w: uU[3]
```

#### 68. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2013-L2034` → after: `L522-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L522-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L522-L533) · [Before (L2013-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L2013-L2034)

```diff
-       })
-     }
-     const Ky = {
-       play: "M7 4v16l13-8z",
-       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
-       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
-     };
- 
-     function Fy(UU) {
-       let {
-         label: oU,
-         onClick: yU,
-         children: qU
-       } = UU;
-       return (0, CU.jsx)("button", {
-         type: "button",
- ... (6 more removed lines; see GitHub link above)
+       }
+       for (pU in UU.quaternions) aU.setQuaternion(pU, gU.h.FromArray(UU.quaternions[pU]));
+       for (pU in UU.matrices) aU.setMatrix(pU, gU.e.FromArray(UU.matrices[pU]));
+       const NU = aU;
+       for (pU in UU.matrixArray) NU._matrixArrays[pU] = new Float32Array(UU.matrixArray[pU]);
+       for (pU in UU.matrices3x3) aU.setMatrix3x3(pU, UU.matrices3x3[pU]);
+       for (pU in UU.matrices2x2) aU.setMatrix2x2(pU, UU.matrices2x2[pU]);
+       for (pU in UU.vectors2Arrays) aU.setArray2(pU, UU.vectors2Arrays[pU]);
+       for (pU in UU.vectors3Arrays) aU.setArray3(pU, UU.vectors3Arrays[pU]);
+       for (pU in UU.vectors4Arrays) aU.setArray4(pU, UU.vectors4Arrays[pU]);
+       for (pU in UU.quaternionsArrays) aU.setArray4(pU, UU.quaternionsArrays[pU]);
+       return aU
```

#### 69. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2036-L2040` → after: `L535-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L535-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L535-L545) · [Before (L2036-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L2036-L2040)

```diff
- 
-     function ey(UU) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
-         console.warn("Couldn't toggle fullscreen.", UU)
+     async function CU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+       return await new Promise(((aU, gU) => {
+         const pU = new dU.b;
+         pU.addEventListener("readystatechange", (() => {
+           if (4 == pU.readyState)
+             if (200 == pU.status) {
+               const uU = qU(JSON.parse(pU.responseText), FU || oU.e.LastCreatedScene, tU);
+               UU && (uU.name = UU), aU(uU)
+             } else gU("Unable to load the ShaderMaterial")
+         })), pU.open("GET", uU), pU.send()
```

#### 70. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2043-L2492` → after: `L548-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L548-L561) · [Before (L2043-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L2043-L2492)

```diff
- 
-     function ly(UU) {
-       let {
-         data: oU,
-         className: yU,
-         autoPlay: RU = !1,
-         options: DU,
-         labels: VU = Cy,
-         onController: kU
-       } = UU;
-       const MU = (0, qU.useRef)(null),
-         ZU = (0, qU.useRef)(null),
-         nU = (0, qU.useRef)(DU);
-       nU.current = DU;
-       const TU = (0, qU.useRef)(RU);
-       TU.current = RU;
- ... (434 more removed lines; see GitHub link above)
+     async function vU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+       const tU = this?.SnippetUrl ?? bU.SnippetUrl;
+       return await new Promise(((aU, gU) => {
+         const pU = new dU.b;
+         pU.addEventListener("readystatechange", (() => {
+           if (4 == pU.readyState)
+             if (200 == pU.status) {
+               const tU = JSON.parse(JSON.parse(pU.responseText).jsonPayload),
+                 gU = qU(JSON.parse(tU.shaderMaterial), uU || oU.e.LastCreatedScene, FU);
+               gU.snippetId = UU, aU(gU)
+             } else gU("Unable to load the snippet " + UU)
+         })), pU.open("GET", tU + "/" + UU.replace(/#/g, "/")), pU.send()
+       }))
```

#### 71. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2495-L2636` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/326.js#L567-L568) · [Before (L2495-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/326.js#L2495-L2636)

```diff
-     function xy(UU) {
-       var oU, yU;
-       let {
-         gameAnalyticsId: RU,
-         userContext: VU
-       } = UU;
-       const {
-         t: kU
-       } = (0, aU.J)(), MU = function(UU, oU) {
-         const {
-           t: yU
-         } = (0, aU.J)(), [RU, DU] = (0, qU.useState)({
-           status: "loading"
-         });
-         return (0, qU.useEffect)((() => {
-           let qU = !1;
- ... (126 more removed lines; see GitHub link above)
+     function GU() {
+       sU || (sU = !0, bU.Parse = qU, bU.ParseFromFileAsync = CU, bU.ParseFromSnippetAsync = vU, bU.CreateFromSnippetAsync = iU, (0, LU.f)("BABYLON.ShaderMaterial", bU))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L4-L6) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L5-L9)

```diff
-   43866: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => QV,
-       f: () => AV,
-       j: () => nM
+   44273: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => JF
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11-L39` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L8-L12) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L11-L39)

```diff
-     var qU, RU = Object.defineProperty,
-       DU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? RU(UU, oU, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: yU
-       }) : UU[oU] = yU)(UU, "symbol" !== typeof oU ? oU + "" : oU, yU),
-       VU = Object.defineProperty,
-       kU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? VU(UU, oU, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: yU
-       }) : UU[oU] = yU)(UU, "symbol" !== typeof oU ? oU + "" : oU, yU),
-       MU = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(MU || {});
-     const ZU = {
- ... (13 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU);
+     const pU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       nU = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L42-L66` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L15-L23) · [Before (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L42-L66)

```diff
-       if (TU[UU]) return TU[UU];
-       const oU = globalThis[UU],
-         yU = oU.prototype,
-         qU = UU in ZU ? ZU[UU] : void 0,
-         RU = Boolean(qU && qU.every((UU => {
-           var oU, qU;
-           return Boolean(null == (qU = null == (oU = Object.getOwnPropertyDescriptor(yU, UU)) ? void 0 : oU.get) ? void 0 : qU.toString().includes("[native code]"))
-         }))),
-         DU = UU in nU ? nU[UU] : void 0,
-         VU = Boolean(DU && DU.every((UU => {
-           var oU;
-           return "function" === typeof yU[UU] && (null == (oU = yU[UU]) ? void 0 : oU.toString().includes("[native code]"))
-         })));
-       if (RU && VU && !globalThis.Zone) return TU[UU] = oU.prototype, oU.prototype;
-       try {
-         const qU = document.createElement("iframe");
- ... (9 more removed lines; see GitHub link above)
+       return UU.down && UU.inPlay && !UU.bound
+     }
+ 
+     function dU(UU, uU) {
+       let FU = 0,
+         tU = UU.length;
+       for (; FU < tU;) {
+         const aU = FU + tU >> 1;
+         UU[aU].atMs <= uU ? FU = aU + 1 : tU = aU
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L71-L77` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L28-L33) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L71-L77)

```diff
-     function mU(UU, oU, yU) {
-       var qU, RU;
-       const DU = null == (qU = pU[UU]) ? void 0 : qU[yU];
-       if (DU) return DU.call(oU);
-       const VU = PU(UU),
-         kU = null == (RU = Object.getOwnPropertyDescriptor(VU, yU)) ? void 0 : RU.get;
-       return kU ? ((pU[UU] || (pU[UU] = {}))[yU] = kU, kU.call(oU)) : oU[yU]
+     function AU(UU) {
+       let {
+         code: uU,
+         unbound: FU
+       } = UU;
+       return `${uU}:${FU}`
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L81-L85` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L36-L37) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L81-L85)

```diff
-     function wU(UU, oU, yU) {
-       const qU = `${UU}.${String(yU)}`;
-       if (CU[qU]) return CU[qU].bind(oU);
-       const RU = PU(UU)[yU];
-       return "function" !== typeof RU ? oU[yU] : (CU[qU] = RU, RU.bind(oU))
+     function oU(UU, uU) {
+       return uU[1] - UU[1] || (UU[0] < uU[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L90-L158` → after: `L40-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L40-L71) · [Before (L90-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L90-L158)

```diff
-       ownerDocument: function(UU) {
-         return mU("Node", UU, "ownerDocument")
-       },
-       childNodes: function(UU) {
-         return mU("Node", UU, "childNodes")
-       },
-       parentNode: function(UU) {
-         return mU("Node", UU, "parentNode")
-       },
-       parentElement: function(UU) {
-         return mU("Node", UU, "parentElement")
-       },
-       textContent: function(UU) {
-         return mU("Node", UU, "textContent")
-       },
-       firstChild: function(UU) {
- ... (53 more removed lines; see GitHub link above)
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L162` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L75-L79) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L162)

```diff
-       return UU.nodeType === UU.ELEMENT_NODE
+       var uU;
+       const FU = WU[UU];
+       if (void 0 !== FU) return FU;
+       const tU = null !== (uU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== uU ? uU : /^Numpad(.+)$/.exec(UU);
+       return null !== tU ? UU.startsWith("Numpad") ? `Num ${tU[1]}` : tU[1] : UU
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L166-L167` → after: `L87-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L87-L106) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L166-L167)

```diff
-       const oU = UU && "host" in UU && "mode" in UU && FU.host(UU) || null;
-       return Boolean(oU && "shadowRoot" in oU && FU.shadowRoot(oU) === UU)
+       const uU = Math.max(0, Math.floor(UU / 1e3)),
+         FU = Math.floor(uU / 3600),
+         tU = Math.floor(uU % 3600 / 60),
+         aU = String(uU % 60).padStart(2, "0");
+       return FU > 0 ? `${FU}:${String(tU).padStart(2,"0")}:${aU}` : `${tU}:${aU}`
+     }
+ 
+     function CU(UU, uU) {
+       return getComputedStyle(UU).getPropertyValue(uU).trim()
+     }
+ 
+     function vU(UU, uU) {
+       switch (UU.kind) {
+         case "note":
+           return UU.label;
+         case "hidden":
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L171` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L110-L127) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L171)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(UU)
+       let {
+         draw: uU,
+         className: FU
+       } = UU;
+       const aU = (0, tU.useRef)(null);
+       return (0, tU.useEffect)((() => {
+         const UU = aU.current,
+           FU = UU.getContext("2d");
+         if (null === uU || null === FU) return;
+         const {
+           clientWidth: tU,
+           clientHeight: gU
+         } = UU, pU = window.devicePixelRatio;
+         UU.width = Math.round(tU * pU), UU.height = Math.round(gU * pU), FU.setTransform(pU, 0, 0, pU, 0, 0), uU(FU, tU, gU, UU)
+       }), [uU]), (0, eU.jsx)("canvas", {
+         ref: aU,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L175-L184` → after: `L131-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L131-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L131-L349) · [Before (L175-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L175-L184)

```diff
-       try {
-         const yU = UU.rules || UU.cssRules;
-         if (!yU) return null;
-         let qU = UU.href;
-         !qU && UU.ownerNode && (qU = UU.ownerNode.baseURI);
-         const RU = Array.from(yU, (UU => aU(UU, qU))).join("");
-         return (oU = RU).includes(" background-clip: text;") && !oU.includes(" -webkit-background-clip: text;") && (oU = oU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), oU
-       } catch (yU) {
-         return null
-       }
+       let {
+         controller: uU,
+         frames: FU,
+         input: aU,
+         markers: gU,
+         inactiveRanges: pU,
+         videoGaps: dU,
+         labels: AU
+       } = UU;
+       const {
+         timeline: WU
+       } = uU, sU = (0, tU.useRef)(null), [GU, PU] = (0, tU.useState)(0), [hU, EU] = (0, tU.useState)(null), yU = (0, tU.useRef)(null), cU = Math.max(1, WU.durationMs);
+       ! function(UU, uU, FU) {
+         (0, tU.useEffect)((() => {
+           let tU = 0,
+             aU = NaN;
+ ... (203 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L188-L213` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L364-L371) · [Before (L188-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L188-L213)

```diff
-     function aU(UU, oU) {
-       if (function(UU) {
-           return "styleSheet" in UU
-         }(UU)) {
-         let oU;
-         try {
-           oU = rU(UU.styleSheet) || function(UU) {
-             const {
-               cssText: oU
-             } = UU;
-             if (oU.split('"').length < 3) return oU;
-             const yU = ["@import", `url(${JSON.stringify(UU.href)})`];
-             return "" === UU.layerName ? yU.push("layer") : UU.layerName && yU.push(`layer(${UU.layerName})`), UU.supportsText && yU.push(`supports(${UU.supportsText})`), UU.media.length && yU.push(UU.media.mediaText), yU.join(" ") + ";"
-           }(UU)
-         } catch (yU) {
-           oU = UU.cssText
- ... (10 more removed lines; see GitHub link above)
+     function QU(UU) {
+       const uU = UU.filter((UU => UU.endMs > UU.startMs)).sort(((UU, uU) => UU.startMs - uU.startMs)),
+         FU = [];
+       for (const tU of uU) {
+         const UU = FU.at(-1);
+         void 0 !== UU && tU.startMs <= UU.endMs ? UU.endMs = Math.max(UU.endMs, tU.endMs) : FU.push({
+           ...tU
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L217-L229` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L376-L380) · [Before (L217-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L217-L229)

```diff
-       constructor() {
-         kU(this, "idNodeMap", new Map), kU(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(UU) {
-         var oU;
-         if (!UU) return -1;
-         return (null == (oU = this.getMeta(UU)) ? void 0 : oU.id) ?? -1
-       }
-       PVU(UU) {
-         return this.idNodeMap.get(UU) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       constructor(UU) {
+         this.Ie = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ie = QU(UU), this.positionStarts = [];
+         let uU = 0;
+         for (const FU of this.Ie) this.positionStarts.push(uU), uU += FU.endMs - FU.startMs;
+         this.durationMs = uU
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L231-L232` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L382-L384) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L231-L232)

```diff
-       getMeta(UU) {
-         return this.nodeMetaMap.get(UU) || null
+       get startMs() {
+         var UU, uU;
+         return null !== (UU = null === (uU = this.Ie[0]) || void 0 === uU ? void 0 : uU.startMs) && void 0 !== UU ? UU : 0
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L234-L236` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L386-L388) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L234-L236)

```diff
-       removeNodeFromMap(UU) {
-         const oU = this.getId(UU);
-         this.idNodeMap.delete(oU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
+       get endMs() {
+         var UU, uU;
+         return null !== (UU = null === (uU = this.Ie.at(-1)) || void 0 === uU ? void 0 : uU.endMs) && void 0 !== UU ? UU : 0
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L238-L239` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L390-L395) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L238-L239)

```diff
-       has(UU) {
-         return this.idNodeMap.has(UU)
+       toPosition(UU) {
+         for (let uU = 0; uU < this.Ie.length; uU++) {
+           const FU = this.Ie[uU];
+           if (UU < FU.endMs) return this.positionStarts[uU] + Math.max(0, UU - FU.startMs)
+         }
+         return this.durationMs
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L241-L242` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L397-L401) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L241-L242)

```diff
-       hasNode(UU) {
-         return this.nodeMetaMap.has(UU)
+       toTime(UU) {
+         const uU = Math.max(0, Math.min(this.durationMs, UU));
+         for (let FU = this.Ie.length - 1; FU >= 0; FU--)
+           if (uU >= this.positionStarts[FU]) return this.Ie[FU].startMs + (uU - this.positionStarts[FU]);
+         return this.startMs
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L244-L246` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L403-L404) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L244-L246)

```diff
-       add(UU, oU) {
-         const yU = oU.id;
-         this.idNodeMap.set(yU, UU), this.nodeMetaMap.set(UU, oU)
+       contains(UU) {
+         return this.Ie.some((uU => UU >= uU.startMs && UU < uU.endMs))
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L248-L252` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L406-L409) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L248-L252)

```diff
-       replace(UU, oU) {
-         const yU = this.PVU(UU);
-         if (yU) {
-           const UU = this.nodeMetaMap.get(yU);
-           UU && this.nodeMetaMap.set(oU, UU)
+       nextPlayableTime(UU) {
+         for (const uU of this.Ie) {
+           if (UU < uU.startMs) return uU.startMs;
+           if (UU < uU.endMs) return UU
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L254-L257` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L411) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L254-L257)

```diff
-         this.idNodeMap.set(UU, oU)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+         return null
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L284-L285` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L416) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L284-L285)

```diff
-       const oU = UU.type;
-       return UU.hasAttribute("data-rr-is-password") ? "password" : oU ? YU(oU) : null
+       return [...UU].sort(((UU, uU) => UU.startMs - uU.startMs))
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L289-L293` → after: `L420-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L420-L432) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L289-L293)

```diff
-       let yU;
-       try {
-         yU = new URL(UU, oU ?? window.location.href)
-       } catch (RU) {
-         return null
+       let FU = 1 / 0,
+         tU = -1 / 0;
+       const aU = UU => {
+         FU = Math.min(FU, UU), tU = Math.max(tU, UU)
+       };
+       for (const gU of [...UU.videoSegments, ...UU.telemetryChunks]) aU(gU.startMs), aU(gU.endMs);
+       for (const gU of UU.domEvents) aU(uU.toEpoch(gU.timestamp));
+       return FU < tU ? {
+         startMs: FU,
+         endMs: tU
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L298-L318` → after: `L435-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L435-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L435-L466) · [Before (L298-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L298-L318)

```diff
-     const bU = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       xU = /^(?:[a-z+]+:)?\/\//i,
-       NU = /^www\..*/i,
-       zU = /^(data:)([^,]*),(.*)/i;
- 
-     function vU(UU, oU) {
-       return (UU || "").replace(bU, ((UU, yU, qU, RU, DU, VU) => {
-         const kU = qU || DU || VU,
-           MU = yU || RU || "";
-         if (!kU) return UU;
-         if (xU.test(kU) || NU.test(kU)) return `url(${MU}${kU}${MU})`;
-         if (zU.test(kU)) return `url(${MU}${kU}${MU})`;
-         if ("/" === kU[0]) return `url(${MU}${function(UU){let oU="";return oU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],oU=oU.split("?")[0],oU}(oU)+kU}${MU})`;
-         const ZU = kU.split("#")[0],
-           nU = kU.substring(ZU.length),
-           TU = oU.split("#")[0].split("/"),
- ... (5 more removed lines; see GitHub link above)
+     class BU {
+       constructor(UU, uU) {
+         this.wallNowMs = uU, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = UU, this.anchorWallMs = uU()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(UU) {
+         return this.playingState ? this.anchorTimeMs + (UU - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L320-L325` → after: `L468-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L468-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L468-L497) · [Before (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L320-L325)

```diff
-     const tU = "(?:/\\*[^*]*\\*/)|[\\s;]",
-       gU = new RegExp(`${tU}|\\b(0)px?`, "g"),
-       LU = new RegExp(tU, "g");
- 
-     function IU(UU) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.replace(LU, "") : UU.replace(gU, "$1")
+     const MU = "bloxd-clock";
+     class XU {
+       constructor(UU) {
+         this.samples = void 0, this.samples = [];
+         for (const FU of UU) {
+           var uU;
+           const UU = FU.data;
+           FU.type === jU.e.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === MU && "number" === typeof(null === (uU = UU.payload) || void 0 === uU ? void 0 : uU.epochMs) && this.samples.push({
+             domMs: FU.timestamp,
+             offsetMs: UU.payload.epochMs - FU.timestamp
+           })
+         }
+         this.samples.sort(((UU, uU) => UU.domMs - uU.domMs))
+       }
+       toEpoch(UU) {
+         return UU + this.offsetAtDom(UU)
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L328` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L510) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L328)

```diff
-     function BU(UU, oU) {
+     function HU(UU, uU, FU) {
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L330-L374` → after: `L512-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L512-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L512-L532) · [Before (L330-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L330-L374)

```diff
-         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const qU = Array.from(oU.childNodes),
-           RU = [];
-         let DU = 0;
-         if (qU.length > 1 && UU && "string" === typeof UU) {
-           let oU = IU(UU, yU);
-           const VU = oU.length / UU.length;
-           for (let kU = 1; kU < qU.length; kU++)
-             if (qU[kU].textContent && "string" === typeof qU[kU].textContent) {
-               const MU = IU(qU[kU].textContent, yU),
-                 ZU = 100;
-               let nU = 3;
-               for (; nU < MU.length && (MU[nU].match(/[a-zA-Z0-9]/) || -1 !== MU.indexOf(MU.substring(0, nU), 1)); nU++);
-               for (; nU < MU.length; nU++) {
-                 let TU = MU.substring(0, nU),
-                   hU = oU.split(TU),
- ... (29 more removed lines; see GitHub link above)
+         const FU = [];
+         for (const tU of UU) {
+           let UU = tU.startMs;
+           for (const aU of uU) aU.endMs <= UU || aU.startMs >= tU.endMs || (aU.startMs > UU && FU.push({
+             startMs: UU,
+             endMs: aU.startMs
+           }), UU = Math.max(UU, aU.endMs));
+           UU < tU.endMs && FU.push({
+             startMs: UU,
+             endMs: tU.endMs
+           })
+         }
+         return FU
+       }(function(UU) {
+         const uU = [];
+         for (const FU of UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L376-L377` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L534-L535) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L376-L377)

```diff
-         return RU.push(UU), RU
-       }(UU, oU).join("/* rr_split */")
+         return uU
+       }(UU), QU([...uU, ...FU])).filter((UU => UU.endMs - UU.startMs >= 1e3))
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L382-L383` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L538-L540) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L382-L383)

```diff
-     function dU() {
-       return jU++
+     function mU(UU) {
+       var uU, FU, tU;
+       return UU.type === jU.e.IncrementalSnapshot ? RU.has(null !== (FU = null === (tU = UU.data) || void 0 === tU ? void 0 : tU.source) && void 0 !== FU ? FU : -1) : UU.type === jU.e.Custom && (null === (uU = UU.data) || void 0 === uU ? void 0 : uU.tag) === fU
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L391` → after: `L544-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L544-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L544-L562) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L391)

```diff
-       return oU && "" !== oU.trim() ? Uo(UU, oU) : oU
+       const FU = [];
+       for (const pU of UU)
+         if (pU.type === jU.e.Custom) {
+           var tU;
+           const UU = null === (tU = pU.data) || void 0 === tU ? void 0 : tU.tag,
+             aU = void 0 === UU ? void 0 : TU[UU];
+           void 0 !== aU && FU.push({
+             kind: aU,
+             atMs: uU.toEpoch(pU.timestamp)
+           })
+         } else if (pU.type === jU.e.Plugin) {
+         var aU, gU;
+         const UU = pU.data;
+         "rrweb/console@1" !== (null === UU || void 0 === UU ? void 0 : UU.plugin) || "error" !== (null === (aU = UU.payload) || void 0 === aU ? void 0 : aU.level) && "assert" !== (null === (gU = UU.payload) || void 0 === gU ? void 0 : gU.level) || FU.push({
+           kind: "error",
+           atMs: uU.toEpoch(pU.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L393-L395` → after: `L564-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L564-L597) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L393-L395)

```diff
- 
-     function fU(UU) {
-       return Boolean("svg" === UU.tagName || UU.ownerSVGElement)
+     const YU = 3e6;
+     class VU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YU;
+         this.fetchUrls = UU, this.onUrls = uU, this.wallNowMs = FU, this.refreshableAfterMs = tU, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FU()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const UU = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         UU > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L397-L403` → after: `L599-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L599-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L599-L649) · [Before (L397-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L397-L403)

```diff
- 
-     function Uo(UU, oU) {
-       let yU = cU.get(UU);
-       if (yU || (yU = UU.createElement("a"), cU.set(UU, yU)), oU) {
-         if (oU.startsWith("blob:") || oU.startsWith("data:")) return oU
-       } else oU = "";
-       return yU.setAttribute("href", oU), yU.href
+     class DU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YU;
+         this.source = UU, this.description = uU, this.wallNowMs = FU, this.refreshableAfterMs = tU, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(UU) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const uU = this.wallNowMs();
+         for (const FU of UU) this.entries.set(FU.sequence, {
+           urls: FU,
+           fetchedAtWallMs: uU
+         })
+       }
+       get(UU) {
+         const uU = this.getFresh(UU);
+ ... (35 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L405-L414` → after: `L651-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L651-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L651-L696) · [Before (L405-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L405-L414)

```diff
- 
-     function oo(UU, oU, yU, qU) {
-       return qU ? "src" === yU || "href" === yU && ("use" !== oU || "#" !== qU[0]) || "xlink:href" === yU && "#" !== qU[0] || "background" === yU && ["table", "td", "th"].includes(oU) ? iU(UU, qU) : "srcset" === yU ? function(UU, oU) {
-         if ("" === oU.trim()) return oU;
-         let yU = 0;
- 
-         function qU(UU) {
-           let qU;
-           const RU = UU.exec(oU.substring(yU));
-           return RU ? (qU = RU[0], yU += qU.length, qU) : ""
+     class Uu {
+       constructor(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : YU;
+         this.load = uU, this.onLoaded = FU, this.onFailed = tU, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = uu([]), this.hidden = [], this.destroyed = !1, this.chunks = [...UU].sort(((UU, uU) => UU.startMs - uU.startMs)).map((UU => ({
+           chunk: UU,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new DU(aU, "telemetry URLs", gU, pU), this.urls.reset(tu(UU))
+       }
+       get telemetry() {
+         return this.merged
+       }
+       get hiddenRanges() {
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L417-L439` → after: `L719-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L719-L724) · [Before (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L417-L439)

```diff
-         for (; qU(WU), !(yU >= oU.length);) {
-           let DU = qU(EU);
-           if ("," === DU.slice(-1)) DU = iU(UU, DU.substring(0, DU.length - 1)), RU.push(DU);
-           else {
-             let qU = "";
-             DU = iU(UU, DU);
-             let VU = !1;
-             for (;;) {
-               const UU = oU.charAt(yU);
-               if ("" === UU) {
-                 RU.push((DU + qU).trim());
-                 break
-               }
-               if (VU) ")" === UU && (VU = !1);
-               else {
-                 if ("," === UU) {
- ... (7 more removed lines; see GitHub link above)
+         let uU = !1;
+         for (const tU of this.chunks) {
+           const FU = UU.at(-1);
+           if (null === tU.telemetry) {
+             uU = !1;
+             continue
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L442-L443` → after: `L732-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L732-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L732-L759) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L442-L443)

```diff
-         return RU.join(", ")
-       }(UU, qU) : "style" === yU ? vU(qU, Uo(UU)) : "object" === oU && "data" === yU ? iU(UU, qU) : qU : qU
+         const FU = UU.map((UU => function(UU, uU) {
+           const FU = UU.actions.at(-1);
+           if (void 0 === FU || 0 === FU.bits) return UU;
+           return {
+             ...UU,
+             actions: [...UU.actions, {
+               atMs: uU,
+               bits: 0
+             }]
+           }
+         }(uu(UU.telemetry), UU.endMs)));
+         this.merged = uu(FU), this.hidden = FU.flatMap(((uU, FU) => function(UU, uU) {
+           const FU = [];
+           let tU = null;
+           for (const {
+               atMs: aU,
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L446-L447` → after: `L762-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L762-L770) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L446-L447)

```diff
-     function yo(UU, oU, yU) {
-       return ["video", "audio"].includes(UU) && "autoplay" === YU(oU)
+     function uu(UU) {
+       return {
+         inputRecorded: UU.some((UU => UU.keys.length > 0)),
+         frames: UU.flatMap((UU => UU.frames)),
+         states: UU.flatMap((UU => UU.states)),
+         events: UU.flatMap((UU => UU.events)),
+         actions: UU.flatMap((UU => UU.actions)),
+         keys: UU.flatMap((UU => UU.keys))
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L450-L455` → after: `L773-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L773-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L773-L782) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L450-L455)

```diff
-     function qo(UU, oU, yU) {
-       if (!UU) return !1;
-       if (UU.nodeType !== UU.ELEMENT_NODE) return !!yU && qo(FU.parentNode(UU), oU, yU);
-       for (let qU = UU.classList.length; qU--;) {
-         const yU = UU.classList[qU];
-         if (oU.test(yU)) return !0
+     function Fu(UU, uU) {
+       const {
+         actions: FU
+       } = UU;
+       return !UU.inputRecorded || FU.length > 0 && FU[0].atMs <= uU.startMs + 1 ? UU : {
+         ...UU,
+         actions: [{
+           atMs: uU.startMs,
+           bits: 0
+         }, ...FU]
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L460-L479` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L786-L796) · [Before (L460-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L460-L479)

```diff
-     function Ro(UU, oU, yU, qU) {
-       let RU;
-       if (eU(UU)) {
-         if (RU = UU, !FU.childNodes(RU).length) return !1
-       } else {
-         if (null === FU.parentElement(UU)) return !1;
-         RU = FU.parentElement(UU)
-       }
-       try {
-         if ("string" === typeof oU) {
-           if (qU) {
-             if (RU.closest(`.${oU}`)) return !0
-           } else if (RU.classList.contains(oU)) return !0
-         } else if (qo(RU, oU, qU)) return !0;
-         if (yU)
-           if (qU) {
- ... (4 more removed lines; see GitHub link above)
+     function tu(UU) {
+       return UU.flatMap((UU => {
+         let {
+           sequence: uU,
+           url: FU
+         } = UU;
+         return void 0 === uU || void 0 === FU ? [] : [{
+           sequence: uU,
+           url: FU
+         }]
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L483-L643` → after: `L800-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L800-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L800-L856) · [Before (L483-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L483-L643)

```diff
-       const {
-         doc: yU,
-         mirror: qU,
-         blockClass: RU,
-         blockSelector: DU,
-         needsMask: VU,
-         inlineStylesheet: kU,
-         maskInputOptions: ZU = {},
-         maskTextFn: nU,
-         maskInputFn: TU,
-         dataURLOptions: hU = {},
-         inlineImages: PU,
-         recordCanvas: pU,
-         keepIframeSrcFn: mU,
-         newlyAddedElement: CU = !1,
-         cssCaptured: wU = !1
- ... (145 more removed lines; see GitHub link above)
+       return UU < uU.startMs ? uU.startMs - UU : UU > uU.endMs ? 2 * (UU - uU.endMs) : 0
+     }
+     class gu {
+       constructor(UU, uU, FU, tU) {
+         this.data = UU, this.domClock = uU, this.timeline = FU, this.options = tU, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(UU, uU) {
+           return UU.filter(mU).map((UU => uU.toEpoch(UU.timestamp)))
+         }(UU.domEvents, uU), this.telemetry = new Uu(UU.telemetryChunks, tU.loadTelemetryChunk, (() => {
+           this.rebuild()
+         }), tU.onTelemetryFailed, tU.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L645-L671` → after: `L858-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L858-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L858-L872) · [Before (L645-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L645-L671)

```diff
-           }(UU, {
-             doc: yU,
-             blockClass: RU,
-             blockSelector: DU,
-             inlineStylesheet: kU,
-             maskInputOptions: ZU,
-             maskInputFn: TU,
-             dataURLOptions: hU,
-             inlineImages: PU,
-             recordCanvas: pU,
-             keepIframeSrcFn: mU,
-             newlyAddedElement: CU,
-             rootId: KU
-           });
-         case UU.TEXT_NODE:
-           return function(UU, oU) {
- ... (11 more removed lines; see GitHub link above)
+           }
+           return QU(aU).filter((UU => UU.endMs - UU.startMs >= tU))
+         }(this.activityTimes, uU, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(UU) {
+           const {
+             timeline: uU
+           } = UU;
+           return [...wU(UU.domEvents, UU.domClock), ...UU.telemetry.events.filter((UU => {
+             let {
+               event: uU
+             } = UU;
+             return "contextLost" === uU
+           })).map((UU => {
+             let {
+               atMs: uU
+             } = UU;
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L673-L693` → after: `L874-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L874-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L874-L889) · [Before (L673-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L673-L693)

```diff
-               type: MU.Text,
-               textContent: ZU || "",
-               rootId: RU
-             }
-           }(UU, {
-             doc: yU,
-             needsMask: VU,
-             maskTextFn: nU,
-             rootId: KU,
-             cssCaptured: wU
-           });
-         case UU.CDATA_SECTION_NODE:
-           return {
-             type: MU.CDATA, textContent: "", rootId: KU
-           };
-         case UU.COMMENT_NODE:
- ... (5 more removed lines; see GitHub link above)
+               kind: "graphicsCrash",
+               atMs: uU
+             }
+           })), ...UU.hidden.map((UU => ({
+             kind: "hidden",
+             atMs: UU.startMs,
+             endMs: UU.endMs
+           }))), ...UU.extraMarkers].filter((UU => UU.atMs >= uU.startMs && UU.atMs <= uU.endMs && (uU.contains(UU.atMs) || uU.contains(UU.atMs - 1)))).sort(((UU, uU) => UU.atMs - uU.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: UU,
+           extraMarkers: this.data.markers,
+           hidden: uU,
+           timeline: this.timeline
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L698` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L894) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L698)

```diff
-       return void 0 === UU || null === UU ? "" : UU.toLowerCase()
+       return uU => UU >= uU.startMs && UU < uU.endMs
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L700-L714` → after: `L896-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L896-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L896-L935) · [Before (L700-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L700-L714)

```diff
- 
-     function ko(UU) {
-       return !0 === UU || "all" === UU ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === UU,
-         headMetaDescKeywords: "all" === UU,
-         headTitleMutations: "all" === UU
-       } : UU || {}
+     class nu {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (UU, uU, FU) => {
+             let {
+               replayer: tU
+             } = FU;
+             this.record(UU), uU && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(tU)
+             })))
+           }
+         }
+       }
+       settle(UU) {
+         const uU = UU.iframe.contentDocument;
+         if (null === uU || void 0 === uU || !uU.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L744-L768` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L951-L955) · [Before (L744-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L744-L768)

```diff
-         needsMask: AU
-       } = oU, {
-         preserveWhiteSpace: bU = !0
-       } = oU;
-       if (!AU) {
-         AU = Ro(UU, VU, kU, void 0 === AU)
-       }
-       const xU = Do(UU, {
-         doc: yU,
-         mirror: qU,
-         blockClass: RU,
-         blockSelector: DU,
-         needsMask: AU,
-         inlineStylesheet: nU,
-         maskInputOptions: TU,
-         maskTextFn: hU,
- ... (9 more removed lines; see GitHub link above)
+         hosts: FU
+       } = uU, tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const aU = UU.trim();
+       if (/[\\\u0000-\u001f]/.test(aU)) return !1;
+       if (!eu.test(aU)) return !0;
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L770-L783` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L957-L959) · [Before (L770-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L770-L783)

```diff
-       NU = qU.hasNode(UU) ? qU.getId(UU) : function(UU, oU) {
-         if (oU.comment && UU.type === MU.Comment) return !0;
-         if (UU.type === MU.Element) {
-           if (oU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" === typeof UU.attri … [truncated]
-           if (oU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (Vo(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Vo(UU.attributes.name) || "icon" === Vo(UU.attributes.rel) || " … [truncated]
-           if ("meta" === UU.tagName) {
-             if (oU.headMetaDescKeywords && Vo(UU.attributes.name).match(/^description|keywords$/)) return !0;
-             if (oU.headMetaSocial && (Vo(UU.attributes.property).match(/^(og|twitter|fb):/) || Vo(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === Vo(UU.attributes.name))) return !0;
-             if (oU.headMetaRobots && ("robots" === Vo(UU.attributes.name) || "googlebot" === Vo(UU.attributes.name) || "bingbot" === Vo(UU.attributes.name))) return !0;
-             if (oU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
-             if (oU.headMetaAuthorship && ("author" === Vo(UU.attributes.name) || "generator" === Vo(UU.attributes.name) || "framework" === Vo(UU.attributes.name) || "publisher" === Vo(UU.attributes.name) || "progid" === Vo(UU.attributes.name) || Vo(UU.attributes.property).match(/ … [truncated]
-             if (oU.headMetaVerification && ("google-site-verification" === Vo(UU.attributes.name) || "yandex-verification" === Vo(UU.attributes.name) || "csrf-token" === Vo(UU.attributes.name) || "p:domain_verify" === Vo(UU.attributes.name) || "verify-v1" === Vo(UU.attributes.nam … [truncated]
-           }
-         }
+       try {
+         gU = new URL(aU.startsWith("//") ? `https:${aU}` : aU)
+       } catch {
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L840-L934` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L962) · [Before (L840-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L840-L934)

```diff
-       const tU = FU.parentNode(UU);
-       return tU && lU(tU) && sU(tU) && (zU.isShadow = !0), zU.type === MU.Element && "iframe" === zU.tagName && function(UU, oU, yU) {
-         const qU = UU.contentWindow;
-         if (!qU) return;
-         let RU, DU = !1;
-         try {
-           RU = qU.document.readyState
-         } catch (kU) {
-           return
-         }
-         if ("complete" !== RU) {
-           const qU = setTimeout((() => {
-             DU || (oU(), DU = !0)
-           }), yU);
-           return void UU.addEventListener("load", (() => {
-             clearTimeout(qU), DU = !0, oU()
- ... (79 more removed lines; see GitHub link above)
+       return "data:" === gU.protocol ? tU ? "text/css" !== aU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : bu.test(aU) : "blob:" === gU.protocol || ("http:" === gU.protocol || "https:" === gU.protocol) && FU.some((UU => gU.hostname === UU || gU.hostname.endsWith(`.${UU}`)))
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L960-L961` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L965-L971) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L960-L961)

```diff
-     function ho(UU) {
-       return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
+     function vu(UU, uU) {
+       return UU.replace(Wu, (function(UU) {
+         for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
+         if (Cu(tU.slice(0, 7).find((UU => "string" === typeof UU)), uU, !0)) return UU;
+         const gU = UU.slice(0, 4).toLowerCase();
+         return "url(" === gU ? `url("${qu}")` : "@imp" === gU ? `@import "${qu}"` : `"${qu}"`
+       }))
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L965-L983` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L975) · [Before (L965-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L965-L983)

```diff
-       if (UU.__esModule) return UU;
-       var oU = UU.default;
-       if ("function" == typeof oU) {
-         var yU = function UU() {
-           return this instanceof UU ? Reflect.construct(oU, arguments, this.constructor) : oU.apply(this, arguments)
-         };
-         yU.prototype = oU.prototype
-       } else yU = {};
-       return Object.defineProperty(yU, "__esModule", {
-         value: !0
-       }), Object.keys(UU).forEach((function(oU) {
-         var qU = Object.getOwnPropertyDescriptor(UU, oU);
-         Object.defineProperty(yU, oU, qU.get ? qU : {
-           enumerable: !0,
-           get: function() {
-             return UU[oU]
- ... (3 more removed lines; see GitHub link above)
+       return Lu.test(UU.replace(Wu, '""'))
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L989-L1023` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L978-L991) · [Before (L989-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L989-L1023)

```diff
-     function Co() {
-       if (po) return mo.exports;
-       po = 1;
-       var UU = String,
-         oU = function() {
-           return {
-             isColorSupported: !1,
-             reset: UU,
-             bold: UU,
-             dim: UU,
-             italic: UU,
-             underline: UU,
-             inverse: UU,
-             hidden: UU,
-             strikethrough: UU,
-             black: UU,
- ... (19 more removed lines; see GitHub link above)
+     function su(UU) {
+       let uU = "between";
+       for (let FU = 0; FU < UU.length; FU++) {
+         const tU = UU[FU];
+         if ("/" === tU && "*" === UU[FU + 1]) {
+           if (FU = UU.indexOf("*/", FU + 2), -1 === FU) return "open";
+           FU++, uU = "between"
+         } else if ('"' === tU || "'" === tU) {
+           for (FU++; FU < UU.length && UU[FU] !== tU && !/[\n\r\f]/.test(UU[FU]); FU++) "\\" === UU[FU] && FU++;
+           if (FU >= UU.length) return "open";
+           uU = "token"
+         } else "\\" === tU ? (FU++, uU = "token") : ";" === tU || "{" === tU || "}" === tU ? uU = "between" : /\s/.test(tU) || (uU = "token")
+       }
+       return uU
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1033-L1076` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L994-L1001) · [Before (L1033-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1033-L1076)

```diff
-     function eo() {
-       if (Fo) return Ko;
-       Fo = 1;
-       let UU = Co(),
-         oU = wo;
-       class yU extends Error {
-         constructor(UU, oU, qU, RU, DU, VU) {
-           super(UU), this.name = "CssSyntaxError", this.reason = UU, DU && (this.file = DU), RU && (this.source = RU), VU && (this.plugin = VU), "undefined" !== typeof oU && "undefined" !== typeof qU && ("number" === typeof oU ? (this.line = oU, this.column = qU) : (this.line = o … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(yU) {
-           if (!this.source) return "";
-           let qU = this.source;
-           null == yU && (yU = UU.isColorSupported), oU && yU && (qU = oU(qU));
- ... (28 more removed lines; see GitHub link above)
+     function Gu(UU, uU) {
+       const FU = vu(UU, uU);
+       if (iu(FU) || "open" === su(FU)) return "";
+       if (!FU.includes("\\")) return FU;
+       const tU = function(UU) {
+         return UU.replace(xu, ((UU, uU, FU) => void 0 !== uU ? String.fromCodePoint(Math.min(parseInt(uU, 16), 1114111)) : null !== FU && void 0 !== FU ? FU : ""))
+       }(FU);
+       return vu(tU, uU) !== tU || iu(tU) ? "" : FU
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1080-L1081` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1004-L1006) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1080-L1081)

```diff
-     function Oy() {
-       return so || (so = 1, ay.isClean = Symbol("isClean"), ay.my = Symbol("my")), ay
+     function Pu(UU, uU) {
+       const FU = Ku.test(UU) ? Gu(UU, uU) : UU;
+       return FU.split("/* rr_split */").every((UU => "between" === su(UU))) ? FU : ""
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1084-L1152` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1009-L1020) · [Before (L1084-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1084-L1152)

```diff
-     function Jy() {
-       if (ao) return ro;
-       ao = 1;
-       const UU = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (53 more removed lines; see GitHub link above)
+     function hu(UU, uU, FU) {
+       if ("string" === typeof uU) {
+         const tU = UU.toLowerCase();
+         if (ou.has(tU)) return null;
+         if (du.has(tU)) return function(UU, uU) {
+           return UU.split(",").every((UU => {
+             const FU = UU.trim().split(/\s+/)[0];
+             return void 0 === FU || "" === FU || Cu(FU, uU)
+           }))
+         }(uU, FU) ? uU : null;
+         if (Au.has(tU)) {
+           return uU.split(";").every((UU => Cu(UU, FU))) ? hu("", uU, FU) : null
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1154-L1170` → after: `L1022-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1022-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1022-L1035) · [Before (L1154-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1154-L1170)

```diff
-         raw(oU, yU, qU) {
-           let RU;
-           if (qU || (qU = yU), yU && (RU = oU.raws[yU], "undefined" !== typeof RU)) return RU;
-           let DU = oU.parent;
-           if ("before" === qU) {
-             if (!DU || "root" === DU.type && DU.first === oU) return "";
-             if (DU && "document" === DU.type) return ""
-           }
-           if (!DU) return UU[qU];
-           let VU = oU.root();
-           if (VU.rawCache || (VU.rawCache = {}), "undefined" !== typeof VU.rawCache[qU]) return VU.rawCache[qU];
-           if ("before" === qU || "after" === qU) return this.beforeAfter(oU, qU);
-           {
-             let UU = "raw" + ((kU = qU)[0].toUpperCase() + kU.slice(1));
-             this[UU] ? RU = this[UU](VU, oU) : VU.walk((UU => {
-               if (RU = UU.raws[yU], "undefined" !== typeof RU) return !1
- ... (1 more removed lines; see GitHub link above)
+         return Nu.has(tU) ? Cu(uU, FU) ? uU : null : "_csstext" === tU ? Pu(uU, FU) : Ku.test(uU) ? Gu(uU, FU) : uU
+       }
+       if (Array.isArray(uU)) return uU.map((UU => hu("", UU, FU)));
+       if (null !== uU && "object" === typeof uU) {
+         const tU = "style" === UU.toLowerCase(),
+           aU = {};
+         for (const [UU, pU] of Object.entries(uU)) aU[UU] = hu(tU ? "" : UU, pU, FU);
+         const {
+           id: gU
+         } = aU;
+         if ("number" === typeof gU && FU.styleTextIds.has(gU))
+           for (const UU of ["textContent", "value"]) {
+             const uU = aU[UU];
+             "string" === typeof uU && (aU[UU] = Pu(uU, FU))
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1172-L1248` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1037) · [Before (L1172-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1172-L1248)

```diff
-           var kU;
-           return "undefined" === typeof RU && (RU = UU[qU]), VU.rawCache[qU] = RU, RU
-         }
-         rawBeforeClose(UU) {
-           let oU;
-           return UU.walk((UU => {
-             if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return oU = UU.raws.after, oU.includes("\n") && (oU = oU.replace(/[^\n]+$/, "")), !1
-           })), oU && (oU = oU.replace(/\S/g, "")), oU
-         }
-         rawBeforeComment(UU, oU) {
-           let yU;
-           return UU.walkComments((UU => {
-             if ("undefined" !== typeof UU.raws.before) return yU = UU.raws.before, yU.includes("\n") && (yU = yU.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof yU ? yU = this.raw(oU, null, "beforeDecl") : yU && (yU = yU.replace(/\S/g, "")), yU
-         }
-         rawBeforeDecl(UU, oU) {
- ... (61 more removed lines; see GitHub link above)
+         return aU
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1250` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1039) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1250)

```diff
-       return ro = oU, oU.default = oU, ro
+       return uU
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1253-L1259` → after: `L1042-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1042-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1042-L1053) · [Before (L1253-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1253-L1259)

```diff
-     function Gy() {
-       if (Jo) return Oo;
-       Jo = 1;
-       let UU = Jy();
- 
-       function oU(oU, yU) {
-         new UU(yU).stringify(oU)
+     function Eu(UU, uU) {
+       const FU = (UU, tU) => {
+         if (null === UU || "object" !== typeof UU) return;
+         const aU = UU;
+         if (uU(aU, tU), Array.isArray(aU.childNodes))
+           for (const uU of aU.childNodes) FU(uU, aU.id)
+       };
+       for (const tU of UU) {
+         const UU = tU.data;
+         if (tU.type === jU.e.FullSnapshot) FU(null === UU || void 0 === UU ? void 0 : UU.node, null);
+         else if (tU.type === jU.e.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
+           for (const uU of UU.adds) FU(null === uU || void 0 === uU ? void 0 : uU.node, null === uU || void 0 === uU ? void 0 : uU.parentId)
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1264-L1480` → after: `L1057-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1057-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1057-L1073) · [Before (L1264-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1264-L1480)

```diff
-     function Yy() {
-       if (Yo) return Go;
-       Yo = 1;
-       let {
-         isClean: UU,
-         my: oU
-       } = Oy(), yU = eo(), qU = Jy(), RU = Gy();
- 
-       function DU(UU, oU) {
-         let yU = new UU.constructor;
-         for (let qU in UU) {
-           if (!Object.prototype.hasOwnProperty.call(UU, qU)) continue;
-           if ("proxyCache" === qU) continue;
-           let RU = UU[qU],
-             VU = typeof RU;
-           "parent" === qU && "object" === VU ? oU && (yU[qU] = oU) : "source" === qU ? yU[qU] = RU : Array.isArray(RU) ? yU[qU] = RU.map((UU => DU(UU, yU))) : ("object" === VU && null !== RU && (RU = DU(RU)), yU[qU] = RU)
- ... (201 more removed lines; see GitHub link above)
+     function yu(UU) {
+       const uU = new Set,
+         FU = [];
+       Eu(UU, ((UU, tU) => {
+         let {
+           id: aU,
+           tagName: gU
+         } = UU;
+         "number" === typeof aU && ("string" === typeof gU && "style" === gU.toLowerCase() && uU.add(aU), FU.push({
+           id: aU,
+           parentId: tU
+         }))
+       }));
+       const tU = new Set;
+       for (const {
+           id: aU,
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1482-L1483` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1075-L1076) · [Before (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1482-L1483)

```diff
-       }
-       return Go = VU, VU.default = VU, Go
+         of FU) "number" === typeof gU && uU.has(gU) && tU.add(aU);
+       return tU
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1485-L1498` → after: `L1078-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1078-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1078-L1089) · [Before (L1485-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1485-L1498)

```diff
- 
-     function Qy() {
-       if (Ao) return Qo;
-       Ao = 1;
-       let UU = Yy();
-       class oU extends UU {
-         constructor(UU) {
-           UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
-             ...UU,
-             value: String(UU.value)
-           }), super(UU), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+     const cu = {
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1500-L1501` → after: `L1091-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1091-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1091-L1109) · [Before (L1500-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1500-L1501)

```diff
-       }
-       return Qo = oU, oU.default = oU, Qo
+       },
+       zu = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       Ju = "(min-width: 0px)",
+       Su = "(not (min-width: 0px))",
+       Zu = /@media\b[^{;]*/gi,
+       ju = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       Qu = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       ru = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function Iu(UU) {
+       const uU = UU.attributes,
+ ... (3 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1504-L1520` → after: `L1112-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1112-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1112-L1126) · [Before (L1504-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1504-L1520)

```diff
-     function Ay() {
-       if (bo) return Ho;
-       bo = 1;
-       return Ho = {
-         nanoid: function() {
-           let UU = "",
-             oU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; oU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return UU
-         },
-         customAlphabet: function(UU) {
-           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let yU = "",
-               qU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oU;
-             for (; qU--;) yU += UU[Math.random() * UU.length | 0];
- ... (1 more removed lines; see GitHub link above)
+     function ku(UU) {
+       const uU = new Map;
+       Eu(UU, (UU => {
+         const FU = Iu(UU);
+         null !== FU && uU.set(UU.id, FU)
+       }));
+       const FU = new Map;
+       for (const aU of UU) {
+         const UU = aU.data;
+         if (aU.type === jU.e.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === jU.i.Mutation)
+           for (const aU of null !== (tU = UU.attributes) && void 0 !== tU ? tU : []) {
+             var tU;
+             const UU = aU.attributes._cssText,
+               gU = uU.get(aU.id);
+             "string" !== typeof UU || void 0 === gU || FU.has(gU) || FU.set(gU, UU)
```

#### 60. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1522-L1523` → after: `L1128-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1128-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1128-L1129) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1522-L1523)

```diff
-         }
-       }, Ho
+       }
+       return FU
```

#### 61. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1526-L1603` → after: `L1132-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1132-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1132-L1155) · [Before (L1526-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1526-L1603)

```diff
-     function Hy() {
-       if (No) return xo;
-       No = 1;
-       let {
-         SourceMapConsumer: UU,
-         SourceMapGenerator: oU
-       } = wo, {
-         existsSync: yU,
-         readFileSync: qU
-       } = wo, {
-         dirname: RU,
-         join: DU
-       } = wo;
-       class VU {
-         constructor(UU, oU) {
-           if (!1 === oU.map) return;
- ... (62 more removed lines; see GitHub link above)
+     function Bu(UU, uU, FU) {
+       var tU;
+       if ("string" === typeof UU) {
+         if (!uU) return UU;
+         const tU = function(UU) {
+           return UU.replace(Qu, "$1-webkit-mask-clip: $3; $2")
+         }(UU);
+         return null === FU.pointer ? tU : function(UU, uU) {
+           return UU.replace(Zu, (UU => UU.replace(ju, ((UU, FU, tU) => {
+             const aU = FU.toLowerCase(),
+               gU = cu[uU][aU];
+             if (void 0 === tU) return "none" === gU ? Su : Ju;
+             const pU = tU.toLowerCase();
+             return zu[aU].includes(pU) ? pU === gU ? Ju : Su : UU
+           }))))
+         }(tU, FU.pointer)
+ ... (8 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1605-L1632` → after: `L1157-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1157-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1157-L1166) · [Before (L1605-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1605-L1632)

```diff
-       return xo = VU, VU.default = VU, xo
-     }
- 
-     function by() {
-       if (vo) return zo;
-       vo = 1;
-       let {
-         SourceMapConsumer: UU,
-         SourceMapGenerator: oU
-       } = wo, {
-         fileURLToPath: yU,
-         pathToFileURL: qU
-       } = wo, {
-         isAbsolute: RU,
-         resolve: DU
-       } = wo, {
- ... (12 more removed lines; see GitHub link above)
+       if (null === UU || "object" !== typeof UU) return UU;
+       const aU = function(UU, uU) {
+           const FU = UU.attributes,
+             tU = Iu(UU),
+             aU = null !== tU && void 0 === (null === FU || void 0 === FU ? void 0 : FU._cssText) ? uU.sheets.get(tU) : void 0;
+           return void 0 === aU ? UU : {
+             ...UU,
+             attributes: {
+               ...FU,
+               _cssText: aU
```

#### 63. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1635-L1743` → after: `L1169-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1169-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1169-L1179) · [Before (L1635-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1635-L1743)

```diff
-           this.file || (this.id = "<input css " + VU(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(UU, oU, yU) {
-           let RU, DU, VU, kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (oU && "object" === typeof oU) {
-             let UU = oU,
-               qU = yU;
-             if ("number" === typeof UU.offset) {
-               let qU = this.fromOffset(UU.offset);
-               oU = qU.line, yU = qU.col
-             } else oU = UU.line, yU = UU.column;
-             if ("number" === typeof qU.offset) {
-               let UU = this.fromOffset(qU.offset);
-               DU = UU.line, VU = UU.col
-             } else DU = qU.line, VU = qU.column
-           } else if (!yU) {
- ... (93 more removed lines; see GitHub link above)
+         }(UU, FU),
+         {
+           id: gU
+         } = aU,
+         pU = "number" === typeof gU && FU.styleTextIds.has(gU);
+       let nU = null;
+       for (const [NU, dU] of Object.entries(aU)) {
+         const UU = Bu(dU, ru.has(NU) || pU && ("textContent" === NU || "value" === NU), FU);
+         UU !== dU && (nU ??= {
+           ...aU
+         }, nU[NU] = UU)
```

#### 64. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1745` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1181) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1745)

```diff
-       return zo = PU, PU.default = PU, kU && kU.registerInput && kU.registerInput(PU), zo
+       return null !== (tU = nU) && void 0 !== tU ? tU : aU
```

#### 65. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1747-L1842` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1183-L1200) · [Before (L1747-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1747-L1842)

```diff
- 
-     function xy() {
-       if (go) return to;
-       go = 1;
-       let {
-         SourceMapConsumer: UU,
-         SourceMapGenerator: oU
-       } = wo, {
-         dirname: yU,
-         relative: qU,
-         resolve: RU,
-         sep: DU
-       } = wo, {
-         pathToFileURL: VU
-       } = wo, kU = by(), MU = Boolean(UU && oU), ZU = Boolean(yU && RU && qU && DU);
-       return to = class {
- ... (80 more removed lines; see GitHub link above)
+     const Mu = "brv-styles",
+       Xu = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       Ru = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class fu {
+       static create(UU, uU, FU, tU, aU, gU, pU, nU) {
+         if (!uU.some((UU => UU.type === jU.e.FullSnapshot))) return null;
+         const NU = function(UU, uU) {
+           const FU = {
+             sheets: ku(UU),
+             styleTextIds: yu(UU),
+             pointer: uU
+           };
+           return UU.map((UU => {
+             if (UU.type !== jU.e.FullSnapshot && UU.type !== jU.e.IncrementalSnapshot) return UU;
+             const uU = Bu(UU.data, !1, FU);
+             return uU === UU.data ? UU : {
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1845-L1896` → after: `L1203-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1203-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1203-L1270) · [Before (L1845-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1845-L1896)

```diff
-         }
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((UU => UU.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let UU = this.mapOpts.annotation;
-           return ("undefined" === typeof UU || !0 === UU) && (!this.previous().length || this.previous().some((UU => UU.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((UU => UU.withContent()))
-         }
-         outputFile() {
- ... (36 more removed lines; see GitHub link above)
+         }(function(UU, uU) {
+           const FU = {
+             hosts: uU,
+             styleTextIds: yu(UU)
+           };
+           return UU.map((UU => UU.type === jU.e.Meta ? UU : {
+             ...UU,
+             data: hu("data", UU.data, FU)
+           }))
+         }(uU, gU), FU);
+         return new fu(UU, NU, tU, aU, pU, nU)
+       }
+       constructor(UU, uU, FU, tU, aU, gU) {
+         var pU, nU, NU, dU;
+         this.domClock = FU, this.canvasSelectors = tU, this.videoLayer = aU, this.replayer = void 0, this.pausedAnimations = new nu, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pU = n … [truncated]
+           root: UU,
+ ... (52 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1898-L1925` → after: `L1272-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1272-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1272-L1275) · [Before (L1898-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1898-L1925)

```diff
-           }));
-           else if (this.css) {
-             let UU = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(UU, this.css)
-           }
-         }
-         sourcePath(UU) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(UU.source.input.from) : this.toUrl(this.path(UU.source.input.from))
-         }
-         toBase64(UU) {
-           return Buffer ? Buffer.from(UU).toString("base64") : window.btoa(unescape(encodeURIComponent(UU)))
-         }
-         toFileUrl(UU) {
-           let oU = this.memoizedFileURLs.get(UU);
-           if (oU) return oU;
-           if (VU) {
- ... (12 more removed lines; see GitHub link above)
+             return null
+           }(UU, this.canvasSelectors),
+           FU = this.videoLayer.element;
+         null !== uU ? (FU.previousSibling !== uU && uU.after(FU), FU.style.display = "", FU.style.left = `${uU.offsetLeft}px`, FU.style.top = `${uU.offsetTop}px`, FU.style.width = `${uU.offsetWidth}px`, FU.style.height = `${uU.offsetHeight}px`) : FU.style.display = "none"
```

#### 68. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1928-L1936` → after: `L1278-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1278-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1278-L1302) · [Before (L1928-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1928-L1936)

```diff
- 
-     function Ny() {
-       if (Io) return Lo;
-       Io = 1;
-       let UU = Yy();
-       class oU extends UU {
-         constructor(UU) {
-           super(UU), this.type = "comment"
-         }
+     const lu = {
+       width: 1280,
+       height: 720
+     };
+     class Ou {
+       constructor(UU, uU) {
+         this.root = UU, this.onViewportChanged = uU, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", UU.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(UU)
+       }
+       setViewport(UU) {
+         var uU;
+         null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (uU = this.viewport) || void 0 === uU ? void 0 : uU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1940-L1953` → after: `L1305-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1305-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1305-L1309) · [Before (L1940-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1940-L1953)

```diff
- 
-     function zy() {
-       if (jo) return Bo;
-       jo = 1;
-       let UU, oU, yU, qU, {
-           isClean: RU,
-           my: DU
-         } = Oy(),
-         VU = Qy(),
-         kU = Ny(),
-         MU = Yy();
- 
-       function ZU(UU) {
-         return UU.map((UU => (UU.nodes && (UU.nodes = ZU(UU.nodes)), delete UU.source, UU)))
+     class Tu {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YU;
+         this.urls = void 0, this.urls = new DU(UU, "video URLs", uU, FU)
```

#### 70. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1955-L2119` → after: `L1311-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1311-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1311-L1334) · [Before (L1955-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L1955-L2119)

```diff
- 
-       function nU(UU) {
-         if (UU[RU] = !1, UU.proxyOf.nodes)
-           for (let oU of UU.proxyOf.nodes) nU(oU)
-       }
-       class TU extends MU {
-         append() {
-           for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-           for (let qU of oU) {
-             let UU = this.normalize(qU, this.last);
-             for (let oU of UU) this.proxyOf.nodes.push(oU)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(UU) {
-           if (super.cleanRaws(UU), this.nodes)
- ... (149 more removed lines; see GitHub link above)
+       reset(UU) {
+         this.urls.reset(UU.flatMap((UU => {
+           var uU;
+           return null !== (uU = function(UU) {
+             return "url" in UU ? null === UU.url ? null : {
+               sequence: UU.sequence,
+               url: UU.url
+             } : void 0 === UU.partUrls ? null : {
+               sequence: UU.sequence,
+               partUrls: UU.partUrls
+             }
+           }(UU)) && void 0 !== uU ? uU : []
+         })))
+       }
+       get(UU) {
+         return this.urls.get(UU)
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2135-L2149` → after: `L1337-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1337-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1337-L1351) · [Before (L2135-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2135-L2149)

```diff
- 
-     function vy() {
-       if (uo) return So;
-       uo = 1;
-       let UU, oU, yU = zy();
-       class qU extends yU {
-         constructor(UU) {
-           super({
-             type: "document",
-             ...UU
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let yU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new UU(new oU, this, yU).stringify()
+     async function Hu(UU, uU, FU) {
+       const tU = [];
+       let aU = UU.length,
+         gU = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, UU.length)
+       }, (() => (async () => {
+         for (; gU < aU;) {
+           const nU = gU++;
+           try {
+             tU[nU] = await uU(UU[nU], FU)
+           } catch (pU) {
+             if (FU.aborted) throw pU;
+             console.warn(`Replay video part ${nU} failed to load; playing the parts before it.`, pU), aU = Math.min(aU, nU)
+           }
```

#### 72. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2151-L2156` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1353) · [Before (L2151-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2151-L2156)

```diff
-       }
-       return qU.registerLazyResult = oU => {
-         UU = oU
-       }, qU.registerProcessor = UU => {
-         oU = UU
-       }, So = qU, qU.default = qU, So
+       })()))), tU.slice(0, aU)
```

#### 73. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2159-L2164` → after: `L1356-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1356-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1356-L1421) · [Before (L2159-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2159-L2164)

```diff
-     function ty() {
-       if (Eo) return Xo;
-       Eo = 1;
-       let UU = {};
-       return Xo = function(oU) {
-         UU[oU] || (UU[oU] = !0, "undefined" !== typeof console && console.warn && console.warn(oU))
+     function mu(UU) {
+       const uU = [];
+       let FU = 0;
+       for (const AU of UU) uU.push(FU), FU += AU.byteLength;
+       let tU = 0;
+       const aU = FU => {
+           for (; uU[tU] > FU;) tU--;
+           for (; tU + 1 < uU.length && uU[tU + 1] <= FU;) tU++;
+           return UU[tU][FU - uU[tU]]
+         },
+         gU = UU => aU(UU) * 2 ** 24 + 65536 * aU(UU + 1) + 256 * aU(UU + 2) + aU(UU + 3);
+       let pU = 0,
+         nU = !1,
+         NU = !1,
+         dU = 0;
+       for (; pU + 8 <= FU;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2168-L2188` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1425-L1426) · [Before (L2168-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2168-L2188)

```diff
-     function gy() {
-       if (co) return Wo;
-       co = 1;
-       class UU {
-         constructor(UU) {
-           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = UU, oU.node && oU.node.source) {
-             let UU = oU.node.rangeBy(oU);
-             this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
-           }
-           for (let yU in oU) this[yU] = oU[yU]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (5 more removed lines; see GitHub link above)
+     function Vu(UU, uU) {
+       return `${UU}/${uU}`
```

#### 75. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2191-L2215` → after: `L1429-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1429-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1429-L1439) · [Before (L2191-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2191-L2215)

```diff
-     function Ly() {
-       if (fo) return io;
-       fo = 1;
-       let UU = gy();
-       class oU {
-         constructor(UU, oU, yU) {
-           this.processor = UU, this.messages = [], this.root = oU, this.opts = yU, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(oU) {
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           yU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (yU.plugin = this.lastPlugin.postcssPlugin);
-           let qU = new UU(oU, yU);
-           return this.messages.push(qU), qU
- ... (9 more removed lines; see GitHub link above)
+     function Du(UU) {
+       const uU = function(UU) {
+         return UU.map(((uU, FU) => {
+           const tU = UU[FU + 1];
+           return void 0 === tU ? uU.endMs : Math.min(uU.endMs, tU.startMs)
+         }))
+       }(UU);
+       return UU.map(((UU, FU) => ({
+         ...UU,
+         endMs: uU[FU]
+       }))).filter((UU => UU.endMs > UU.startMs))
```

#### 76. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2218-L2230` → after: `L1442-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1442-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1442-L1451) · [Before (L2218-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2218-L2230)

```diff
-     function Iy() {
-       if (qy) return yy;
-       qy = 1;
-       let UU = zy();
-       class oU extends UU {
-         constructor(UU) {
-           super(UU), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+     function UF(UU, uU) {
+       let FU = 0,
+         tU = UU.length - 1;
+       for (; FU <= tU;) {
+         const aU = FU + tU >> 1,
+           gU = UU[aU];
+         if (uU < gU.startMs) tU = aU - 1;
+         else {
+           if (!(uU >= gU.endMs)) return gU;
+           FU = aU + 1
```

#### 77. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2233` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1454) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2233)

```diff
-       return yy = oU, oU.default = oU, UU.registerAtRule(oU), yy
+       return null
```

#### 78. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2236-L2265` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1457-L1458) · [Before (L2236-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2236-L2265)

```diff
-     function By() {
-       if (Dy) return Ry;
-       Dy = 1;
-       let UU, oU, yU = zy();
-       class qU extends yU {
-         constructor(UU) {
-           super(UU), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(UU, oU, yU) {
-           let qU = super.normalize(UU);
-           if (oU)
-             if ("prepend" === yU) this.nodes.length > 1 ? oU.raws.before = this.nodes[1].raws.before : delete oU.raws.before;
-             else if (this.first !== oU)
-             for (let RU of qU) RU.raws.before = oU.raws.before;
-           return qU
-         }
- ... (14 more removed lines; see GitHub link above)
+     function uF(UU, uU) {
+       return (uU - UU.startMs) / 1e3
```

#### 79. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2268-L2286` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1461-L1462) · [Before (L2268-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2268-L2286)

```diff
-     function jy() {
-       if (ky) return Vy;
-       ky = 1;
-       let UU = {
-         comma: oU => UU.split(oU, [","], !0),
-         space: oU => UU.split(oU, [" ", "\n", "\t"]),
-         split(UU, oU, yU) {
-           let qU = [],
-             RU = "",
-             DU = !1,
-             VU = 0,
-             kU = !1,
-             MU = "",
-             ZU = !1;
-           for (let nU of UU) ZU ? ZU = !1 : "\\" === nU ? ZU = !0 : kU ? nU === MU && (kU = !1) : '"' === nU || "'" === nU ? (kU = !0, MU = nU) : "(" === nU ? VU += 1 : ")" === nU ? VU > 0 && (VU -= 1) : 0 === VU && oU.includes(nU) && (DU = !0), DU ? ("" !== RU && qU.push(RU.trim … [truncated]
-           return (yU || "" !== RU) && qU.push(RU.trim()), qU
- ... (3 more removed lines; see GitHub link above)
+     function FF(UU) {
+       return Math.max(.4, .1 * UU)
```

#### 80. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2289-L2296` → after: `L1465-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1465-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1465-L1488) · [Before (L2289-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2289-L2296)

```diff
-     function Sy() {
-       if (Zy) return My;
-       Zy = 1;
-       let UU = zy(),
-         oU = jy();
-       class yU extends UU {
-         constructor(UU) {
-           super(UU), this.type = "rule", this.nodes || (this.nodes = [])
+     function tF(UU) {
+       return Math.max(.0625, Math.min(16, UU))
+     }
+     class aF {
+       constructor(UU, uU, FU, tU, aU, gU, pU) {
+         this.still = uU, this.clock = FU, this.frameDurationS = tU, this.wallNowMs = aU, this.onLoadFailed = pU, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Yu, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Du(UU), this.segmentUrls = new Tu(gU), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+ ... (8 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2298-L2299` → after: `L1490-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1490-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1490-L1518) · [Before (L2298-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2298-L2299)

```diff
-         get selectors() {
-           return oU.comma(this.selector)
+       }
+       failedAt(UU) {
+         const uU = UF(this.segments, UU);
+         return null !== uU && this.failed.has(uU.sequence)
+       }
+       replaceSegments(UU, uU) {
+         for (const FU of this.slots.values()) this.release(FU);
+         this.slots.clear(), this.failed.clear(), this.segments = Du(UU), this.segmentUrls.reset(this.segments), this.still = uU
+       }
+       update(UU) {
+         var uU, FU;
+         this.segmentUrls.update(this.segments, UU, this.clock.speed);
+         const tU = UF(this.segments, UU),
+           aU = function(UU, uU) {
+             const FU = UU.find((UU => UU.startMs > uU));
+             return void 0 === FU ? null : FU.startMs - uU <= ("parts" in FU ? 15e3 : 8e3) ? FU : null
+ ... (13 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2301-L2304` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1520-L1534) · [Before (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2301-L2304)

```diff
-         set selectors(UU) {
-           let oU = this.selector ? this.selector.match(/,\s*/) : null,
-             yU = oU ? oU[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = UU.join(yU)
+       }
+       getSyncStats() {
+         const {
+           frames: UU,
+           sumAbsDriftMs: uU,
+           maxAbsDriftMs: FU,
+           withinOneFrame: tU,
+           seeks: aU
+         } = this.stats;
+         return {
+           frames: UU,
+           meanAbsDriftMs: 0 === UU ? 0 : uU / UU,
+           maxAbsDriftMs: FU,
+           withinOneFrame: 0 === UU ? 1 : tU / UU,
+           seeks: aU
```

#### 83. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2307-L2456` → after: `L1537-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1537-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1537-L1543) · [Before (L2307-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2307-L2456)

```diff
-       return My = yU, yU.default = yU, UU.registerRule(yU), My
-     }
- 
-     function dy() {
-       if (Ty) return ny;
-       Ty = 1;
-       let UU = Qy(),
-         oU = function() {
-           if (oy) return Uy;
-           oy = 1;
-           const UU = "'".charCodeAt(0),
-             oU = '"'.charCodeAt(0),
-             yU = "\\".charCodeAt(0),
-             qU = "/".charCodeAt(0),
-             RU = "\n".charCodeAt(0),
-             DU = " ".charCodeAt(0),
- ... (134 more removed lines; see GitHub link above)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 84. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2458-L2599` → after: `L1545-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1545-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1545-L1584) · [Before (L2458-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2458-L2599)

```diff
-         atrule(UU) {
-           let oU, yU, RU, DU = new qU;
-           DU.name = UU[1].slice(1), "" === DU.name && this.unnamedAtrule(DU, UU), this.init(DU, UU[2]);
-           let VU = !1,
-             kU = !1,
-             MU = [],
-             ZU = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (oU = (UU = this.tokenizer.nextToken())[0], "(" === oU || "[" === oU ? ZU.push("(" === oU ? ")" : "]") : "{" === oU && ZU.length > 0 ? ZU.push("}") : oU === ZU[ZU.length - 1] && ZU.pop(), 0 === ZU.length) {
-               if (";" === oU) {
-                 DU.source.end = this.SF(UU[2]), DU.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === oU) {
-                 kU = !0;
-                 break
- ... (126 more removed lines; see GitHub link above)
+       }
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const UU of this.slots.values()) this.release(UU);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(UU, uU) {
+         const {
+           video: FU
+         } = UU;
+         if (FU.seeking) return;
+         const {
+           playing: tU,
+           speed: aU
+ ... (24 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2601-L2681` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1586-L1587) · [Before (L2601-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2601-L2681)

```diff
-             column: oU.col,
-             line: oU.line,
-             offset: UU
-           }
-         }
-         init(UU, oU) {
-           this.current.push(UU), UU.source = {
-             input: this.input,
-             start: this.SF(oU)
-           }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
-         }
-         other(UU) {
-           let oU = !1,
-             yU = null,
-             qU = !1,
-             RU = null,
- ... (65 more removed lines; see GitHub link above)
+             kind: "rate",
+             playbackRate: tF(Math.max(.5 * aU, Math.min(1.5 * aU, nU)))
```

#### 86. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2683-L2741` → after: `L1589-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1589-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1589-L1637) · [Before (L2683-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2683-L2741)

```diff
-           UU[oU] = nU
-         }
-         rule(UU) {
-           UU.pop();
-           let oU = new DU;
-           this.init(oU, UU[0][2]), oU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(oU, "selector", UU), this.current = oU
-         }
-         spacesAndCommentsFromEnd(UU) {
-           let oU, yU = "";
-           for (; UU.length && (oU = UU[UU.length - 1][0], "space" === oU || "comment" === oU);) yU = UU.pop()[1] + yU;
-           return yU
-         }
-         spacesAndCommentsFromStart(UU) {
-           let oU, yU = "";
-           for (; UU.length && (oU = UU[0][0], "space" === oU || "comment" === oU);) yU += UU.shift()[1];
-           return yU
- ... (43 more removed lines; see GitHub link above)
+         }({
+           targetS: uU,
+           currentS: FU.currentTime,
+           playing: gU,
+           speed: aU,
+           frameDurationS: this.frameDurationS
+         });
+         if ("seek" === pU.kind) {
+           const uU = this.seekLatencyS * aU,
+             nU = tU ? gU ? Math.min(uU, FF(aU) / 2) : uU : 0;
+           UU.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, gU && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), FU.currentTime = Math.max(0, pU.mediaTimeS + nU)
+         } else "rate" === pU.kind && Math.abs(FU.playbackRate - pU.playbackRate) > .001 && (FU.playbackRate = pU.playbackRate);
+         gU && FU.paused && FU.currentTime < FU.duration ? (FU.playbackRate = tF(aU), FU.play().catch((UU => {
+           console.warn("Replay video refused to play.", UU)
+         }))) : gU || FU.paused || FU.pause()
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2743-L2760` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1639-L1640) · [Before (L2743-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2743-L2760)

```diff
-     }
- 
-     function uy() {
-       if (Py) return hy;
-       Py = 1;
-       let UU = zy(),
-         oU = dy(),
-         yU = by();
- 
-       function qU(UU, qU) {
-         let RU = new yU(UU, qU),
-           DU = new oU(RU);
-         try {
-           DU.parse()
-         } catch (VU) {
-           throw VU
- ... (2 more removed lines; see GitHub link above)
+       playBlob(UU, uU) {
+         UU.objectUrl = URL.createObjectURL(uU), UU.video.src = UU.objectUrl
```

#### 88. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2762-L2805` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1642-L1643) · [Before (L2762-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2762-L2805)

```diff
-       return hy = qU, qU.default = qU, UU.registerParse(qU), hy
-     }
- 
-     function Xy() {
-       if (my) return py;
-       my = 1;
-       let {
-         isClean: UU,
-         my: oU
-       } = Oy(), yU = xy(), qU = Gy(), RU = zy(), DU = vy(), VU = (ty(), Ly()), kU = uy(), MU = By();
-       const ZU = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       markFailed(UU) {
+         this.failed.add(UU.sequence), this.onLoadFailed()
```

#### 89. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2807-L2811` → after: `L1645-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1645-L1649) · [Before (L2807-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2807-L2811)

```diff
- 
-       function PU(UU) {
-         let oU = !1,
-           yU = ZU[UU.type];
-         return "decl" === UU.type ? oU = UU.prop.toLowerCase() : "atrule" === UU.type && (oU = UU.name.toLowerCase()), oU && UU.append ? [yU, yU + "-" + oU, 0, yU + "Exit", yU + "Exit-" + oU] : oU ? [yU, yU + "-" + oU, yU + "Exit", yU + "Exit-" + oU] : UU.append ? [yU, 0, yU + "E … [truncated]
+       showStill(UU) {
+         const uU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
+         null !== uU && this.stillImage.getAttribute("src") !== uU.url && (this.stillImage.src = uU.url);
+         const FU = null !== uU && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         FU !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FU), this.stillShown = FU)
```

#### 90. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2813-L2823` → after: `L1651-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1651-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1651-L1653) · [Before (L2813-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2813-L2823)

```diff
- 
-       function pU(UU) {
-         let oU;
-         return oU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : PU(UU), {
-           eventIndex: 0,
-           events: oU,
-           iterator: 0,
-           node: UU,
-           visitorIndex: 0,
-           visitors: []
-         }
+       show(UU) {
+         var uU;
+         this.shown !== UU && (null === (uU = this.shown) || void 0 === uU || uU.video.classList.remove("brv-video-shown"), null === UU || void 0 === UU || UU.video.classList.add("brv-video-shown"), this.shown = UU)
```

#### 91. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2825-L3060` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1655-L1656) · [Before (L2825-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L2825-L3060)

```diff
- 
-       function mU(oU) {
-         return oU[UU] = !1, oU.nodes && oU.nodes.forEach((UU => mU(UU))), oU
-       }
-       let CU = {};
-       class wU {
-         constructor(UU, yU, qU) {
-           let DU;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof yU || null === yU || "root" !== yU.type && "document" !== yU.type)
-             if (yU instanceof wU || yU instanceof VU) DU = mU(yU.root), yU.map && ("undefined" === typeof qU.map && (qU.map = {}), qU.map.inline || (qU.map.inline = !1), qU.map.prev = yU.map);
-             else {
-               let UU = kU;
-               qU.syntax && (UU = qU.syntax.parse), qU.parser && (UU = qU.parser), UU.parse && (UU = UU.parse);
-               try {
-                 DU = UU(yU, qU)
-               } catch (MU) {
- ... (220 more removed lines; see GitHub link above)
+       evictExcept(UU) {
+         for (const [uU, FU] of this.slots) UU.includes(FU.segment) || (this.release(FU), this.slots.delete(uU))
```

#### 92. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3062-L3173` → after: `L1658-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1658-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1658-L1685) · [Before (L3062-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3062-L3173)

```diff
-       return wU.registerPostcss = UU => {
-         CU = UU
-       }, py = wU, wU.default = wU, MU.registerLazyResult(wU), DU.registerLazyResult(wU), py
-     }
- 
-     function Ey() {
-       if (Fy) return Ky;
-       Fy = 1;
-       let UU = function() {
-           if (wy) return Cy;
-           wy = 1;
-           let UU = xy(),
-             oU = Gy(),
-             yU = (ty(), uy());
-           const qU = Ly();
-           class RU {
- ... (96 more removed lines; see GitHub link above)
+       release(UU) {
+         this.shown === UU && (this.shown = null), UU.abort.abort(), UU.video.pause(), UU.video.removeAttribute("src"), UU.video.load(), UU.video.remove(), null !== UU.objectUrl && URL.revokeObjectURL(UU.objectUrl)
+       }
+       watchFrames(UU) {
+         const {
+           video: uU
+         } = UU;
+         if ("function" !== typeof uU.requestVideoFrameCallback) return;
+         const FU = (tU, aU) => {
+           if (!this.slots.has(UU.segment.sequence)) return;
+           const gU = uU.ownerDocument.defaultView,
+             pU = null === gU ? 0 : gU.performance.timeOrigin - performance.timeOrigin,
+             nU = uF(UU.segment, this.clock.timeAtWall(aU.expectedDisplayTime + pU)),
+             NU = this.lastPresented,
+             dU = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== NU && NU.slot === UU && dU && this.clock.playing && aU.mediaTime > NU.mediaTimeS) {
+ ... (12 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3177-L3246` → after: `L1688-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1688-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1688-L1724) · [Before (L3177-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3177-L3246)

```diff
-     const Wy = ho(function() {
-       if (ry) return sy;
-       ry = 1;
-       let UU = eo(),
-         oU = Qy(),
-         yU = Xy(),
-         qU = zy(),
-         RU = Ey(),
-         DU = Gy(),
-         VU = function() {
-           if (ly) return ey;
-           ly = 1;
-           let UU = Qy(),
-             oU = Hy(),
-             yU = Ny(),
-             qU = Iy(),
- ... (54 more removed lines; see GitHub link above)
+     const gF = 1 / 30,
+       pF = ["#noa-canvas", "#noa-container"];
+     class nF {
+       constructor(UU, uU) {
+         var FU, tU, aU, gU, pU, nU, NU, dU;
+         let AU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.Bo);
+           const UU = performance.now();
+           this.applySkips();
+           const uU = this.clock.timeMs();
+           this.annotations.update(uU, this.clock.speed), this.videoLayer.update(uU), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(uU)) : this.domLayer.update(uU, this.clock.playing, UU);
+           const FU = this.getState();
+           (null === this.lastState || function(UU, uU) {
+             return Object.keys(UU).some((FU => "positionMs" === FU ? Math.floor(UU.positionMs / 1e3) !== Math.floor(uU.positionMs / 1e3) : UU[FU] !== uU[FU]))
+           }(FU, this.lastState)) && this.emitState(FU)
+ ... (21 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3248-L3327` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1726-L1727) · [Before (L3248-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3248-L3327)

```diff
-       return KU.plugin = function(UU, oU) {
-         let yU, qU = !1;
- 
-         function DU() {
-           console && console.warn && !qU && (qU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (64 more removed lines; see GitHub link above)
+       get markers() {
+         return this.annotations.markers
```

#### 95. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3329-L3334` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1729-L1730) · [Before (L3329-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3329-L3334)

```diff
-       return null == oU || oU.stylesWithHoverClass.set(UU, qU), qU
-     }
- 
-     function fy() {
-       return {
-         stylesWithHoverClass: new Map
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 96. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3336-L3384` → after: `L1732-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1732-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1732-L1743) · [Before (L3336-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3336-L3384)

```diff
-     }
-     const Uq = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       oq = new WeakSet;
- 
-     function yq(UU) {
-       if (UU.UNSAFE_allowUnprotectedRebuild) return;
-       const oU = UU.doc.defaultView;
-       if (oU && (!oq.has(UU.doc) || ! function(UU) {
-           if (!UU || "IFRAME" !== UU.tagName) return !1;
-           if (!("sandbox" in UU)) return !1;
-           const oU = Array.from(UU.sandbox);
-           return 1 === oU.length && "allow-same-origin" === oU[0]
-         }(oU.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function qq(UU, oU, yU, qU) {
- ... (33 more removed lines; see GitHub link above)
+       get videoGaps() {
+         return this.annotations.videoGaps
+       }
+       get frames() {
+         return this.annotations.frames
+       }
+       get input() {
+         return this.annotations.input
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), UU(this.getState()), () => {
+           this.listeners.delete(UU)
```

#### 97. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3386-L3468` → after: `L1745-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1745-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1745-L1756) · [Before (L3386-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3386-L3468)

```diff
-       }(UU, yU, DU, VU) : (DU && (yU = iy(yU, VU)), oU.appendChild(RU.createTextNode(yU)))
-     }
- 
-     function Rq(UU, oU) {
-       var yU;
-       const {
-         doc: qU,
-         hackCss: RU,
-         cache: DU
-       } = oU;
-       switch (UU.type) {
-         case MU.Document:
-           return qU.implementation.createDocument(null, "", null);
-         case MU.DocumentType:
-           return qU.implementation.createDocumentType(UU.name || "html", UU.publicId, UU.systemId);
-         case MU.Element: {
- ... (67 more removed lines; see GitHub link above)
+       }
+       getState() {
+         const UU = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(UU),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(UU),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
```

#### 98. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3479-L3493` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1759-L1760) · [Before (L3479-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3479-L3493)

```diff
-     }
- 
-     function Dq(UU, oU) {
-       const {
-         doc: yU,
-         mirror: qU,
-         skipChild: RU = !1,
-         hackCss: DU = !0,
-         afterAppend: VU,
-         cache: kU
-       } = oU;
-       if (qU.has(UU.id)) {
-         const oU = qU.PVU(UU.id),
-           yU = qU.getMeta(oU);
-         if (nU = UU, (ZU = yU) && nU && ZU.type === nU.type && (ZU.type === MU.Document ? ZU.compatMode === nU.compatMode : ZU.type === MU.DocumentType ? ZU.name === nU.name && ZU.publicId === nU.publicId && ZU.systemId === nU.systemId : ZU.type === MU.Comment || ZU.type === MU.T … [truncated]
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 99. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3495-L3578` → after: `L1762-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1762-L1763) · [Before (L3495-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3495-L3578)

```diff
-       var ZU, nU;
-       let TU = Rq(UU, {
-         doc: yU,
-         hackCss: DU,
-         cache: kU
-       });
-       if (!TU) return null;
-       if (UU.rootId && qU.PVU(UU.rootId) !== yU && qU.replace(UU.rootId, yU), UU.type === MU.Document && (yU.close(), yU.open(), "BackCompat" === UU.compatMode && UU.childNodes && UU.childNodes[0].type !== MU.DocumentType && (UU.childNodes[0].type === MU.Element && "xmlns" in UU. … [truncated]
-         for (const hU of UU.childNodes) {
-           const oU = Dq(hU, {
-             doc: yU,
-             mirror: qU,
-             skipChild: !1,
-             hackCss: DU,
-             afterAppend: VU,
-             cache: kU
- ... (68 more removed lines; see GitHub link above)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 100. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3580-L3583` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1765-L1766) · [Before (L3580-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3580-L3583)

```diff
-       getId(UU) {
-         var oU;
-         if (!UU) return -1;
-         return (null == (oU = this.getMeta(UU)) ? void 0 : oU.id) ?? -1
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 101. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3585-L3586` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1768-L1769) · [Before (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3585-L3586)

```diff
-       PVU(UU) {
-         return this.idNodeMap.get(UU) || null
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 102. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3588-L3589` → after: `L1771-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1771-L1772) · [Before (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3588-L3589)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 103. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3591-L3592` → after: `L1774-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1774-L1775) · [Before (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3591-L3592)

```diff
-       getMeta(UU) {
-         return this.nodeMetaMap.get(UU) || null
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 104. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3594-L3596` → after: `L1777-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1777-L1778) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3594-L3596)

```diff
-       removeNodeFromMap(UU) {
-         const oU = this.getId(UU);
-         this.idNodeMap.delete(oU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
+       seekToPosition(UU) {
+         this.seekToTime(this.timeline.toTime(UU))
```

#### 105. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3598-L3599` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1780-L1781) · [Before (L3598-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3598-L3599)

```diff
-       has(UU) {
-         return this.idNodeMap.has(UU)
+       seekBy(UU) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + UU)
```

#### 106. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3601-L3602` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1783-L1784) · [Before (L3601-L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3601-L3602)

```diff
-       hasNode(UU) {
-         return this.nodeMetaMap.has(UU)
+       stepFrame(UU) {
+         this.clock.pause(), this.seekBy(UU * gF * 1e3)
```

#### 107. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3604-L3606` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1786-L1788) · [Before (L3604-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3604-L3606)

```diff
-       add(UU, oU) {
-         const yU = oU.id;
-         this.idNodeMap.set(yU, UU), this.nodeMetaMap.set(UU, oU)
+       setSpeed(UU) {
+         var uU;
+         this.clock.setSpeed(UU), null === (uU = this.domLayer) || void 0 === uU || uU.setSpeed(UU), this.emit()
```

#### 108. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3608-L3614` → after: `L1790-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1790-L1791) · [Before (L3608-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3608-L3614)

```diff
-       replace(UU, oU) {
-         const yU = this.PVU(UU);
-         if (yU) {
-           const UU = this.nodeMetaMap.get(yU);
-           UU && this.nodeMetaMap.set(oU, UU)
-         }
-         this.idNodeMap.set(UU, oU)
+       setSkipInactive(UU) {
+         this.skipInactive = UU, this.emit()
```

#### 109. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3616-L3617` → after: `L1793-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1793-L1796) · [Before (L3616-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3616-L3617)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       goToChapter(UU) {
+         const uU = this.clock.timeMs(),
+           FU = 1 === UU ? this.chapters.find((UU => UU.startMs > uU + 500)) : this.chapters.findLast((UU => UU.startMs < uU - 2e3));
+         void 0 !== FU && this.seekToTime(FU.startMs)
```

#### 110. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3619-L3620` → after: `L1798-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1798-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1798-L1832) · [Before (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3619-L3620)

```diff
-     };
- 
+       destroy() {
+         var UU;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (UU = this.domLayer) || void 0 === UU || UU.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       }
+       getNotice(UU) {
+         return this.annotations.isHiddenAt(UU) ? "tabHidden" : this.videoLayer.failedAt(UU) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(UU) ? "videoGap" : null : "nothingToShow"
+       }
+       applySkips() {
+         var UU;
+         if (!this.clock.playing) return;
+         const uU = this.clock.timeMs(),
+           FU = this.timeline.nextPlayableTime(uU);
+         if (null === FU) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const tU = this.skipInactive ? this.annotations.inactiveRanges.find((UU => FU >= UU.startMs && FU < UU.endMs - 500)) : void 0,
+           aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.endMs) && void 0 !== UU ? UU : FU;
+         aU !== uU && this.seekToTime(aU)
+ ... (19 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3622` → after: `L1834-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1834-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1834-L1842) · [Before (L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3622)

```diff
-       return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
+       let {
+         label: uU,
+         ld: FU,
+         wide: tU = !1
+       } = UU;
+       return (0, eU.jsx)("span", {
+         className: `brv-key${FU?" brv-key-held":""}${tU?" brv-key-wide":""}`,
+         children: uU
+       })
```

#### 112. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3626-L3630` → after: `L1856-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1856-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1856-L1902) · [Before (L3626-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3626-L3630)

```diff
-       if (UU.__esModule) return UU;
-       var oU = UU.default;
-       if ("function" == typeof oU) {
-         var yU = function UU() {
-           return this instanceof UU ? Reflect.construct(oU, arguments, this.constructor) : oU.apply(this, arguments)
+       const [uU, FU] = (0, tU.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, tU.useEffect)((() => {
+         let uU = 0,
+           tU = "";
+         const aU = () => {
+           uU = requestAnimationFrame(aU);
+           const gU = UU.timeline.toTime(UU.getPositionMs()),
+             {
+               actions: pU,
+               keys: nU
+             } = UU.input,
+             WU = function(UU, uU) {
+               const FU = dU(UU, uU);
+ ... (31 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3632-L3644` → after: `L1904-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1904-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1904-L1982) · [Before (L3632-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3632-L3644)

```diff
-         yU.prototype = oU.prototype
-       } else yU = {};
-       return Object.defineProperty(yU, "__esModule", {
-         value: !0
-       }), Object.keys(UU).forEach((function(oU) {
-         var qU = Object.getOwnPropertyDescriptor(UU, oU);
-         Object.defineProperty(yU, oU, qU.get ? qU : {
-           enumerable: !0,
-           get: function() {
-             return UU[oU]
-           }
-         })
-       })), yU
+         return aU(), () => {
+           cancelAnimationFrame(uU)
+         }
+       }), [UU]), uU
+     }
+ 
+     function KF(UU) {
+       let {
+         controller: uU,
+         labels: FU
+       } = UU;
+       const {
+         bits: tU,
+         presses: aU
+       } = WF(uU), gU = UU => function(UU, uU) {
+         return 0 !== (UU & 1 << pU.indexOf(uU))
+ ... (63 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3646-L3647` → after: `L1984-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1984-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L1984-L2000) · [Before (L3646-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3646-L3647)

```diff
-     var pq, mq = {
-       exports: {}
+     const xF = {
+       play: "Play (space)",
+       pause: "Pause (space)",
+       speed: "Playback speed",
+       skipInactive: "Skip idle",
+       fullscreen: "Fullscreen (F)",
+       tabHidden: "They switched to another tab.",
+       videoFailed: "The video couldn't load.",
+       nothingToShow: "Nothing was recorded here.",
+       videoGap: "The game's video wasn't recorded here.",
+       error: "Error",
+       graphicsCrash: "The game's graphics crashed",
+       death: "Died",
+       fps: UU => `${UU} FPS`,
+       keys: "Keys",
+       unboundKey: UU => `${UU} does nothing here`,
+ ... (1 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3650-L3684` → after: `L2003-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2003-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2003-L2013) · [Before (L3650-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3650-L3684)

```diff
-     function Cq() {
-       if (pq) return mq.exports;
-       pq = 1;
-       var UU = String,
-         oU = function() {
-           return {
-             isColorSupported: !1,
-             reset: UU,
-             bold: UU,
-             dim: UU,
-             italic: UU,
-             underline: UU,
-             inverse: UU,
-             hidden: UU,
-             strikethrough: UU,
-             black: UU,
- ... (19 more removed lines; see GitHub link above)
+     function LF(UU) {
+       let {
+         path: uU
+       } = UU;
+       return (0, eU.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, eU.jsx)("path", {
+           d: uU
+         })
+       })
```

#### 116. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3686-L3692` → after: `L2015-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2015-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2015-L2019) · [Before (L3686-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3686-L3692)

```diff
-     const wq = Pq(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Kq, Fq;
+     const eF = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
```

#### 117. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3694-L3737` → after: `L2021-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2021-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2021-L2034) · [Before (L3694-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3694-L3737)

```diff
-     function eq() {
-       if (Fq) return Kq;
-       Fq = 1;
-       let UU = Cq(),
-         oU = wq;
-       class yU extends Error {
-         constructor(UU, oU, qU, RU, DU, VU) {
-           super(UU), this.name = "CssSyntaxError", this.reason = UU, DU && (this.file = DU), RU && (this.source = RU), VU && (this.plugin = VU), "undefined" !== typeof oU && "undefined" !== typeof qU && ("number" === typeof oU ? (this.line = oU, this.column = qU) : (this.line = o … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(yU) {
-           if (!this.source) return "";
-           let qU = this.source;
-           null == yU && (yU = UU.isColorSupported), oU && yU && (qU = oU(qU));
- ... (28 more removed lines; see GitHub link above)
+     function bF(UU) {
+       let {
+         label: uU,
+         onClick: FU,
+         children: tU
+       } = UU;
+       return (0, eU.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: uU,
+         "aria-label": uU,
+         onClick: FU,
+         children: tU
+       })
```

#### 118. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3741-L3742` → after: `L2037-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2037-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2037-L2041) · [Before (L3741-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3741-L3742)

```diff
-     function rR() {
-       return lq || (lq = 1, sR.isClean = Symbol("isClean"), sR.my = Symbol("my")), sR
+     function qF(UU) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
+         console.warn("Couldn't toggle fullscreen.", UU)
+       }))
```

#### 119. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3745-L3760` → after: `L2044-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2044-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2044-L2062) · [Before (L3745-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3745-L3760)

```diff
-     function aR() {
-       if (rq) return sq;
-       rq = 1;
-       const UU = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
+     function CF(UU) {
+       let {
+         data: uU,
+         className: FU,
+         autoPlay: aU = !1,
+         options: gU,
+         labels: pU = xF,
+         onController: nU
+       } = UU;
+       const NU = (0, tU.useRef)(null),
+         dU = (0, tU.useRef)(null),
+         AU = (0, tU.useRef)(gU);
+       AU.current = gU;
+       const oU = (0, tU.useRef)(aU);
+       oU.current = aU;
+       const WU = (0, tU.useRef)(nU);
+ ... (3 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3762-L3832` → after: `L2064-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2064-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2064-L2075) · [Before (L3762-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3762-L3832)

```diff
-       class oU {
-         constructor(UU) {
-           this.builder = UU
-         }
-         atrule(UU, oU) {
-           let yU = "@" + UU.name,
-             qU = UU.params ? this.rawValue(UU, "params") : "";
-           if ("undefined" !== typeof UU.raws.afterName ? yU += UU.raws.afterName : qU && (yU += " "), UU.nodes) this.block(UU, yU + qU);
-           else {
-             let RU = (UU.raws.between || "") + (oU ? ";" : "");
-             this.builder(yU + qU + RU, UU)
-           }
-         }
-         beforeAfter(UU, oU) {
-           let yU;
-           yU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === oU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
- ... (55 more removed lines; see GitHub link above)
+       (0, tU.useEffect)((() => {
+         var UU;
+         ! function(UU) {
+           if (null !== UU.getElementById(Mu)) return;
+           const uU = UU.createElement("style");
+           uU.id = Mu, uU.textContent = Ru, UU.head.appendChild(uU)
+         }(document);
+         const FU = new nF(NU.current, uU, AU.current),
+           tU = FU.subscribe(bU);
+         return xU(FU), null === (UU = WU.current) || void 0 === UU || UU.call(WU, FU), oU.current && FU.play(), dU.current.focus({
+           preventScroll: !0
+         }), () => {
```

#### 121. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3834-L3885` → after: `L2077-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2077-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2077-L2150) · [Before (L3834-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3834-L3885)

```diff
-           return "undefined" === typeof RU && (RU = UU[qU]), VU.rawCache[qU] = RU, RU
-         }
-         rawBeforeClose(UU) {
-           let oU;
-           return UU.walk((UU => {
-             if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return oU = UU.raws.after, oU.includes("\n") && (oU = oU.replace(/[^\n]+$/, "")), !1
-           })), oU && (oU = oU.replace(/\S/g, "")), oU
-         }
-         rawBeforeComment(UU, oU) {
-           let yU;
-           return UU.walkComments((UU => {
-             if ("undefined" !== typeof UU.raws.before) return yU = UU.raws.before, yU.includes("\n") && (yU = yU.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof yU ? yU = this.raw(oU, null, "beforeDecl") : yU && (yU = yU.replace(/\S/g, "")), yU
-         }
-         rawBeforeDecl(UU, oU) {
-           let yU;
- ... (36 more removed lines; see GitHub link above)
+           tU(), FU.destroy(), null === (UU = WU.current) || void 0 === UU || UU.call(WU, null)
+         }
+       }), [uU]);
+       const GU = null !== KU && KU.input.inputRecorded,
+         PU = null === KU || null === LU ? void 0 : KU.chapters.findLast((UU => KU.timeline.toPosition(UU.startMs) <= LU.positionMs));
+       return (0, eU.jsxs)("div", {
+         ref: dU,
+         className: void 0 === FU ? "brv-player" : `brv-player ${FU}`,
+         tabIndex: 0,
+         onKeyDown: UU => {
+           if (UU.target instanceof HTMLSelectElement) return;
+           if (" " === UU.key && UU.target !== UU.currentTarget && UU.target instanceof HTMLButtonElement) return;
+           const uU = function(UU) {
+             let {
+               key: uU,
+               shiftKey: FU,
+ ... (58 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3887-L3922` → after: `L2152-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2152-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2152-L2276) · [Before (L3887-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3887-L3922)

```diff
-           })), oU
-         }
-         rawSemicolon(UU) {
-           let oU;
-           return UU.walk((UU => {
-             if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (oU = UU.raws.semicolon, "undefined" !== typeof oU)) return !1
-           })), oU
-         }
-         rawValue(UU, oU) {
-           let yU = UU[oU],
-             qU = UU.raws[oU];
-           return qU && qU.value === yU ? qU.raw : yU
-         }
-         root(UU) {
-           this.body(UU), UU.raws.after && this.builder(UU.raws.after)
-         }
- ... (20 more removed lines; see GitHub link above)
+           }(UU);
+           null !== uU && null !== KU && null !== LU && (UU.preventDefault(), function(UU, uU, FU, tU) {
+             switch (uU.type) {
+               case "togglePlay":
+                 UU.togglePlay();
+                 break;
+               case "seekBy":
+                 UU.seekBy(uU.deltaMs);
+                 break;
+               case "stepFrame":
+                 UU.stepFrame(uU.direction);
+                 break;
+               case "setSpeed":
+                 UU.setSpeed(uU.speed);
+                 break;
+               case "chapter":
+ ... (109 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3925-L3927` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2281) · [Before (L3925-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3925-L3927)

```diff
-     function JR() {
-       if (Gq) return Jq;
-       Gq = 1;
+     function sF(UU) {
```

#### 124. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3929-L4093` → after: `L2283-L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2283-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2283-L2315) · [Before (L3929-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L3929-L4093)

```diff
-         isClean: UU,
-         my: oU
-       } = rR(), yU = eq(), qU = aR(), RU = OR();
- 
-       function DU(UU, oU) {
-         let yU = new UU.constructor;
-         for (let qU in UU) {
-           if (!Object.prototype.hasOwnProperty.call(UU, qU)) continue;
-           if ("proxyCache" === qU) continue;
-           let RU = UU[qU],
-             VU = typeof RU;
-           "parent" === qU && "object" === VU ? oU && (yU[qU] = oU) : "source" === qU ? yU[qU] = RU : Array.isArray(RU) ? yU[qU] = RU.map((UU => DU(UU, yU))) : ("object" === VU && null !== RU && (RU = DU(RU)), yU[qU] = RU)
-         }
-         return yU
-       }
-       class VU {
- ... (149 more removed lines; see GitHub link above)
+         gameAnalyticsId: uU,
+         recordingId: FU,
+         userContext: aU,
+         autoPlay: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, PU.C)(), [nU, NU] = (0, tU.useState)({
+         status: "loading"
+       }), [dU, AU] = (0, tU.useState)(0), oU = (0, tU.useMemo)((() => function(UU) {
+         return {
+           play: UU("studio:replayPlay"),
+           pause: UU("studio:replayPause"),
+           speed: UU("studio:replaySpeed"),
+           skipInactive: UU("studio:replaySkipIdle"),
+           fullscreen: UU("studio:replayFullscreen"),
+ ... (17 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4095-L4098` → after: `L2317-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2317-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2317-L2327) · [Before (L4095-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4095-L4098)

```diff
-         root() {
-           let UU = this;
-           for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
-           return UU
+       }(pU)), [pU]), WU = (0, tU.useMemo)((() => ({
+         resourceHosts: iF,
+         loadTelemetryChunk: zU.w,
+         refreshUrls: async () => (0, zU.q)(await vF.c.getReplay(aU, uU, FU)),
+         segmentUrls: {
+           load: async UU => (await vF.c.getReplaySegmentUrls(aU, uU, FU, UU, [])).videoSegments,
+           maxSequences: SU.d
+         },
+         telemetryUrls: {
+           load: async UU => (await vF.c.getReplaySegmentUrls(aU, uU, FU, [], UU)).telemetrySegments,
+           maxSequences: SU.i
```

#### 126. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4100-L4118` → after: `L2329-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2329-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2329-L2354) · [Before (L4100-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4100-L4118)

```diff
-         toJSON(UU, oU) {
-           let yU = {},
-             qU = null == oU;
-           oU = oU || new Map;
-           let RU = 0;
-           for (let DU in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, DU)) continue;
-             if ("parent" === DU || "proxyCache" === DU) continue;
-             let UU = this[DU];
-             if (Array.isArray(UU)) yU[DU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, oU) : UU));
-             else if ("object" === typeof UU && UU.toJSON) yU[DU] = UU.toJSON(null, oU);
-             else if ("source" === DU) {
-               let qU = oU.get(UU.input);
-               null == qU && (qU = RU, oU.set(UU.input, RU), RU++), yU[DU] = {
-                 end: UU.end,
-                 inputId: qU,
- ... (3 more removed lines; see GitHub link above)
+       })), [uU, FU]);
+       return (0, tU.useEffect)((() => {
+         let UU = !1;
+         return NU({
+           status: "loading"
+         }), (0, zU.z)({
+           getReplay: () => vF.c.getReplay(aU, uU, FU),
+           loadDomEvents: zU.v,
+           onPreparing: () => {
+             NU({
+               status: "preparing"
+             })
+           },
+           wait: UU => new Promise((uU => {
+             setTimeout(uU, UU)
+           })),
+ ... (10 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4120-L4144` → after: `L2356-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2356-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2356-L2384) · [Before (L4120-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4120-L4144)

```diff
-           return qU && (yU.inputs = [...oU.keys()].map((UU => UU.toJSON()))), yU
-         }
-         toProxy() {
-           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
-         }
-         toString() {
-           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RU;
-           UU.stringify && (UU = UU.stringify);
-           let oU = "";
-           return UU(this, (UU => {
-             oU += UU
-           })), oU
-         }
-         warn(UU, oU, yU) {
-           let qU = {
-             node: this
- ... (9 more removed lines; see GitHub link above)
+         })).catch((uU => {
+           console.error("Failed to load studio replay", uU), UU || NU({
+             status: "error",
+             message: (0, zU.m)(uU, pU("studio:replayLoadFailed"))
+           })
+         })), () => {
+           UU = !0
+         }
+       }), [uU, FU, dU]), "loading" === nU.status ? (0, eU.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, eU.jsx)(EU.d, {})
+       }) : "preparing" === nU.status ? (0, eU.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, eU.jsx)(EU.d, {}), pU("studio:replayPreparing")]
+       }) : "error" === nU.status ? (0, eU.jsxs)("div", {
+         className: "StudioReplaysMessage",
+ ... (13 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4147-L4162` → after: `L2387-L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2387-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2387-L2405) · [Before (L4147-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4147-L4162)

```diff
-     function GR() {
-       if (Qq) return Yq;
-       Qq = 1;
-       let UU = JR();
-       class oU extends UU {
-         constructor(UU) {
-           UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
-             ...UU,
-             value: String(UU.value)
-           }), super(UU), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
-       }
-       return Yq = oU, oU.default = oU, Yq
+     function GF(UU) {
+       let {
+         onPlay: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, PU.C)();
+       return (0, eU.jsx)("button", {
+         type: "button",
+         className: "StudioReplayPlaceholder",
+         "aria-label": FU("general:play"),
+         onClick: uU,
+         children: (0, eU.jsx)("span", {
+           className: "StudioReplayPlaceholderPlay",
+           children: (0, eU.jsx)(cU.c, {
+             name: "play"
+ ... (3 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4165-L4184` → after: `L2434-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2434-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2434-L2464) · [Before (L4165-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4165-L4184)

```diff
-     function YR() {
-       if (Hq) return Aq;
-       Hq = 1;
-       return Aq = {
-         nanoid: function() {
-           let UU = "",
-             oU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; oU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return UU
-         },
-         customAlphabet: function(UU) {
-           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let yU = "",
-               qU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oU;
-             for (; qU--;) yU += UU[Math.random() * UU.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function zF(UU) {
+       let {
+         item: uU,
+         selected: FU,
+         onSelect: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, PU.C)(), pU = (0, zU.o)(uU);
+       return (0, eU.jsxs)("button", {
+         type: "button",
+         className: gU()("StudioReplayListItem", {
+           StudioReplayListItemSelected: FU
+         }),
+         onClick: tU,
+         children: [(0, eU.jsxs)("div", {
+ ... (15 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4187-L4189` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2467) · [Before (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4187-L4189)

```diff
-     function QR() {
-       if (xq) return bq;
-       xq = 1;
+     function JF(UU) {
```

#### 131. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4191-L4198` → after: `L2469-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2469-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2469-L2471) · [Before (L4191-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4191-L4198)

```diff
-         SourceMapConsumer: UU,
-         SourceMapGenerator: oU
-       } = wq, {
-         existsSync: yU,
-         readFileSync: qU
-       } = wq, {
-         dirname: RU,
-         join: DU
+         gameAnalyticsId: uU,
+         userContext: FU,
+         availability: tU
```

#### 132. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4200-L4266` → after: `L2473-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2473-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2473-L2492) · [Before (L4200-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4200-L4266)

```diff
-       class VU {
-         constructor(UU, oU) {
-           if (!1 === oU.map) return;
-           this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
-           let yU = oU.map ? oU.map.prev : void 0,
-             qU = this.loadMap(oU.from, yU);
-           !this.mapFile && oU.from && (this.mapFile = oU.from), this.mapFile && (this.root = RU(this.mapFile)), qU && (this.text = qU)
-         }
-         consumer() {
-           return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
-         }
-         decodeInline(UU) {
-           if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
-           if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return oU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(oU, "base64").toString() : window.atob(oU);
-           var oU;
-           let yU = UU.match(/data:application\/json;([^,]+),/)[1];
- ... (51 more removed lines; see GitHub link above)
+       const {
+         t: aU
+       } = (0, PU.C)();
+       return "on" === tU ? (0, eU.jsx)(SF, {
+         gameAnalyticsId: uU,
+         userContext: FU
+       }) : "failed" === tU ? (0, eU.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, eU.jsx)(cU.c, {
+           name: "face-dizzy"
+         }), aU("studio:replaysStartFailed"), (0, eU.jsx)(yU.bb, {
+           onClick: () => {
+             GU.d.startNow()
+           },
+           children: aU("general:tryAgain")
+         })]
+ ... (4 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4269-L4271` → after: `L2495-L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2495-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2495-L2496) · [Before (L4269-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4269-L4271)

```diff
-     function AR() {
-       if (zq) return Nq;
-       zq = 1;
+     function SF(UU) {
+       var uU, FU;
```

#### 134. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4273-L4461` → after: `L2498-L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2498-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2498-L2516) · [Before (L4273-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4273-L4461)

```diff
-         SourceMapConsumer: UU,
-         SourceMapGenerator: oU
-       } = wq, {
-         fileURLToPath: yU,
-         pathToFileURL: qU
-       } = wq, {
-         isAbsolute: RU,
-         resolve: DU
-       } = wq, {
-         nanoid: VU
-       } = YR(), kU = wq, MU = eq(), ZU = QR(), nU = Symbol("fromOffsetCache"), TU = Boolean(UU && oU), hU = Boolean(DU && RU);
-       class PU {
-         constructor(UU) {
-           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
-           if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, oU.from && (!hU || /^\w+:\/\//.test(oU.from) || RU(oU.from) ? this.file = oU.from : this.file = DU(oU.from)), hU &&  … [truncated]
- ... (173 more removed lines; see GitHub link above)
+         gameAnalyticsId: aU,
+         userContext: pU
+       } = UU;
+       const {
+         t: nU
+       } = (0, PU.C)(), NU = function(UU, uU) {
+         const {
+           t: FU
+         } = (0, PU.C)(), [aU, gU] = (0, tU.useState)({
+           status: "loading"
+         });
+         return (0, tU.useEffect)((() => {
+           let tU = !1;
+           return gU({
+             status: "loading"
+           }), vF.c.listReplays(uU, UU).then((UU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4463-L4576` → after: `L2518-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2518-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2518-L2524) · [Before (L4463-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4463-L4576)

```diff
-           } else this.map = new oU({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
-               column: 0,
-               line: 1
-             },
-             source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
-           });
-           return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map]
-         }
- ... (98 more removed lines; see GitHub link above)
+           })).catch((UU => {
+             console.error("Failed to list studio replays", UU), tU || gU({
+               status: "error",
+               message: (0, zU.m)(UU, FU("studio:replaysLoadFailed"))
+             })
+           })), () => {
+             tU = !0
```

#### 136. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4578-L4611` → after: `L2526-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2526-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2526-L2527) · [Before (L4578-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4578-L4611)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(UU) {
-           let oU = this.memoizedURLs.get(UU);
-           if (oU) return oU;
-           "\\" === DU && (UU = UU.replace(/\\/g, "/"));
-           let yU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(UU, yU), yU
-         }
-       }
-     }
- 
-     function bR() {
-       if (Lq) return gq;
-       Lq = 1;
-       let UU = JR();
- ... (18 more removed lines; see GitHub link above)
+         }), [UU]), aU
+       }(aU, pU), [dU, AU] = (0, hU.p)(), oU = (0, zU.C)(dU.get(hF)), WU = (0, zU.B)(dU.get(EF)), KU = dU.get(PF), xU = "loaded" === NU.status ? (0, zU.e)(NU.value.recordings, oU, WU) : [], LU = "loaded" === NU.status ? (0, zU.J)(NU.value.recordings, xU, KU) : [], bU = null !== (u … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4614-L4792` → after: `L2530-L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2530-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2530-L2533) · [Before (L4614-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L4614-L4792)

```diff
-         return UU.map((UU => (UU.nodes && (UU.nodes = ZU(UU.nodes)), delete UU.source, UU)))
-       }
- 
-       function nU(UU) {
-         if (UU[RU] = !1, UU.proxyOf.nodes)
-           for (let oU of UU.proxyOf.nodes) nU(oU)
-       }
-       class TU extends MU {
-         append() {
-           for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-           for (let qU of oU) {
-             let UU = this.normalize(qU, this.last);
-             for (let oU of UU) this.proxyOf.nodes.push(oU)
-           }
-           return this.markDirty(), this
-         }
- ... (163 more removed lines; see GitHub link above)
+         UU === qU && UU === bU || (SU.current = null, GU.current = !0, iU(!0), CU(UU), AU((uU => {
+           (0, hU.i)(uU, PF, UU)
+         }), {
+           push: !0
```

#### 138. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5476-L5484` → after: `L2538-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2538-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2538-L2541) · [Before (L5476-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L5476-L5484)

```diff
-         let oU;
-         return oU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : PU(UU), {
-           eventIndex: 0,
-           events: oU,
-           iterator: 0,
-           node: UU,
-           visitorIndex: 0,
-           visitors: []
-         }
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         bU !== qU && (SU.current = bU), AU((FU => {
+           (0, hU.i)(FU, PF, bU), (0, hU.i)(FU, hF, (0, zU.g)(UU)), uU && (0, hU.i)(FU, EF, null)
+         }))
```

#### 139. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5486-L10355` → after: `L2543-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2543-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2543-L2579) · [Before (L5486-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L5486-L10355)

```diff
- 
-       function mU(oU) {
-         return oU[UU] = !1, oU.nodes && oU.nodes.forEach((UU => mU(UU))), oU
-       }
-       let CU = {};
-       class wU {
-         constructor(UU, yU, qU) {
-           let DU;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof yU || null === yU || "root" !== yU.type && "document" !== yU.type)
-             if (yU instanceof wU || yU instanceof VU) DU = mU(yU.root), yU.map && ("undefined" === typeof qU.map && (qU.map = {}), qU.map.inline || (qU.map.inline = !1), qU.map.prev = yU.map);
-             else {
-               let UU = kU;
-               qU.syntax && (UU = qU.syntax.parse), qU.parser && (UU = qU.parser), UU.parse && (UU = UU.parse);
-               try {
-                 DU = UU(yU, qU)
-               } catch (MU) {
- ... (4854 more removed lines; see GitHub link above)
+       if ((0, tU.useEffect)((() => {
+           null !== KU && KU !== SU.current && CU(KU)
+         }), [KU]), (0, tU.useEffect)((() => {
+           GU.current && null !== sU.current && (GU.current = !1, sU.current.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }))
+         }), [qU, NU.status]), "loading" === NU.status) return (0, eU.jsx)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: (0, eU.jsx)(EU.d, {})
+       });
+       if ("error" === NU.status) return (0, eU.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, eU.jsx)(cU.c, {
+           name: "face-dizzy"
+         }), NU.message]
+ ... (21 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10357-L10373` → after: `L2581-L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2581-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2581-L2591) · [Before (L10357-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L10357-L10373)

```diff
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             }
-           }
-         }, {
-           actions: {
-             setSpeed: (UU, oU) => {
- ... (1 more removed lines; see GitHub link above)
+             children: [nU("studio:replaysFilterEndedAt", {
+               minutes: (0, JU.q)(WU.minute, WU.orLonger ? WU.minute : 1 / 0)
+             }), (0, eU.jsx)(cU.c, {
+               name: "xmark"
+             })]
+           }), IU.map((UU => (0, eU.jsx)(yU.bb, {
+             active: oU.includes(UU),
+             onClick: () => {
+               ! function(UU) {
+                 jU(oU.includes(UU) ? oU.filter((uU => uU !== UU)) : [...oU, UU])
+               }(UU)
```

#### 141. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10375-L10677` → after: `L2593-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2593-L2597) · [Before (L10375-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L10375-L10677)

```diff
-             recordSpeed: Lk({
-               normalSpeed: UU => UU.timer.speed
-             }),
-             restoreSpeed: UU => {
-               UU.timer.setSpeed(UU.normalSpeed)
-             }
-           }
-         })), this.speedService.start(), this.speedService.subscribe((UU => {
-           this.emitter.emit(zV.StateChange, {
-             speed: UU
-           })
-         })), this.mediaManager = new qM({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
- ... (287 more removed lines; see GitHub link above)
+             children: nU(yF[UU])
+           }, UU))), rU > 0 && (0, eU.jsx)("span", {
+             className: "StudioReplaysQuota",
+             children: nU("studio:replaysQuota", {
+               count: rU
```

#### 142. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10679-L10715` → after: `L2599-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2599-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2599-L2608) · [Before (L10679-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L10679-L10715)

```diff
-           } else {
-             const qU = await Promise.all(UU.args.map(fk(this.imageMap, null, yU)));
-             !1 === yU.isUnchanged && this.canvasEventMap.set(oU, {
-               ...UU,
-               args: qU
-             })
-           }
-         }
-       }
-       applyIncremental(UU, oU) {
-         var yU, qU, RU;
-         const {
-           data: DU
-         } = UU;
-         switch (DU.source) {
-           case AV.Mutation:
- ... (21 more removed lines; see GitHub link above)
+           })]
+         }), (0, eU.jsxs)("div", {
+           className: "StudioReplaysBody",
+           children: [(0, eU.jsxs)("div", {
+             className: "StudioReplaysList",
+             children: [0 === xU.length && (0, eU.jsxs)("div", {
+               className: "StudioReplaysListEmpty",
+               children: [nU("studio:replaysNoMatch"), (0, eU.jsx)(yU.bb, {
+                 onClick: () => {
+                   jU([], !0)
```

#### 143. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10717-L11240` → after: `L2610-L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2610-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/327.js#L2610-L2636) · [Before (L10717-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/327.js#L10717-L11240)

```diff
-                 delay: yU.timeOffset + UU.timestamp - this.service.state.context.baselineTime
-               };
-               this.timer.addAction(qU)
-             })), this.timer.addAction({
-               doAction() {},
-               delay: UU.delay - (null == (yU = DU.positions[0]) ? void 0 : yU.timeOffset)
-             });
-             break;
-           case AV.MouseInteraction: {
-             if (-1 === DU.id) break;
-             const UU = new Event(YU(HV[DU.type])),
-               yU = this.mirror.PVU(DU.id);
-             if (!yU) return this.debugNodeNotFound(DU, DU.id);
-             this.emitter.emit(zV.MouseInteraction, {
-               type: DU.type,
-               target: yU
- ... (508 more removed lines; see GitHub link above)
+                 children: nU("studio:replaysClearFilters")
+               })]
+             }), LU.map((UU => (0, eU.jsx)(zF, {
+               item: UU,
+               selected: UU.recordingId === bU,
+               onSelect: () => {
+                 ZU(UU.recordingId)
+               }
+             }, UU.recordingId)))]
+           }), null !== bU && (0, eU.jsxs)("div", {
+             ref: sU,
+             className: gU()("StudioReplayViewer", {
+               StudioReplayViewerWaiting: kU
+             }),
+             children: [!kU && (0, eU.jsx)(sF, {
+               gameAnalyticsId: aU,
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/328.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/328.js#L1)

```diff
- /*! For license information please see rnibpp.328.a23a1c02.chunk.js.LICENSE.txt */
+ /*! For license information please see gn1nl.328.ee7bb3fd.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L5-L24` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/328.js#L5-L9) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/328.js#L5-L24)

```diff
-   43878: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       FirebaseError: () => qU.c,
-       SDK_VERSION: () => qU.g,
-       _DEFAULT_ENTRY_NAME: () => qU.j,
-       KVU: () => qU.m,
-       _addOrOverwriteComponent: () => qU.n,
-       _apps: () => qU.r,
-       _clearComponents: () => qU.s,
-       _components: () => qU.t,
-       _getProvider: () => qU.u,
-       _registerComponent: () => qU.x,
-       _removeServiceInstance: () => qU.y,
-       deleteApp: () => qU.B,
-       getApp: () => qU.F,
-       getApps: () => qU.C,
- ... (4 more removed lines; see GitHub link above)
+   44280: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => zp,
+       i: () => Jp,
+       l: () => WN
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L26-L27` → after: `L11-L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L11-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/328.js#L11-L11248) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/328.js#L26-L27)

```diff
-     var qU = yU(43882);
-     (0, qU.N)("firebase", "9.23.0", "app")
+     var tU, aU = Object.defineProperty,
+       gU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? aU(UU, uU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FU
+       }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU),
+       pU = Object.defineProperty,
+       nU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? pU(UU, uU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FU
+       }) : UU[uU] = FU)(UU, "symbol" !== typeof uU ? uU + "" : uU, FU),
+       NU = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(NU || {});
+     const dU = {
+ ... (11222 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L5)

```diff
-   43895: (UU, oU, yU) => {
+   44282: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L7-L30` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L6-L7) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L7-L30)

```diff
-       A: () => gU,
-       E: () => HU,
-       F: () => JU,
-       I: () => AU,
-       K: () => TU,
-       N: () => nU,
-       O: () => hU,
-       Q: () => LU,
-       U: () => pU,
-       Y: () => CU,
-       ab: () => OU,
-       e: () => PU,
-       eb: () => KU,
-       i: () => rU,
-       ib: () => FU,
-       lb: () => mU,
- ... (8 more removed lines; see GitHub link above)
+       b: () => WU,
+       installListedShaderPack: () => oU
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L32-L127` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L9-L21) · [Before (L32-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L32-L127)

```diff
-     const qU = function(UU) {
-         const oU = [];
-         let yU = 0;
-         for (let qU = 0; qU < UU.length; qU++) {
-           let RU = UU.charCodeAt(qU);
-           RU < 128 ? oU[yU++] = RU : RU < 2048 ? (oU[yU++] = RU >> 6 | 192, oU[yU++] = 63 & RU | 128) : 55296 === (64512 & RU) && qU + 1 < UU.length && 56320 === (64512 & UU.charCodeAt(qU + 1)) ? (RU = 65536 + ((1023 & RU) << 10) + (1023 & UU.charCodeAt(++qU)), oU[yU++] = RU >> 1 … [truncated]
-         }
-         return oU
-       },
-       RU = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (80 more removed lines; see GitHub link above)
+     var tU = FU(8242),
+       aU = FU(4605),
+       gU = FU(1437),
+       pU = FU(8287),
+       nU = FU(4600),
+       NU = FU(4596),
+       dU = FU(8323),
+       AU = FU(8314);
+     async function oU(UU) {
+       const uU = await (0, pU.loadPageShaderPackCompiler)();
+       if (null === uU) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L129-L131` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L23-L26) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L129-L131)

```diff
-     class DU extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
+       const FU = await WU(UU, uU);
+       return "failed" === FU.kind ? FU : await (0, dU.saveShaderPack)(FU.stored, uU) ? ((0, NU.e)(), FU) : {
+         kind: "failed",
+         reason: "save"
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L134-L154` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L29-L34) · [Before (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L134-L154)

```diff
-     const VU = function(UU) {
-         return function(UU) {
-           const oU = qU(UU);
-           return RU.encodeByteArray(oU, !0)
-         }(UU).replace(/\./g, "")
-       },
-       kU = function(UU) {
-         try {
-           return RU.decodeString(UU, !0)
-         } catch (oU) {
-           console.error("base64Decode failed: ", oU)
-         }
-         return null
-       };
-     const MU = () => function() {
-         if ("undefined" !== typeof self) return self;
- ... (5 more removed lines; see GitHub link above)
+     async function WU(UU, uU) {
+       const FU = await async function(UU) {
+         let {
+           packId: uU,
+           sourceHash: FU
+         } = UU;
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L156-L164` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L36-L38) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L156-L164)

```diff
-           return MU() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let UU;
-             try {
-               UU = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
-             } catch (yU) {
-               return
+           const UU = await fetch(`${gU.clientSideServerUrls.s3Url}/${(0,tU.O)(uU,FU)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L166-L241` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L40-L43) · [Before (L166-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L166-L241)

```diff
-             const oU = UU && kU(UU[1]);
-             return oU && JSON.parse(oU)
-           })()
-         } catch (UU) {
-           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${UU}`)
-         }
-       },
-       nU = UU => {
-         var oU, yU;
-         return null === (yU = null === (oU = ZU()) || void 0 === oU ? void 0 : oU.emulatorHosts) || void 0 === yU ? void 0 : yU[UU]
-       },
-       TU = () => {
-         var UU;
-         return null === (UU = ZU()) || void 0 === UU ? void 0 : UU.config
-       },
-       hU = UU => {
- ... (60 more removed lines; see GitHub link above)
+           });
+           if (!UU.ok) return console.error(`Failed to download shader pack ${uU} (${UU.status})`), null;
+           const aU = await UU.json();
+           return "object" !== typeof aU || null === aU ? (console.error(`Shader pack ${uU}'s source isn't an object`), null) : aU
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L243-L316` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L45) · [Before (L243-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L243-L316)

```diff
-           oU(yU)
-         }
-       }))
-     }
- 
-     function lU() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class sU extends Error {
-       constructor(UU, oU, yU) {
-         super(oU), this.code = UU, this.customData = yU, this.name = "FirebaseError", Object.setPrototypeOf(this, sU.prototype), Error.captureStackTrace && Error.captureStackTrace(this, rU.prototype.create)
-       }
-     }
-     class rU {
-       constructor(UU, oU, yU) {
-         this.service = UU, this.serviceName = oU, this.errors = yU
- ... (58 more removed lines; see GitHub link above)
+           return console.error(`Failed to download shader pack ${uU}`, aU), null
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L510-L530` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L48-L50) · [Before (L510-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L510-L530)

```diff
-       if (TU.has(UU)) return TU.get(UU);
-       const oU = mU(UU);
-       return oU !== UU && (TU.set(UU, oU), hU.set(oU, UU)), oU
-     }
-     const wU = UU => hU.get(UU);
-     const KU = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       FU = ["put", "add", "delete", "clear"],
-       eU = new Map;
- 
-     function lU(UU, oU) {
-       if (!(UU instanceof IDBDatabase) || oU in UU || "string" !== typeof oU) return;
-       if (eU.get(oU)) return eU.get(oU);
-       const yU = oU.replace(/FromIndex$/, ""),
-         qU = oU !== yU,
-         RU = FU.includes(yU);
-       if (!(yU in (qU ? IDBIndex : IDBObjectStore).prototype) || !RU && !KU.includes(yU)) return;
- ... (5 more removed lines; see GitHub link above)
+       if (null === FU) return {
+         kind: "failed",
+         reason: "download"
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L532-L1152` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L52-L58) · [Before (L532-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L532-L1152)

```diff
-       return eU.set(oU, DU), DU
-     }
-     PU = (UU => ({
-       ...UU,
-       get: (oU, yU, qU) => lU(oU, yU) || UU.get(oU, yU, qU),
-       has: (oU, yU) => !!lU(oU, yU) || UU.has(oU, yU)
-     }))(PU);
-     class sU {
-       constructor(UU) {
-         this.container = UU
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((UU => {
-           if (function(UU) {
-               const oU = UU.getComponent();
-               return "VERSION" === (null === oU || void 0 === oU ? void 0 : oU.type)
- ... (605 more removed lines; see GitHub link above)
+       const {
+         apiVersion: pU,
+         keepCircleShadows: NU
+       } = FU;
+       if (!(0, nU.i)(pU)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1154-L1231` → after: `L60-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L60-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/329.js#L60-L82) · [Before (L1154-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/329.js#L1154-L1231)

```diff
-     class ZU {
-       constructor(UU) {
-         this.name = UU, this._logLevel = VU, this._logHandler = MU, this._userLogHandler = null, qU.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(UU) {
-         if (!(UU in RU)) throw new TypeError(`Invalid value "${UU}" assigned to \`logLevel\``);
-         this._logLevel = UU
-       }
-       setLogLevel(UU) {
-         this._logLevel = "string" === typeof UU ? DU[UU] : UU
-       }
-       get logHandler() {
-         return this._logHandler
- ... (62 more removed lines; see GitHub link above)
+       const oU = (0, aU.p)(FU.files);
+       if ("string" === typeof oU) return console.error(`A listed shader pack breaks the pack rules: ${oU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const WU = await (0, AU.g)(uU, oU, !1);
+       if (!1 === (null === WU || void 0 === WU ? void 0 : WU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const KU = {
+         manifest: (0, tU.q)(UU, {
+           apiVersion: pU,
+           keepCircleShadows: NU
+         }),
+         files: oU
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/330.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/330.js#L1)

```diff
- /*! For license information please see rnibpp.330.6350ecaf.chunk.js.LICENSE.txt */
+ /*! For license information please see gn1nl.330.965ef721.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/330.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/330.js#L5)

```diff
-   43902: (UU, oU, yU) => {
+   44286: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/330.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/330.js#L7-L18)

```diff
-       getAnalytics: () => Eo,
-       getGoogleAnalyticsClientId: () => fo,
-       initializeAnalytics: () => Wo,
-       isSupported: () => co,
-       logEvent: () => Ry,
-       setAnalyticsCollectionEnabled: () => yy,
-       setConsent: () => Dy,
-       setCurrentScreen: () => io,
-       setDefaultEventParameters: () => qy,
-       setUserId: () => Uy,
-       setUserProperties: () => oy,
-       settings: () => uo
+       FirebaseError: () => tU.d,
+       SDK_VERSION: () => tU.e,
+       _DEFAULT_ENTRY_NAME: () => tU.f,
+       XgU: () => tU.i,
+       _addOrOverwriteComponent: () => tU.l,
+       _apps: () => tU.m,
+       _clearComponents: () => tU.q,
+       _components: () => tU.t,
+       _getProvider: () => tU.w,
+       _registerComponent: () => tU.y,
+       _removeServiceInstance: () => tU.A,
+       deleteApp: () => tU.E,
+       getApp: () => tU.L,
+       getApps: () => tU.H,
+       initializeApp: () => tU.P,
+       onLog: () => tU.T,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/330.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/330.js#L20-L1039)

```diff
-     var qU = yU(43882),
-       RU = yU(43899),
-       DU = yU(43895),
-       VU = yU(43886);
-     let kU, MU;
-     const ZU = new WeakMap,
-       nU = new WeakMap,
-       TU = new WeakMap,
-       hU = new WeakMap,
-       PU = new WeakMap;
-     let pU = {
-       get(UU, oU, yU) {
-         if (UU instanceof IDBTransaction) {
-           if ("done" === oU) return nU.get(UU);
-           if ("objectStoreNames" === oU) return UU.objectStoreNames || TU.get(UU);
-           if ("store" === oU) return yU.objectStoreNames[1] ? void 0 : yU.objectStore(yU.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var tU = FU(44288);
+     (0, tU.W)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L1)

```diff
- /*! For license information please see rnibpp.331.fe720a30.chunk.js.LICENSE.txt */
+ /*! For license information please see gn1nl.331.c02bc256.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L5-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L5-L93) · [Before (L5-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L5-L3059)

```diff
-     43905: (UU, oU, yU) => {
-         yU.r(oU), yU.d(oU, {
-           ActionCodeOperation: () => hU,
-           ActionCodeURL: () => fo,
-           AuthCredential: () => go,
-           AuthErrorCodes: () => wU,
-           EmailAuthCredential: () => Xo,
-           EmailAuthProvider: () => oy,
-           FacebookAuthProvider: () => Dy,
-           FactorId: () => MU,
-           GithubAuthProvider: () => ky,
-           GoogleAuthProvider: () => Vy,
-           OAuthCredential: () => Wo,
-           OAuthProvider: () => Ry,
-           OperationType: () => TU,
-           PhoneAuthCredential: () => io,
- ... (3039 more removed lines; see GitHub link above)
+   44299: (UU, uU, FU) => {
+     FU.d(uU, {
+       $: () => LU,
+       A: () => SU,
+       D: () => EU,
+       G: () => JU,
+       J: () => oU,
+       K: () => AU,
+       L: () => WU,
+       P: () => MU,
+       Q: () => xU,
+       R: () => eU,
+       T: () => hU,
+       V: () => qU,
+       Y: () => CU,
+       cb: () => bU,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L96-L116) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3147-L3173)

```diff
-           }
-           async _set(UU, oU) {
-             return this._withPendingWrite((async () => (await this._withRetries((yU => zq(yU, UU, oU))), this.localCache[UU] = oU, this.notifyServiceWorker(UU))))
-           }
-           async _get(UU) {
-             const oU = await this._withRetries((oU => async function(UU, oU) {
-               const yU = xq(UU, !1).get(oU),
-                 qU = await new bq(yU).toPromise();
-               return void 0 === qU ? null : qU.value
-             }(oU, UU)));
-             return this.localCache[UU] = oU, oU
-           }
-           async _remove(UU) {
-             return this._withPendingWrite((async () => (await this._withRetries((oU => vq(oU, UU))), delete this.localCache[UU], this.notifyServiceWorker(UU))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return uU.join("")
+           }(this.decodeStringToByteArray(UU, uU))
+         },
+         decodeStringToByteArray(UU, uU) {
+           this.init_();
+           const FU = uU ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             tU = [];
+           for (let aU = 0; aU < UU.length;) {
+             const uU = FU[UU.charAt(aU++)],
+               pU = aU < UU.length ? FU[UU.charAt(aU)] : 0;
+             ++aU;
+             const nU = aU < UU.length ? FU[UU.charAt(aU)] : 64;
+             ++aU;
+             const NU = aU < UU.length ? FU[UU.charAt(aU)] : 64;
+             if (++aU, null == uU || null == pU || null == nU || null == NU) throw new gU;
+             const dU = uU << 2 | pU >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L118) · [Before (L3175-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3175-L3335)

```diff
-               of UU) yU.add(qU), JSON.stringify(this.localCache[qU]) !== JSON.stringify(RU) && (this.notifyListeners(qU, RU), oU.push(qU));
-             for (const qU of Object.keys(this.localCache)) this.localCache[qU] && !yU.has(qU) && (this.notifyListeners(qU, null), oU.push(qU));
-             return oU
-           }
-           notifyListeners(UU, oU) {
-             this.localCache[UU] = oU;
-             const yU = this.listeners[UU];
-             if (yU)
-               for (const qU of Array.from(yU)) qU(oU)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L120-L160) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3337)

```diff
-           render() {
+           return tU
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let UU = 0; UU < this.ENCODED_VALS.length; UU++) this.byteToCharMap_[UU] = this.ENCODED_VALS.charAt(UU), this.charToByteMap_[this.byteToCharMap_[UU]] = UU, this.byteToCharMapWebSafe_[UU] = this.ENCODED_VALS_WEBSAFE.charAt(UU), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class gU extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const pU = function(UU) {
+         return function(UU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L162) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3339)

```diff
-               this.assertNotDestroyed()
+               UU = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L164) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3341)

```diff
-               return Promise.reject(UU)
+               return
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L166-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L166-L267) · [Before (L3343-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((UU => {
-               throw this.renderPromise = null, UU
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((UU => {
-               this.container.removeChild(UU)
+             const uU = UU && nU(UU[1]);
+             return uU && JSON.parse(uU)
+           })()
+         } catch (UU) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${UU}`)
+         }
+       },
+       AU = UU => {
+         var uU, FU;
+         return null === (FU = null === (uU = dU()) || void 0 === uU ? void 0 : uU.emulatorHosts) || void 0 === FU ? void 0 : FU[UU]
+       },
+       oU = () => {
+         var UU;
+         return null === (UU = dU()) || void 0 === UU ? void 0 : UU.config
+       },
+       WU = UU => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L269-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L269-L369) · [Before (L3354-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             OU(!this.parameters.sitekey, this.auth, "argument-error"), OU(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), OU("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(UU) {
-             return oU => {
-               if (this.tokenChangeListeners.forEach((UU => UU(oU))), "function" === typeof UU) UU(oU);
-               else if ("string" === typeof UU) {
-                 const yU = Gq()[UU];
-                 "function" === typeof yU && yU(oU)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             OU(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(tU, uU) : "Error",
+           gU = `${this.serviceName}: ${aU} (${FU}).`;
+         return new sU(FU, gU, uU)
+       }
+     }
+     const PU = /\{\$([^}]+)}/g;
+ 
+     function hU(UU) {
+       for (const uU in UU)
+         if (Object.prototype.hasOwnProperty.call(UU, uU)) return !1;
+       return !0
+     }
+ 
+     function EU(UU, uU) {
+       if (UU === uU) return !0;
+       const FU = Object.keys(UU),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L371-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L371-L483) · [Before (L3429-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3429-L3536)

```diff
-             let DU;
-             if (OU("string" === typeof RU, UU, "argument-error"), OU(yU.type === Xq, UU, "argument-error"), DU = "string" === typeof oU ? {
-                 phoneNumber: oU
-               } : oU, "session" in DU) {
-               const oU = DU.session;
-               if ("phoneNumber" in DU) {
-                 OU("enroll" === oU.type, UU, "internal-error");
-                 const yU = await
-                 function(UU, oU) {
-                   return tU(UU, "POST", "/v2/accounts/mfaEnrollment:start", vU(UU, oU))
-                 }(UU, {
-                   idToken: oU.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: DU.phoneNumber,
-                     recaptchaToken: RU
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? tU.error(this.finalError) : tU.complete()
+           } catch (UU) {}
+         })), this.observers.push(tU), aU
+       }
+       unsubscribeOne(UU) {
+         void 0 !== this.observers && void 0 !== this.observers[UU] && (delete this.observers[UU], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(UU) {
+         if (!this.finalized)
+           for (let uU = 0; uU < this.observers.length; uU++) this.sendOne(uU, UU)
+       }
+       sendOne(UU, uU) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[UU]) try {
+             uU(this.observers[UU])
+           } catch (FU) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L485-L502) · [Before (L3538-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3538-L3595)

```diff
-             return UU && (oU.idToken = UU), oU
-           }
-         }
- 
-         function VR(UU) {
-           return sy(UU.auth, new DR(UU), UU.bypassAuthState)
-         }
- 
-         function kR(UU) {
-           const {
-             auth: oU,
-             user: yU
-           } = UU;
-           return OU(yU, oU, "internal-error"), ly(yU, new DR(UU), UU.bypassAuthState)
-         }
-         async function MR(UU) {
- ... (42 more removed lines; see GitHub link above)
+           UU.addEventListener("complete", aU), UU.addEventListener("error", gU), UU.addEventListener("abort", gU)
+         }));
+         dU.set(UU, uU)
+       }(UU), uU = UU, (pU || (pU = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((UU => uU instanceof UU)) ? new Proxy(UU, KU) : UU);
+       var uU
+     }
+ 
+     function eU(UU) {
+       if (UU instanceof IDBRequest) return function(UU) {
+         const uU = new Promise(((uU, FU) => {
+           const tU = () => {
+               UU.removeEventListener("success", aU), UU.removeEventListener("error", gU)
+             },
+             aU = () => {
+               uU(eU(UU.result)), tU()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L504-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L504-L860) · [Before (L3597-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(VU)(kU))
-             } catch (MU) {
-               this.reject(MU)
+           UU.addEventListener("success", aU), UU.addEventListener("error", gU)
+         }));
+         return uU.then((uU => {
+           uU instanceof IDBCursor && NU.set(uU, UU)
+         })).catch((() => {})), WU.set(uU, UU), uU
+       }(UU);
+       if (oU.has(UU)) return oU.get(UU);
+       const uU = LU(UU);
+       return uU !== UU && (oU.set(UU, uU), WU.set(uU, UU)), uU
+     }
+     const bU = UU => WU.get(UU);
+     const qU = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       CU = ["put", "add", "delete", "clear"],
+       vU = new Map;
+ 
+     function iU(UU, uU) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L862-L864) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3602-L3618)

```diff
-           }
-           onError(UU) {
-             this.reject(UU)
-           }
-           getIdpTask(UU) {
-             switch (UU) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return VR;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return MR;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return kR;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: FU,
+               unsentEntries: tU
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L866-L897) · [Before (L3620-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3620-L3707)

```diff
-           }
-           resolve(UU) {
-             GU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(UU), this.unregisterAndCleanUp()
-           }
-           reject(UU) {
-             GU(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(UU), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const nR = new HU(2e3, 1e4);
-         async function TR(UU, oU, yU) {
-           const qU = bo(UU);
-           rU(UU, oU, yy);
-           const RU = RR(qU, yU);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           tU = (0, gU.v)(JSON.stringify({
+             version: 2,
+             heartbeats: uU
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = UU, FU.length > 0 ? (this._heartbeatsCache.heartbeats = FU, await this.ML.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.ML.overwrite(this._heartbeatsCache)), tU
+       }
+     }
+ 
+     function hu() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class Eu {
+       constructor(UU) {
+         this.app = UU, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L900-L901) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3711)

```diff
-             return this.bypassAuthState || CR.set(this.auth._key(), (() => Promise.resolve(null))), UU()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L904-L905) · [Before (L3775-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3775-L3831)

```diff
-         async function JR(UU, oU) {
-           let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const qU = bo(UU),
-             RU = RR(qU, oU),
-             DU = new wR(qU, RU, yU),
-             VU = await DU.execute();
-           return VU && !yU && (delete VU.user._redirectEventId, await qU._persistUserIfCurrent(VU.user), await qU._setRedirectUser(null, oU)), VU
-         }
-         async function GR(UU) {
-           const oU = Oq(`${UU.uid}:::`);
-           return UU._redirectEventId = oU, await UU.auth._setRedirectUser(UU), await UU.auth._persistUserIfCurrent(UU), oU
-         }
-         class YR {
-           constructor(UU) {
-             this.auth = UU, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L907-L915) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3833-L3835)

```diff
- 
-         function QR(UU) {
-           return [UU.type, UU.eventId, UU.sessionId, UU.tenantId].filter((UU => UU)).join("-")
+       }
+       async overwrite(UU) {
+         var uU;
+         if (await this._canUseIndexedDBPromise) {
+           const FU = await this.read();
+           return su(this.app, {
+             lastSentHeartbeatDate: null !== (uU = UU.lastSentHeartbeatDate) && void 0 !== uU ? uU : FU.lastSentHeartbeatDate,
+             heartbeats: UU.heartbeats
+           })
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L917-L925) · [Before (L3837-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3837-L3843)

```diff
- 
-         function AR(UU) {
-           let {
-             type: oU,
-             error: yU
-           } = UU;
-           return "unknown" === oU && "auth/no-auth-event" === (null === yU || void 0 === yU ? void 0 : yU.code)
+       }
+       async add(UU) {
+         var uU;
+         if (await this._canUseIndexedDBPromise) {
+           const FU = await this.read();
+           return su(this.app, {
+             lastSentHeartbeatDate: null !== (uU = UU.lastSentHeartbeatDate) && void 0 !== uU ? uU : FU.lastSentHeartbeatDate,
+             heartbeats: [...FU.heartbeats, ...UU.heartbeats]
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L927-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L927-L975) · [Before (L3845-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3845-L3855)

```diff
-         const HR = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           bR = /^https?/;
-         async function xR(UU) {
-           if (UU.config.emulator) return;
-           const {
-             authorizedDomains: oU
-           } = await async function(UU) {
-             return tU(UU, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(UU);
-           for (const qU of oU) try {
-             if (NR(qU)) return
+       }
+     }
+ 
+     function yu(UU) {
+       return (0, gU.v)(JSON.stringify({
+         version: 2,
+         heartbeats: UU
+       })).length
+     }
+     var cu;
+     cu = "", au(new tU.i("platform-logger", (UU => new sU(UU)), "PRIVATE")), au(new tU.i("heartbeat", (UU => new Pu(UU)), "PRIVATE")), eu(GU, PU, cu), eu(GU, PU, "esm2017"), eu("fire-js", "")
+   },
+   44296: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => nU,
+       i: () => aU
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L978-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3917-L3960)

```diff
-         const LR = new HU(5e3, 15e3),
-           IR = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           BR = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(uU).promise
+       }
+       getImmediate(UU) {
+         var uU;
+         const FU = this.normalizeInstanceIdentifier(null === UU || void 0 === UU ? void 0 : UU.identifier),
+           tU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.optional) && void 0 !== uU && uU;
+         if (!this.isInitialized(FU) && !this.shouldAutoInitialize()) {
+           if (tU) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: FU
+           })
+         } catch (aU) {
+           if (tU) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3964-L3995)

```diff
- 
-         function uR(UU, oU, yU) {
-           let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const VU = Math.max((window.screen.availHeight - DU) / 2, 0).toString(),
-             kU = Math.max((window.screen.availWidth - RU) / 2, 0).toString();
-           let MU = "";
-           const ZU = Object.assign(Object.assign({}, SR), {
-               width: RU.toString(),
-               height: DU.toString(),
-               top: VU,
-               left: kU
-             }),
-             nU = (0, qU.U)().toLowerCase();
-           yU && (MU = Po(nU) ? "_blank" : yU), To(nU) && (oU = oU || "http://localhost", ZU.scrollbars = "yes");
-           const TU = Object.entries(ZU).reduce(((UU, oU) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gU;
+         this.instancesDeferred.delete(UU), this.instancesOptions.delete(UU), this.instances.delete(UU)
+       }
+       async delete() {
+         const UU = Array.from(this.instances.values());
+         await Promise.all([...UU.filter((UU => "INTERNAL" in UU)).map((UU => UU.INTERNAL.delete())), ...UU.filter((UU => "_delete" in UU)).map((UU => UU._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gU;
+         return this.instances.has(UU)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1073-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L3997-L4018)

```diff
-           return new dR(hU)
-         }
-         const XR = "__/auth/handler",
-           ER = "emulator/auth/handler",
-           WR = encodeURIComponent("fac");
-         async function cR(UU, oU, yU, DU, VU, kU) {
-             OU(UU.config.authDomain, UU, "auth-domain-config-required"), OU(UU.config.apiKey, UU, "invalid-api-key");
-             const MU = {
-               apiKey: UU.config.apiKey,
-               appName: UU.name,
-               authType: yU,
-               redirectUrl: DU,
-               v: RU.g,
-               eventId: VU
-             };
-             if (oU instanceof yy) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(UU) {
+         let {
+           instanceIdentifier: uU,
+           options: FU = {}
+         } = UU, tU = this.instances.get(uU);
+         if (!tU && this.component && (tU = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (aU = uU, aU === gU ? void 0 : aU),
+             options: FU
+           }), this.instances.set(uU, tU), this.instancesOptions.set(uU, FU), this.invokeOnInitCallbacks(tU, uU), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, uU, tU)
+         } catch (pU) {}
+         var aU;
+         return tU || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1224-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/331.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/331.js#L4020-L4026)

```diff
-             UU.tenantId && (MU.tid = UU.tenantId);
-             const ZU = MU;
-             for (const qU of Object.keys(ZU)) void 0 === ZU[qU] && delete ZU[qU];
-             const nU = await UU._getAppCheckToken(),
-               TU = nU ? `#${WR}=${encodeURIComponent(nU)}` : "";
-             return `${function(UU){let{config:oU}=UU;if(!oU.emulator)return`
-             https: //${oU.authDomain}/${XR}`;return bU(oU,ER)}(UU)}?${(0,qU.sb)(ZU).slice(1)}${TU}`}const iR="webStorageSupport";const fR=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=rq,this._completeRedirect … [truncated]
+           })).filter((UU => UU)).join(" ");
+           FU >= (null !== tU && void 0 !== tU ? tU : uU.logLevel) && UU({
+             level: aU[FU].toLowerCase(),
+             message: NU,
+             args: pU,
+             type: uU.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const UU in modules) Object.freeze(modules[UU]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L143` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L5-L18) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L4-L143)

```diff
-   43959: (UU, oU, yU) => {
-     yU.d(oU, {
-       $: () => EU,
-       $c: () => CU,
-       $e: () => by,
-       Ab: () => ko,
-       Ac: () => To,
-       Ad: () => po,
-       Ae: () => my,
-       Af: () => Yy,
-       B: () => SU,
-       Bf: () => kq,
-       Bg: () => Cy,
-       C: () => Eo,
-       Cb: () => RU,
-       Ec: () => JU,
- ... (124 more removed lines; see GitHub link above)
+   44315: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       getAnalytics: () => Tu,
+       getGoogleAnalyticsClientId: () => Yu,
+       initializeAnalytics: () => Hu,
+       isSupported: () => mu,
+       logEvent: () => FF,
+       setAnalyticsCollectionEnabled: () => UF,
+       setConsent: () => tF,
+       setCurrentScreen: () => wu,
+       setDefaultEventParameters: () => uF,
+       setUserId: () => Vu,
+       setUserProperties: () => Du,
+       settings: () => lu
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L145-L800` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L20-L41) · [Before (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L145-L800)

```diff
-     const qU = -2147483648,
-       RU = 12,
-       DU = 12,
-       VU = 4095,
-       kU = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       MU = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (640 more removed lines; see GitHub link above)
+     var tU = FU(44288),
+       aU = FU(44307),
+       gU = FU(44299),
+       pU = FU(44296);
+     let nU, NU;
+     const dU = new WeakMap,
+       AU = new WeakMap,
+       oU = new WeakMap,
+       WU = new WeakMap,
+       KU = new WeakMap;
+     let xU = {
+       get(UU, uU, FU) {
+         if (UU instanceof IDBTransaction) {
+           if ("done" === uU) return AU.get(UU);
+           if ("objectStoreNames" === uU) return UU.objectStoreNames || oU.get(UU);
+           if ("store" === uU) return FU.objectStoreNames[1] ? void 0 : FU.objectStore(FU.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L802-L856` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L43-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L43-L53) · [Before (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L802-L856)

```diff
-     function ny(UU, oU, yU, qU, RU) {
-       var DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU;
-       switch (UU) {
-         case 32:
-           return 4 === qU && (null === (DU = RU.tickEnd) || void 0 === DU || DU.call(RU, wo.NT(oU, yU)), !0);
-         case 33:
-           return 12 === qU && (null === (VU = RU.entitySpawned) || void 0 === VU || VU.call(RU, Ko.serverId(oU, yU), Ko.index(oU, yU), Ko.kind(oU, yU)), !0);
-         case 34:
-           return 12 === qU && (null === (kU = RU.entityDespawned) || void 0 === kU || kU.call(RU, Ko.serverId(oU, yU), Ko.index(oU, yU), Ko.kind(oU, yU)), !0);
-         case 39:
-           return !(qU < 20) && (null === (MU = RU.changeBlockFail) || void 0 === MU || MU.call(RU, Fo.pos(oU, yU, 0), Fo.pos(oU, yU, 1), Fo.pos(oU, yU, 2), Fo.actual(oU, yU), Fo.dataLen(oU, yU), yU + 20, qU - 20), !0);
-         case 46:
-           return 0 === qU && (null === (ZU = RU.changeBlockFailEnd) || void 0 === ZU || ZU.call(RU), !0);
-         case 48:
-           return 20 === qU && (null === (nU = RU.inventoryEvent) || void 0 === nU || nU.call(RU, eo.what(oU, yU), eo.value(oU, yU), eo.pos(oU, yU, 0), eo.pos(oU, yU, 1), eo.pos(oU, yU, 2), eo.block(oU, yU)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function LU(UU) {
+       return UU !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (NU || (NU = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(UU) ? function() {
+         for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
+         return UU.apply(qU(this), FU), bU(dU.get(this))
+       } : function() {
+         for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
+         return bU(UU.apply(qU(this), FU))
+       } : function(uU) {
+         for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
+         const gU = UU.call(qU(this), uU, ...tU);
+         return oU.set(gU, uU.sort ? uU.sort() : [uU]), bU(gU)
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L916` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L58-L74) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L916)

```diff
-       return hy.buffer !== UU.buffer && (hy = new Uint8Array(UU.buffer)), hy
+       return "function" === typeof UU ? LU(UU) : (UU instanceof IDBTransaction && function(UU) {
+         if (AU.has(UU)) return;
+         const uU = new Promise(((uU, FU) => {
+           const tU = () => {
+               UU.removeEventListener("complete", aU), UU.removeEventListener("error", gU), UU.removeEventListener("abort", gU)
+             },
+             aU = () => {
+               uU(), tU()
+             },
+             gU = () => {
+               FU(UU.error || new DOMException("AbortError", "AbortError")), tU()
+             };
+           UU.addEventListener("complete", aU), UU.addEventListener("error", gU), UU.addEventListener("abort", gU)
+         }));
+         AU.set(UU, uU)
+       }(UU), uU = UU, (nU || (nU = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((UU => uU instanceof UU)) ? new Proxy(UU, xU) : UU);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L919-L922` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L77-L97) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L919-L922)

```diff
-     function py(UU, oU, yU) {
-       const qU = UU.OT(66, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint8(qU + 0, yU), !0
+     function bU(UU) {
+       if (UU instanceof IDBRequest) return function(UU) {
+         const uU = new Promise(((uU, FU) => {
+           const tU = () => {
+               UU.removeEventListener("success", aU), UU.removeEventListener("error", gU)
+             },
+             aU = () => {
+               uU(bU(UU.result)), tU()
+             },
+             gU = () => {
+               FU(UU.error), tU()
+             };
+           UU.addEventListener("success", aU), UU.addEventListener("error", gU)
+         }));
+         return uU.then((uU => {
+           uU instanceof IDBCursor && dU.set(uU, UU)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L925-L928` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L104-L117) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L925-L928)

```diff
-     function my(UU, oU, yU) {
-       const qU = UU.OT(67, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function sU(UU, uU) {
+       if (!(UU instanceof IDBDatabase) || uU in UU || "string" !== typeof uU) return;
+       if (iU.get(uU)) return iU.get(uU);
+       const FU = uU.replace(/FromIndex$/, ""),
+         tU = uU !== FU,
+         aU = vU.includes(FU);
+       if (!(FU in (tU ? IDBIndex : IDBObjectStore).prototype) || !aU && !CU.includes(FU)) return;
+       const gU = async function(UU) {
+         const uU = this.transaction(UU, aU ? "readwrite" : "readonly");
+         let gU = uU.store;
+         for (var pU = arguments.length, nU = new Array(pU > 1 ? pU - 1 : 0), NU = 1; NU < pU; NU++) nU[NU - 1] = arguments[NU];
+         return tU && (gU = gU.index(nU.shift())), (await Promise.all([gU[FU](...nU), aU && uU.done]))[0]
+       };
+       return iU.set(uU, gU), gU
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L931-L934` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L140-L141) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L931-L934)

```diff
-     function Cy(UU, oU, yU) {
-       const qU = UU.OT(68, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint8(qU + 0, yU), !0
+     function SU(UU) {
+       return UU instanceof gU.k && UU.code.includes("request-failed")
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L937-L941` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L144-L148) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L937-L941)

```diff
-     function wy(UU, oU, yU, qU) {
-       const RU = UU.OT(69, oU, 4 + qU.length);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setUint8(RU + 0, yU), Py(DU).set(qU, DU.byteOffset + RU + 4), !0
+     function ZU(UU) {
+       let {
+         projectId: uU
+       } = UU;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${uU}/installations`
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L944-L948` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L151-L158) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L944-L948)

```diff
-     function Ky(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(128, oU, 4 + RU.length);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setUint8(DU + 0, yU), VU.setUint16(DU + 2, qU, !0), Py(VU).set(RU, VU.byteOffset + DU + 4), !0
+     function jU(UU) {
+       return {
+         token: UU.token,
+         requestStatus: 2,
+         expiresIn: (uU = UU.expiresIn, Number(uU.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var uU
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L950-L954` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L160-L167) · [Before (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L950-L954)

```diff
- 
-     function Fy(UU, oU, yU) {
-       const qU = UU.OT(131, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setInt32(qU + 0, yU, !0), !0
+     async function QU(UU, uU) {
+       const FU = (await uU.json()).error;
+       return JU.create("request-failed", {
+         requestName: UU,
+         serverCode: FU.code,
+         serverMessage: FU.message,
+         serverStatus: FU.status
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L957-L960` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L170-L178) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L957-L960)

```diff
-     function ey(UU, oU, yU) {
-       const qU = UU.OT(132, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function rU(UU) {
+       let {
+         apiKey: uU
+       } = UU;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": uU
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L963-L966` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L181-L188) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L963-L966)

```diff
-     function ly(UU, oU, yU) {
-       const qU = UU.OT(133, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function IU(UU, uU) {
+       let {
+         refreshToken: FU
+       } = uU;
+       const tU = rU(UU);
+       return tU.append("Authorization", function(UU) {
+         return `${yU} ${UU}`
+       }(FU)), tU
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L968-L972` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L190-L192) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L968-L972)

```diff
- 
-     function sy(UU, oU, yU) {
-       const qU = UU.OT(144, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint8(qU + 0, yU), !0
+     async function kU(UU) {
+       const uU = await UU();
+       return uU.status >= 500 && uU.status < 600 ? UU() : uU
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L975-L979` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L195-L198) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L975-L979)

```diff
-     function ry(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(145, oU, 12);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setInt32(DU + 0, yU, !0), VU.setInt32(DU + 4, qU, !0), VU.setInt32(DU + 8, RU, !0), !0
+     function BU(UU) {
+       return new Promise((uU => {
+         setTimeout(uU, UU)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L982-L986` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L202-L214) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L982-L986)

```diff
-     function ay(UU, oU, yU, qU) {
-       const RU = UU.OT(256, oU, 4 + qU.length);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setUint16(RU + 0, yU, !0), Py(DU).set(qU, DU.byteOffset + RU + 4), !0
+     function XU() {
+       try {
+         const UU = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(UU), UU[0] = 112 + UU[0] % 16;
+         const uU = function(UU) {
+           const uU = (FU = UU, btoa(String.fromCharCode(...FU)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var FU;
+           return uU.substr(0, 22)
+         }(UU);
+         return MU.test(uU) ? uU : ""
+       } catch (UU) {
+         return ""
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L989-L992` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L217-L218) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L989-L992)

```diff
-     function Oy(UU, oU, yU) {
-       const qU = UU.OT(258, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint8(qU + 0, yU), !0
+     function RU(UU) {
+       return `${UU.appName}!${UU.appId}`
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L995-L1002` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L222-L232) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L995-L1002)

```diff
-     function Jy(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-       const ZU = UU.OT(320, oU, 48 + MU.length);
-       if (ZU < 0) return !1;
-       const nU = UU.view;
-       nU.setUint32(ZU + 0, yU, !0), nU.setUint16(ZU + 4, qU, !0), nU.setUint16(ZU + 6, RU, !0), nU.setUint32(ZU + 8, DU, !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat64(ZU + 12 + 8 * TU, VU[TU], !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat32(ZU + 36 + 4 * TU, kU[TU], !0);
-       return Py(nU).set(MU, nU.byteOffset + ZU + 48), !0
+     function lU(UU, uU) {
+       const FU = RU(UU);
+       OU(FU, uU),
+         function(UU, uU) {
+           const FU = HU();
+           FU && FU.postMessage({
+             key: UU,
+             fid: uU
+           });
+           mU()
+         }(FU, uU)
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1005-L1012` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L235-L238) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1005-L1012)

```diff
-     function Gy(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-       const ZU = UU.OT(321, oU, 48 + MU.length);
-       if (ZU < 0) return !1;
-       const nU = UU.view;
-       nU.setUint32(ZU + 0, yU, !0), nU.setInt32(ZU + 4, qU, !0), nU.setUint16(ZU + 8, RU, !0), nU.setUint16(ZU + 10, DU, !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat64(ZU + 12 + 8 * TU, VU[TU], !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat32(ZU + 36 + 4 * TU, kU[TU], !0);
-       return Py(nU).set(MU, nU.byteOffset + ZU + 48), !0
+     function OU(UU, uU) {
+       const FU = fU.get(UU);
+       if (FU)
+         for (const tU of FU) tU(uU)
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1015-L1022` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L242-L245) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1015-L1022)

```diff
-     function Yy(UU, oU, yU, qU, RU, DU, VU) {
-       const kU = UU.OT(322, oU, 44 + VU.length);
-       if (kU < 0) return !1;
-       const MU = UU.view;
-       MU.setUint32(kU + 0, yU, !0), MU.setUint32(kU + 4, qU, !0);
-       for (let ZU = 0; ZU < 3; ZU++) MU.setFloat64(kU + 8 + 8 * ZU, RU[ZU], !0);
-       for (let ZU = 0; ZU < 3; ZU++) MU.setFloat32(kU + 32 + 4 * ZU, DU[ZU], !0);
-       return Py(MU).set(VU, MU.byteOffset + kU + 44), !0
+     function HU() {
+       return !TU && "BroadcastChannel" in self && (TU = new BroadcastChannel("[Firebase] FID Change"), TU.onmessage = UU => {
+         OU(UU.data.key, UU.data.fid)
+       }), TU
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1025-L1028` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L248-L249) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1025-L1028)

```diff
-     function Qy(UU, oU, yU) {
-       const qU = UU.OT(323, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function mU() {
+       0 === fU.size && TU && (TU.close(), TU = null)
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1031-L1037` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L254-L273) · [Before (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1031-L1037)

```diff
-     function Ay(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(324, oU, 32 + DU.length);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       kU.setUint32(VU + 0, yU, !0), kU.setUint32(VU + 4, qU, !0);
-       for (let MU = 0; MU < 3; MU++) kU.setFloat64(VU + 8 + 8 * MU, RU[MU], !0);
-       return Py(kU).set(DU, kU.byteOffset + VU + 32), !0
+     function VU() {
+       return YU || (YU = function(UU, uU) {
+         let {
+           blocked: FU,
+           upgrade: tU,
+           blocking: aU,
+           terminated: gU
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const pU = indexedDB.open(UU, uU),
+           nU = bU(pU);
+         return tU && pU.addEventListener("upgradeneeded", (UU => {
+           tU(bU(pU.result), UU.oldVersion, UU.newVersion, bU(pU.transaction))
+         })), FU && pU.addEventListener("blocked", (() => FU())), nU.then((UU => {
+           gU && UU.addEventListener("close", (() => gU())), aU && UU.addEventListener("versionchange", (() => aU()))
+         })).catch((() => {})), nU
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1039-L1041` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L275-L280) · [Before (L1039-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1039-L1041)

```diff
- 
-     function Hy(UU, oU) {
-       return !(UU.OT(325, oU, 0) < 0)
+     async function DU(UU, uU) {
+       const FU = RU(UU),
+         tU = (await VU()).transaction(wU, "readwrite"),
+         aU = tU.objectStore(wU),
+         gU = await aU.get(FU);
+       return await aU.put(uU, FU), await tU.done, gU && gU.fid === uU.fid || lU(UU, uU.fid), uU
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1043-L1048` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L282-L285) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1043-L1048)

```diff
- 
-     function by(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(384, oU, 16);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       return kU.setUint32(VU + 0, yU, !0), kU.setUint32(VU + 4, qU, !0), kU.setFloat32(VU + 8, RU, !0), kU.setFloat32(VU + 12, DU, !0), !0
+     async function Uu(UU) {
+       const uU = RU(UU),
+         FU = (await VU()).transaction(wU, "readwrite");
+       await FU.objectStore(wU).delete(uU), await FU.done
```

#### 24. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1050-L1057` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L287-L293) · [Before (L1050-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1050-L1057)

```diff
- 
-     function xy(UU, oU, yU, qU, RU, DU, VU) {
-       const kU = UU.OT(385, oU, 36 + VU.length);
-       if (kU < 0) return !1;
-       const MU = UU.view;
-       MU.setUint32(kU + 0, yU, !0), MU.setUint32(kU + 4, qU, !0);
-       for (let ZU = 0; ZU < 3; ZU++) MU.setFloat64(kU + 8 + 8 * ZU, RU[ZU], !0);
-       return MU.setUint32(kU + 32, DU, !0), Py(MU).set(VU, MU.byteOffset + kU + 36), !0
+     async function uu(UU, uU) {
+       const FU = RU(UU),
+         tU = (await VU()).transaction(wU, "readwrite"),
+         aU = tU.objectStore(wU),
+         gU = await aU.get(FU),
+         pU = uU(gU);
+       return void 0 === pU ? await aU.delete(FU) : await aU.put(pU, FU), await tU.done, !pU || gU && gU.fid === pU.fid || lU(UU, pU.fid), pU
```

#### 25. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1059-L1067` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L295-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L295-L386) · [Before (L1059-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1059-L1067)

```diff
- 
-     function Ny(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-       const ZU = UU.OT(386, oU, 56 + MU.length);
-       if (ZU < 0) return !1;
-       const nU = UU.view;
-       nU.setUint32(ZU + 0, yU, !0), nU.setUint8(ZU + 4, qU);
-       for (let TU = 0; TU < 4; TU++) nU.setFloat32(ZU + 8 + 4 * TU, RU[TU], !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat64(ZU + 24 + 8 * TU, DU[TU], !0);
-       return nU.setUint32(ZU + 48, VU, !0), nU.setUint32(ZU + 52, kU, !0), Py(nU).set(MU, nU.byteOffset + ZU + 56), !0
+     async function Fu(UU) {
+       let uU;
+       const FU = await uu(UU.appConfig, (FU => {
+         const tU = function(UU) {
+             const uU = UU || {
+               fid: XU(),
+               registrationStatus: 0
+             };
+             return gu(uU)
+           }(FU),
+           aU = function(UU, uU) {
+             if (0 === uU.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: uU,
+                   registrationPromise: Promise.reject(JU.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1069-L1079` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L388-L398) · [Before (L1069-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1069-L1079)

```diff
- 
-     function zy(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-       const ZU = UU.OT(387, oU, 56);
-       if (ZU < 0) return !1;
-       const nU = UU.view;
-       nU.setUint32(ZU + 0, yU, !0), nU.setUint16(ZU + 4, qU, !0), nU.setUint8(ZU + 6, RU);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat64(ZU + 8 + 8 * TU, DU[TU], !0);
-       for (let TU = 0; TU < 2; TU++) nU.setFloat32(ZU + 32 + 4 * TU, VU[TU], !0);
-       nU.setFloat32(ZU + 40, kU, !0);
-       for (let TU = 0; TU < 3; TU++) nU.setFloat32(ZU + 44 + 4 * TU, MU[TU], !0);
-       return !0
+     async function tu(UU) {
+       let uU = await au(UU.appConfig);
+       for (; 1 === uU.registrationStatus;) await BU(100), uU = await au(UU.appConfig);
+       if (0 === uU.registrationStatus) {
+         const {
+           installationEntry: uU,
+           registrationPromise: FU
+         } = await Fu(UU);
+         return FU || uU
+       }
+       return uU
```

#### 27. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1082-L1085` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L401-L405) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1082-L1085)

```diff
-     function vy(UU, oU, yU) {
-       const qU = UU.OT(388, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function au(UU) {
+       return uu(UU, (UU => {
+         if (!UU) throw JU.create("installation-not-found");
+         return gu(UU)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1088-L1092` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L408-L413) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1088-L1092)

```diff
-     function ty(UU, oU, yU, qU) {
-       const RU = UU.OT(389, oU, 8);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setInt32(RU + 0, yU, !0), DU.setFloat32(RU + 4, qU, !0), !0
+     function gu(UU) {
+       return 1 === (uU = UU).registrationStatus && uU.registrationTime + hU < Date.now() ? {
+         fid: UU.fid,
+         registrationStatus: 0
+       } : UU;
+       var uU
```

#### 29. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1094-L1099` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L415-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L415-L449) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1094-L1099)

```diff
- 
-     function gy(UU, oU, yU, qU) {
-       const RU = UU.OT(390, oU, 8);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setInt32(RU + 0, yU, !0), DU.setFloat32(RU + 4, qU, !0), !0
+     async function pu(UU, uU) {
+       let {
+         appConfig: FU,
+         heartbeatServiceProvider: tU
+       } = UU;
+       const aU = function(UU, uU) {
+           let {
+             fid: FU
+           } = uU;
+           return `${ZU(UU)}/${FU}/authTokens:generate`
+         }(FU, uU),
+         gU = IU(FU, uU),
+         pU = tU.getImmediate({
+           optional: !0
+         });
+       if (pU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1101-L1106` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L451-L500) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1101-L1106)

```diff
- 
-     function Ly(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(391, oU, 12);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       return kU.setFloat32(VU + 0, yU, !0), kU.setFloat32(VU + 4, qU, !0), kU.setUint8(VU + 8, RU), kU.setUint8(VU + 9, DU), !0
+     async function nu(UU) {
+       let uU, FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const tU = await uu(UU.appConfig, (tU => {
+         if (!du(tU)) throw JU.create("not-registered");
+         const aU = tU.authToken;
+         if (!FU && function(UU) {
+             return 2 === UU.requestStatus && ! function(UU) {
+               const uU = Date.now();
+               return uU < UU.creationTime || UU.creationTime + UU.expiresIn < uU + cU
+             }(UU)
+           }(aU)) return tU;
+         if (1 === aU.requestStatus) return uU = async function(UU, uU) {
+           let FU = await Nu(UU.appConfig);
+           for (; 1 === FU.authToken.requestStatus;) await BU(100), FU = await Nu(UU.appConfig);
+           const tU = FU.authToken;
+           return 0 === tU.requestStatus ? nu(UU, uU) : tU
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1109-L1112` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L503-L513) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1109-L1112)

```diff
-     function Iy(UU, oU, yU) {
-       const qU = UU.OT(392, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function Nu(UU) {
+       return uu(UU, (UU => {
+         if (!du(UU)) throw JU.create("not-registered");
+         const uU = UU.authToken;
+         return 1 === (FU = uU).requestStatus && FU.requestTime + hU < Date.now() ? Object.assign(Object.assign({}, UU), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : UU;
+         var FU
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1115-L1119` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L516-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L516-L528) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1115-L1119)

```diff
-     function By(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(393, oU, 12);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setUint32(DU + 0, yU, !0), VU.setUint16(DU + 4, qU, !0), VU.setFloat32(DU + 8, RU, !0), !0
+     function du(UU) {
+       return void 0 !== UU && 2 === UU.registrationStatus
+     }
+     async function Au(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const FU = UU;
+       await async function(UU) {
+         const {
+           registrationPromise: uU
+         } = await Fu(UU);
+         uU && await uU
+       }(FU);
+       return (await nu(FU, uU)).token
```

#### 33. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1122-L1130` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L531-L534) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1122-L1130)

```diff
-     function jy(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU) {
-       const hU = UU.OT(394, oU, 56 + TU.length);
-       if (hU < 0) return !1;
-       const PU = UU.view;
-       PU.setUint32(hU + 0, yU, !0), PU.setUint16(hU + 4, qU, !0), PU.setUint8(hU + 6, RU), PU.setUint8(hU + 7, DU);
-       for (let pU = 0; pU < 3; pU++) PU.setFloat64(hU + 8 + 8 * pU, VU[pU], !0);
-       PU.setFloat32(hU + 32, kU, !0), PU.setInt32(hU + 36, MU, !0);
-       for (let pU = 0; pU < 3; pU++) PU.setFloat32(hU + 40 + 4 * pU, ZU[pU], !0);
-       return PU.setFloat32(hU + 52, nU, !0), Py(PU).set(TU, PU.byteOffset + hU + 56), !0
+     function ou(UU) {
+       return JU.create("missing-app-config-values", {
+         valueName: UU
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1133-L1136` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L594-L601) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1133-L1136)

```diff
-     function Sy(UU, oU, yU) {
-       const qU = UU.OT(398, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setUint32(qU + 0, yU, !0), !0
+     function vu(UU) {
+       if (!UU.startsWith(eu)) {
+         const uU = Cu.create("invalid-gtag-resource", {
+           gtagURL: UU
+         });
+         return bu.warn(uU.message), ""
+       }
+       return UU
```

#### 35. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1139-L1143` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L604-L605) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1139-L1143)

```diff
-     function dy(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(399, oU, 12);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setUint32(DU + 0, yU, !0), VU.setUint32(DU + 4, qU, !0), VU.setFloat32(DU + 8, RU, !0), !0
+     function iu(UU) {
+       return Promise.all(UU.map((UU => UU.catch((UU => UU)))))
```

#### 36. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1146-L1149` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L608-L617) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1146-L1149)

```diff
-     function uy(UU, oU, yU) {
-       const qU = UU.OT(448, oU, 4);
-       if (qU < 0) return !1;
-       return UU.view.setFloat32(qU + 0, yU, !0), !0
+     function su(UU, uU) {
+       const FU = function(UU, uU) {
+           let FU;
+           return window.trustedTypes && (FU = window.trustedTypes.createPolicy(UU, uU)), FU
+         }("firebase-js-sdk-policy", {
+           createScriptURL: vu
+         }),
+         tU = document.createElement("script"),
+         aU = `${eu}?l=${UU}&id=${uU}`;
+       tU.src = FU ? null === FU || void 0 === FU ? void 0 : FU.createScriptURL(aU) : aU, tU.async = !0, document.head.appendChild(tU)
```

#### 37. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1153-L1157` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L621-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L621-L676) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1153-L1157)

```diff
-       const RU = UU.OT(450, oU, 12);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       for (let VU = 0; VU < 2; VU++) DU.setFloat32(RU + 0 + 4 * VU, yU[VU], !0);
-       return DU.setUint8(RU + 8, qU), !0
+       return async function(aU) {
+         try {
+           for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
+           if ("event" === aU) {
+             const [tU, aU] = pU;
+             await async function(UU, uU, FU, tU, aU) {
+               try {
+                 let gU = [];
+                 if (aU && aU.send_to) {
+                   let UU = aU.send_to;
+                   Array.isArray(UU) || (UU = [UU]);
+                   const tU = await iu(FU);
+                   for (const FU of UU) {
+                     const UU = tU.find((UU => UU.measurementId === FU)),
+                       aU = UU && uU[UU.appId];
+                     if (!aU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1160-L1164` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L695-L699) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1160-L1164)

```diff
-     function Ey(UU, oU, yU, qU) {
-       const RU = UU.OT(452, oU, 8);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setFloat32(RU + 0, yU, !0), DU.setUint8(RU + 4, qU), !0
+     function hu(UU) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": UU
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1167-L1171` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L818-L819) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1167-L1171)

```diff
-     function Wy(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(454, oU, 4);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setUint8(DU + 0, yU), VU.setUint8(DU + 1, qU), VU.setUint8(DU + 2, RU), !0
+     function Su(UU) {
+       Ju = UU
```

#### 40. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1174-L1179` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L822-L823) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1174-L1179)

```diff
-     function cy(UU, oU, yU, qU) {
-       const RU = UU.OT(455, oU, 40);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       for (let VU = 0; VU < 9; VU++) DU.setInt32(RU + 0 + 4 * VU, yU[VU], !0);
-       return DU.setUint32(RU + 36, qU, !0), !0
+     function Zu(UU) {
+       zu = UU
```

#### 41. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1182-L1186` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L868-L870) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1182-L1186)

```diff
-     function iy(UU, oU, yU, qU) {
-       const RU = UU.OT(456, oU, 8);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setFloat32(RU + 0, yU, !0), DU.setUint8(RU + 4, qU), !0
+     function lu(UU) {
+       if (fu) throw Cu.create("already-initialized");
+       UU.dataLayerName && (Xu = UU.dataLayerName), UU.gtagName && (Ru = UU.gtagName)
```

#### 42. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1189-L1195` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L873-L914) · [Before (L1189-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1189-L1195)

```diff
-     function fy(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(457, oU, 16);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       for (let kU = 0; kU < 3; kU++) VU.setInt32(DU + 0 + 4 * kU, yU[kU], !0);
-       for (let kU = 0; kU < 3; kU++) VU.setInt8(DU + 12 + 1 * kU, qU[kU]);
-       return VU.setUint8(DU + 15, RU), !0
+     function Ou(UU, uU, FU) {
+       ! function() {
+         const UU = [];
+         if ((0, gU.R)() && UU.push("This is a browser extension environment."), (0, gU.o)() || UU.push("Cookies are not available."), UU.length > 0) {
+           const uU = UU.map(((UU, uU) => `(${uU+1}) ${UU}`)).join(" "),
+             FU = Cu.create("invalid-analytics-context", {
+               errorInfo: uU
+             });
+           bu.warn(FU.message)
+         }
+       }();
+       const tU = UU.options.appId;
+       if (!tU) throw Cu.create("no-app-id");
+       if (!UU.options.apiKey) {
+         if (!UU.options.measurementId) throw Cu.create("no-api-key");
+         bu.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${UU.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1198-L1203` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L917-L921) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1198-L1203)

```diff
-     function Uq(UU, oU, yU, qU) {
-       const RU = UU.OT(458, oU, 16);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       for (let VU = 0; VU < 3; VU++) DU.setFloat32(RU + 0 + 4 * VU, yU[VU], !0);
-       return DU.setFloat32(RU + 12, qU, !0), !0
+     function Tu() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.L)();
+       UU = (0, gU.P)(UU);
+       const uU = (0, tU.w)(UU, Lu);
+       return uU.isInitialized() ? uU.getImmediate() : Hu(UU)
```

#### 44. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1206-L1210` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L924-L944) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1206-L1210)

```diff
-     function oq(UU, oU, yU, qU) {
-       const RU = UU.OT(530, oU, 4 + qU.length);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setUint8(RU + 0, yU), Py(DU).set(qU, DU.byteOffset + RU + 4), !0
+     function Hu(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FU = (0, tU.w)(UU, Lu);
+       if (FU.isInitialized()) {
+         const UU = FU.getImmediate();
+         if ((0, gU.D)(uU, FU.getOptions())) return UU;
+         throw Cu.create("already-initialized")
+       }
+       return FU.initialize({
+         options: uU
+       })
+     }
+     async function mu() {
+       if ((0, gU.R)()) return !1;
+       if (!(0, gU.o)()) return !1;
+       if (!(0, gU.Y)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1213-L1217` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L947-L966) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1213-L1217)

```diff
-     function yq(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(531, oU, 12 + DU.length);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       return kU.setFloat32(VU + 0, yU, !0), kU.setFloat32(VU + 4, qU, !0), kU.setUint32(VU + 8, RU, !0), Py(kU).set(DU, kU.byteOffset + VU + 12), !0
+     function wu(UU, uU, FU) {
+       UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
+         if (tU && tU.global) return UU("set", {
+           screen_name: FU
+         }), Promise.resolve();
+         UU("config", await uU, {
+           update: !0,
+           screen_name: FU
+         })
+       }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
+     }
+     async function Yu(UU) {
+       return UU = (0, gU.P)(UU), async function(UU, uU) {
+         const FU = await uU;
+         return new Promise(((uU, tU) => {
+           UU("get", FU, "client_id", (UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1220-L1224` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L969-L978) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1220-L1224)

```diff
-     function qq(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(532, oU, 12 + DU.length);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       return kU.setInt32(VU + 0, yU, !0), kU.setInt32(VU + 4, qU, !0), kU.setUint32(VU + 8, RU, !0), Py(kU).set(DU, kU.byteOffset + VU + 12), !0
+     function Vu(UU, uU, FU) {
+       UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
+         if (tU && tU.global) return UU("set", {
+           user_id: FU
+         }), Promise.resolve();
+         UU("config", await uU, {
+           update: !0,
+           user_id: FU
+         })
+       }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
```

#### 47. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1227-L1231` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L981-L992) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1227-L1231)

```diff
-     function Rq(UU, oU, yU, qU, RU) {
-       const DU = UU.OT(533, oU, 8 + RU.length);
-       if (DU < 0) return !1;
-       const VU = UU.view;
-       return VU.setInt32(DU + 0, yU, !0), VU.setInt32(DU + 4, qU, !0), Py(VU).set(RU, VU.byteOffset + DU + 8), !0
+     function Du(UU, uU, FU) {
+       UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
+         if (tU && tU.global) {
+           const uU = {};
+           for (const UU of Object.keys(FU)) uU[`user_properties.${UU}`] = FU[UU];
+           return UU("set", uU), Promise.resolve()
+         }
+         UU("config", await uU, {
+           update: !0,
+           user_properties: FU
+         })
+       }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
```

#### 48. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1235` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L996-L999) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1235)

```diff
-       return !(UU.OT(576, oU, 0) < 0)
+       UU = (0, gU.P)(UU), async function(UU, uU) {
+         const FU = await UU;
+         window[`ga-disable-${FU}`] = !uU
+       }(ru[UU.app.options.appId], uU).catch((UU => bu.error(UU)))
```

#### 49. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1238-L1245` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L1002-L1003) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1238-L1245)

```diff
-     function Vq(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.OT(577, oU, 36 + DU.length);
-       if (VU < 0) return !1;
-       const kU = UU.view;
-       kU.setUint8(VU + 0, yU);
-       for (let MU = 0; MU < 16; MU++) kU.setUint8(VU + 4 + 1 * MU, qU[MU]);
-       for (let MU = 0; MU < 16; MU++) kU.setUint8(VU + 20 + 1 * MU, RU[MU]);
-       return Py(kU).set(DU, kU.byteOffset + VU + 36), !0
+     function uF(UU) {
+       Mu ? Mu("set", UU) : Zu(UU)
```

#### 50. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1249-L1252` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L1007-L1015) · [Before (L1249-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1249-L1252)

```diff
-       const RU = UU.OT(578, oU, 4 + qU.length);
-       if (RU < 0) return !1;
-       const DU = UU.view;
-       return DU.setUint8(RU + 0, yU), Py(DU).set(qU, DU.byteOffset + RU + 4), !0
+       UU = (0, gU.P)(UU), async function(UU, uU, FU, tU, aU) {
+         if (aU && aU.global) UU("event", FU, tU);
+         else {
+           const aU = await uU;
+           UU("event", FU, Object.assign(Object.assign({}, tU), {
+             send_to: aU
+           }))
+         }
+       }(Mu, ru[UU.app.options.appId], uU, FU, tU).catch((UU => bu.error(UU)))
```

#### 51. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1255-L1259` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L1018-L1019) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1255-L1259)

```diff
-     function Mq(UU, oU, yU, qU, RU, DU, VU, kU) {
-       const MU = UU.OT(579, oU, 36);
-       if (MU < 0) return !1;
-       const ZU = UU.view;
-       return ZU.setFloat64(MU + 0, yU, !0), ZU.setFloat64(MU + 8, qU, !0), ZU.setFloat64(MU + 16, RU, !0), ZU.setFloat64(MU + 24, DU, !0), ZU.setUint16(MU + 32, VU, !0), ZU.setUint8(MU + 34, kU), !0
+     function tF(UU) {
+       Mu ? Mu("consent", "update", UU) : Su(UU)
```

#### 52. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1261-L1267` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L1021-L1037) · [Before (L1261-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1261-L1267)

```diff
-     class Zq {
-       constructor(UU, oU) {
-         this.core = UU, this.afterCall = oU
-       }
-       canModify(UU, oU, yU) {
-         const qU = this.core.RkU(UU, oU, yU);
-         return this.afterCall(), qU
+     const aF = "@firebase/analytics",
+       gF = "0.10.0";
+     (0, tU.y)(new pU.i(Lu, ((UU, uU) => {
+       let {
+         options: FU
+       } = uU;
+       return Ou(UU.getProvider("app").getImmediate(), UU.getProvider("installations-internal").getImmediate(), FU)
+     }), "PUBLIC")), (0, tU.y)(new pU.i("analytics-internal", (function(UU) {
+       try {
+         const uU = UU.getProvider(Lu).getImmediate();
+         return {
+           logEvent: (UU, FU, tU) => FF(uU, UU, FU, tU)
+         }
+       } catch (uU) {
+         throw Cu.create("interop-component-reg-failed", {
+           reason: uU
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1269-L1409` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/332.js#L1039) · [Before (L1269-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/332.js#L1269-L1409)

```diff
-       terrainBlocked(UU, oU, yU, qU, RU) {
-         const DU = this.core.sMU(UU, oU, yU, qU, RU);
-         return this.afterCall(), DU
-       }
-       ow(UU, oU, yU, qU) {
-         const RU = this.core.AP(UU, oU, yU, qU);
-         return this.afterCall(), RU
-       }
-       blockData(UU, oU, yU) {
-         const qU = this.core.okU(UU, oU, yU);
-         return this.afterCall(), qU
-       }
-       cameraSweep(UU, oU, yU, qU, RU, DU, VU) {
-         const kU = this.core.qkU(UU, oU, yU, qU, RU, DU, VU);
-         return this.afterCall(), kU
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, tU.W)(aF, gF), (0, tU.W)(aF, gF, "esm2017")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L37` → after: `L5-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/333.js#L5-L665) · [Before (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/333.js#L4-L37)

```diff
-   44266: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       AchievementsMenuBody: () => YU,
-       AchievementsTabLabel: () => rU,
-       AchievementsTabShown: () => JU,
-       default: () => aU
-     });
-     yU(39094);
-     var qU = yU(68),
-       RU = yU(390),
-       DU = yU(21),
-       VU = yU(1440),
-       kU = yU(1833),
-       MU = yU(44273),
-       ZU = yU(44314),
-       nU = yU(44322),
- ... (18 more removed lines; see GitHub link above)
+     44323: (UU, uU, FU) => {
+         FU.r(uU), FU.d(uU, {
+           ActionCodeOperation: () => WU,
+           ActionCodeURL: () => Yu,
+           AuthCredential: () => ku,
+           AuthErrorCodes: () => bU,
+           EmailAuthCredential: () => Ou,
+           EmailAuthProvider: () => Du,
+           FacebookAuthProvider: () => tF,
+           FactorId: () => NU,
+           GithubAuthProvider: () => gF,
+           GoogleAuthProvider: () => aF,
+           OAuthCredential: () => Hu,
+           OAuthProvider: () => FF,
+           OperationType: () => oU,
+           PhoneAuthCredential: () => wu,
+ ... (645 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L39-L44` → after: `L667-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L667-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/333.js#L667-L1543) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/333.js#L39-L44)

```diff
-             if ((null === (yU = wU) || void 0 === yU ? void 0 : yU.userContext) === UU && oU - wU.requestedAtMs < CU) return wU.response;
-             const qU = pU.b.makeSocialApiRequest("/social/get-friends-achievements", UU, {}),
-               RU = {
-                 userContext: UU,
-                 response: qU,
-                 requestedAtMs: oU
+             if (UU) {
+               const UU = this.errorBackoff;
+               return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), UU
+             } {
+               this.errorBackoff = 3e4;
+               const UU = (null !== (uU = this.user.stsTokenManager.expirationTime) && void 0 !== uU ? uU : 0) - Date.now() - 3e5;
+               return Math.max(0, UU)
+             }
+           }
+           schedule() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const uU = this.getInterval(UU);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), uU)
+ ... (861 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L46-L116` → after: `L1545-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1545-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/333.js#L1545-L2209) · [Before (L46-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/333.js#L46-L116)

```diff
-             return wU = RU, qU.catch((() => {
-               wU === RU && (wU = null)
-             })), qU
-           }(UU, Date.now()).then((UU => {
-             yU && null !== UU.achHeld && RU(UU)
-           })).catch((UU => {
-             console.error("Failed to load friends' achievements", UU)
-           })), () => {
-             yU = !1
-           }
-       }), [oU, UU]), yU
-     }
-     var FU = yU(44400),
-       eU = yU(39166),
-       lU = yU(44406),
-       sU = yU(1548);
- ... (55 more removed lines; see GitHub link above)
+               const tU = FU[2].split("@").pop() || "",
+                 aU = /^(\[[^\]]+\])(:|$)/.exec(tU);
+               if (aU) {
+                 const UU = aU[1];
+                 return {
+                   host: UU,
+                   port: Iu(tU.substr(UU.length + 1))
+                 }
+               } {
+                 const [UU, uU] = tU.split(":");
+                 return {
+                   host: UU,
+                   port: Iu(uU)
+                 }
+               }
+             }(uU),
+ ... (649 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L119-L214` → after: `L2383-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2383-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/333.js#L2383-L4026) · [Before (L119-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/333.js#L119-L214)

```diff
-         })
-       })
-     }
- 
-     function JU(UU) {
-       let {
-         children: oU
-       } = UU;
-       const {
-         hidden: yU
-       } = (0, ZU.g)(), {
-         openEverythingMenuName: VU
-       } = (0, DU.q)(["openEverythingMenuName"]), kU = !0 === yU && VU === RU.B;
-       return (0, qU.useEffect)((() => {
-         kU && DU.e.set({
-           openEverythingMenuName: RU.p.SETTINGS
- ... (80 more removed lines; see GitHub link above)
+         }
+         async function SF(UU, uU) {
+           await async function(UU, uU) {
+             return kU(UU, "POST", "/v1/accounts:update", IU(UU, uU))
+           }((0, tU.P)(UU), {
+             oobCode: uU
+           })
+         }
+         async function ZF(UU, uU) {
+           const FU = (0, tU.P)(UU),
+             aU = await Bu(FU, {
+               oobCode: uU
+             }),
+             gU = aU.requestType;
+           switch (hU(gU, FU, "internal-error"), gU) {
+             case "EMAIL_SIGNIN":
+ ... (1628 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   44281: (UU, oU, yU) => {
+   44372: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L7-L8` → after: `L79-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L79-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L79-L143) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L7-L8)

```diff
-       d: () => VU,
-       e: () => RU
+       cd: () => PU,
+       dc: () => YU,
+       de: () => Mu,
+       df: () => BF,
+       eb: () => Du,
+       ec: () => uu,
+       fb: () => mU,
+       fc: () => Lu,
+       ff: () => JF,
+       fg: () => wF,
+       g: () => pU,
+       gb: () => Yu,
+       gc: () => TU,
+       gd: () => pu,
+       ge: () => Uu,
+       gf: () => RF,
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10` → after: `L145-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L145-L800) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L10)

```diff
-     var qU = yU(39184);
+     const tU = -2147483648,
+       aU = 12,
+       gU = 12,
+       pU = 4095,
+       nU = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       NU = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (640 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L16` → after: `L802-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L802-L856) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L12-L16)

```diff
-     function RU(UU) {
-       const oU = new Map;
-       for (const qU of UU) {
-         var yU;
-         if (qU) oU.set(qU.currency, (null !== (yU = oU.get(qU.currency)) && void 0 !== yU ? yU : 0) + qU.amount)
+     function NF(UU, uU, FU, tU, aU) {
+       var gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU;
+       switch (UU) {
+         case 32:
+           return 4 === tU && (null === (gU = aU.tickEnd) || void 0 === gU || gU.call(aU, bu.Bo(uU, FU)), !0);
+         case 33:
+           return 12 === tU && (null === (pU = aU.entitySpawned) || void 0 === pU || pU.call(aU, qu.serverId(uU, FU), qu.index(uU, FU), qu.kind(uU, FU)), !0);
+         case 34:
+           return 12 === tU && (null === (nU = aU.entityDespawned) || void 0 === nU || nU.call(aU, qu.serverId(uU, FU), qu.index(uU, FU), qu.kind(uU, FU)), !0);
+         case 39:
+           return !(tU < 20) && (null === (NU = aU.changeBlockFail) || void 0 === NU || NU.call(aU, Cu.pos(uU, FU, 0), Cu.pos(uU, FU, 1), Cu.pos(uU, FU, 2), Cu.actual(uU, FU), Cu.dataLen(uU, FU), FU + 20, tU - 20), !0);
+         case 46:
+           return 0 === tU && (null === (dU = aU.changeBlockFailEnd) || void 0 === dU || dU.call(aU), !0);
+         case 48:
+           return 20 === tU && (null === (AU = aU.inventoryEvent) || void 0 === AU || AU.call(aU, vu.what(uU, FU), vu.value(uU, FU), vu.pos(uU, FU, 0), vu.pos(uU, FU, 1), vu.pos(uU, FU, 2), vu.block(uU, FU)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L28-L48` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L916) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L28-L48)

```diff
-       let oU = 0;
-       for (const yU of UU.achClaims) oU += yU.achXp;
-       return {
-         keys: UU.achClaims.map((UU => {
-           let {
-             achKey: oU
-           } = UU;
-           return oU
-         })),
-         xp: oU,
-         rewards: RU(UU.achClaims.map((UU => {
-           let {
-             achReward: oU
-           } = UU;
-           return oU && {
-             currency: oU.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return AF.buffer !== UU.buffer && (AF = new Uint8Array(UU.buffer)), AF
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L51-L58` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L919-L922) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L51-L58)

```diff
-     function VU(UU, oU) {
-       const yU = [UU.newLevel, oU.newLevel].filter((UU => null !== UU));
-       return {
-         keys: [...UU.keys, ...oU.keys],
-         xp: UU.xp + oU.xp,
-         rewards: RU([...UU.rewards, ...oU.rewards]),
-         newLevel: 0 === yU.length ? null : Math.max(...yU)
-       }
+     function WF(UU, uU, FU) {
+       const tU = UU.co(66, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint8(tU + 0, FU), !0
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L267-L350` → after: `L925-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L925-L928) · [Before (L267-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L267-L350)

```diff
-     function pU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.g;
-       const yU = {
-           ...(0, VU.f)(),
-           unlocks: {
-             ...UU.unlocks
-           },
-           claims: {
-             ...UU.claims
-           },
-           counters: {
-             ...UU.counters
-           }
-         },
-         qU = (0, kU.c)(oU, UU.releasedScopes),
-         RU = new hU(yU, oU, void 0, qU),
- ... (68 more removed lines; see GitHub link above)
+     function KF(UU, uU, FU) {
+       const tU = UU.co(67, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint32(tU + 0, FU, !0), !0
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L592` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L930-L934) · [Before (L352-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L352-L592)

```diff
-     class wU {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.g;
-         this.sender = UU, this.KT = oU, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new CU, this.backfills = new CU, this.claimed = new CU, this.announced = new Set, this.snapshot = this.buildSnapshot(KU())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }
-       }
-       onUnlock(UU) {
-         return this.unlocks.subscribe(UU)
-       }
- ... (225 more removed lines; see GitHub link above)
+ 
+     function xF(UU, uU, FU) {
+       const tU = UU.co(68, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint8(tU + 0, FU), !0
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L595-L646` → after: `L937-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L937-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L937-L942) · [Before (L595-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L595-L646)

```diff
-     function FU(UU) {
-       const oU = (0, qU.i)();
-       for (const yU in UU) oU[yU] = UU[yU];
-       return oU
-     }
-     const eU = new wU(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, mU.b.subscribe("connectedGameChanged", (() => {
-           (0, pU.d)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(UU) {
-         if (null === (0, pU.d)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, pU.d)().websocketUrl), this.queued.push(UU);
-         try {
-           this.flush()
- ... (36 more removed lines; see GitHub link above)
+     function LF(UU, uU, FU, tU) {
+       const aU = UU.co(69, uU, 4 + tU.length);
+       if (aU < 0) return !1;
+       const gU = UU.view;
+       return gU.setUint8(aU + 0, FU), oF(gU).set(tU, gU.byteOffset + aU + 4), !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L648-L649` → after: `L944-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L944-L948) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L648-L649)

```diff
-     function kU(UU) {
-       return (0, RU.c)() || qU.g.includes(UU)
+     function eF(UU, uU, FU, tU, aU) {
+       const gU = UU.co(128, uU, 4 + aU.length);
+       if (gU < 0) return !1;
+       const pU = UU.view;
+       return pU.setUint8(gU + 0, FU), pU.setUint16(gU + 2, tU, !0), oF(pU).set(aU, pU.byteOffset + gU + 4), !0
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L652-L654` → after: `L951-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L951-L954) · [Before (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L652-L654)

```diff
-     function MU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, RU.c)() || (0, qU.c)(UU, oU, yU)
+     function bF(UU, uU, FU) {
+       const tU = UU.co(131, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setInt32(tU + 0, FU, !0), !0
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L657-L658` → after: `L957-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L957-L960) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L657-L658)

```diff
-     function ZU(UU, oU) {
-       return oU === VU.cb || (0, DU.g)(oU) || ("all" === UU || UU.includes(oU)) && kU(oU)
+     function qF(UU, uU, FU) {
+       const tU = UU.co(132, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint32(tU + 0, FU, !0), !0
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L681-L682` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L963-L966) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L681-L682)

```diff
-     function MU(UU) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kU._)(UU)).reduce(((oU, yU) => oU + (0, kU.Z)(UU.achievements[yU])), 0)
+     function CF(UU, uU, FU) {
+       const tU = UU.co(133, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint32(tU + 0, FU, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L686-L689` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L970-L972) · [Before (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L686-L689)

```diff
-       return (0, kU._)(UU).filter((qU => {
-         const RU = UU.achievements[qU].progress;
-         return (null === RU || void 0 === RU ? void 0 : RU.counter) === oU && RU.target > yU
-       }))
+       const tU = UU.co(144, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint8(tU + 0, FU), !0
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L692-L699` → after: `L975-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L975-L979) · [Before (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L692-L699)

```diff
-     function nU(UU) {
-       const oU = oU => (0, RU.f)(UU.scope, oU),
-         yU = oU => (0, RU.f)(UU.scope, oU, "counter");
-       return Object.keys(UU.achievements).every(oU) && Object.keys(UU.counters).every(yU) ? UU : {
-         ...UU,
-         achievements: (0, qU.j)(UU.achievements, oU),
-         counters: (0, qU.j)(UU.counters, yU)
-       }
+     function iF(UU, uU, FU, tU, aU) {
+       const gU = UU.co(145, uU, 12);
+       if (gU < 0) return !1;
+       const pU = UU.view;
+       return pU.setInt32(gU + 0, FU, !0), pU.setInt32(gU + 4, tU, !0), pU.setInt32(gU + 8, aU, !0), !0
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L752-L765` → after: `L982-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L982-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/334.js#L982-L1038) · [Before (L752-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/334.js#L752-L765)

```diff
-     function pU(UU, oU) {
-       const yU = "all" === oU ? "*" : [...oU].sort().join(",");
-       let qU = hU.get(UU);
-       qU || (qU = new Map, hU.set(UU, qU));
-       let RU = qU.get(yU);
-       return RU || (qU.size >= PU && qU.clear(), RU = new TU(UU, oU), qU.set(yU, RU)), RU
-     }
-   },
-   44306: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU
-     });
-     var qU = yU(39140),
-       RU = yU(39110);
+     function sF(UU, uU, FU, tU) {
+       const aU = UU.co(256, uU, 4 + tU.length);
+       if (aU < 0) return !1;
+       const gU = UU.view;
+       return gU.setUint16(aU + 0, FU, !0), oF(gU).set(tU, gU.byteOffset + aU + 4), !0
+     }
+ 
+     function GF(UU, uU, FU) {
+       const tU = UU.co(258, uU, 4);
+       if (tU < 0) return !1;
+       return UU.view.setUint8(tU + 0, FU), !0
+     }
+ 
+     function PF(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+       const dU = UU.co(320, uU, 48 + NU.length);
+       if (dU < 0) return !1;
+ ... (41 more added lines; see GitHub link above)
```
