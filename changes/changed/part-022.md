# Changed — Bundle Modifications Report (Part 022 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `22 / 93` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L792-L795` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L301-L307) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L792-L795)

```diff
-         return CZ(ZZ)
-       },
-       SZ = ZZ => ZZ >> 1 & 63,
-       LZ = ZZ => {
+       }
+       async readPlayerPack() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== hh && this.ownAnnouncements.delete(hh)) return;
+         await this.ready;
+         const bh = this.ownChanges;
+         let Bh;
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L797-L937` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L309) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L797-L937)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [],
-             pZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               yZ = SZ(GZ[0]);
-             yZ === NZ.VPS_NUT ? fZ.push(GZ) : yZ === NZ.SPS_NUT ? QZ.push(GZ) : yZ === NZ.PPS_NUT ? aZ.push(GZ) : yZ !== NZ.PREFIX_SEI_NUT && yZ !== NZ.SUFFIX_SEI_NUT || pZ.push(GZ)
-           }
-           if (0 === QZ.length || 0 === aZ.length) return null;
-           const yZ = (ZZ => {
-             try {
-               const fZ = new gZ.e(uZ(ZZ));
-               fZ.skipBits(16), fZ.readBits(4);
-               const QZ = fZ.readBits(3),
-                 aZ = fZ.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           Bh = await this.host.store.getItem(Oh.d, !0)
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L939-L1022` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L311) · [Before (L939-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L939-L1022)

```diff
-           return GZ.b._error("Error building HEVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       eZ = (ZZ, fZ) => {
-         const QZ = ZZ.readBits(2),
-           aZ = ZZ.readBits(1),
-           sZ = ZZ.readBits(5);
-         let GZ = 0;
-         for (let gZ = 0; gZ < 32; gZ++) GZ = GZ << 1 | ZZ.readBits(1);
-         const pZ = new Uint8Array(6);
-         for (let gZ = 0; gZ < 6; gZ++) pZ[gZ] = ZZ.readBits(8);
-         const yZ = ZZ.readBits(8),
-           rZ = [],
-           NZ = [];
-         for (let gZ = 0; gZ < fZ; gZ++) rZ.push(ZZ.readBits(1)), NZ.push(ZZ.readBits(1));
-         if (fZ > 0)
- ... (68 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Vh)
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1024-L1065` → after: `L313-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L313-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L313-L365) · [Before (L1024-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1024-L1065)

```diff
-         return ZZ.readBits(1) && ZZ.readBits(1), ZZ.readBits(1) && (ZZ.readBits(3), pZ = ZZ.readBits(1), ZZ.readBits(1) && (QZ = ZZ.readBits(8), aZ = ZZ.readBits(8), GZ = ZZ.readBits(8))), ZZ.readBits(1) && ((0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), ZZ.readBits(1), ZZ.readBits(1), ZZ.read … [truncated]
-           pixelAspectRatio: rZ,
-           colourPrimaries: QZ,
-           transferCharacteristics: aZ,
-           matrixCoefficients: GZ,
-           fullRangeFlag: pZ,
-           minSpatialSegmentationIdc: yZ
-         }
-       },
-       tZ = (ZZ, fZ, QZ) => {
-         let aZ = !1,
-           GZ = !1,
-           pZ = !1;
-         fZ && (aZ = 1 === ZZ.readBits(1), GZ = 1 === ZZ.readBits(1), (aZ || GZ) && (pZ = 1 === ZZ.readBits(1), pZ && (ZZ.readBits(8), ZZ.readBits(5), ZZ.readBits(1), ZZ.readBits(5)), ZZ.readBits(4), ZZ.readBits(4), pZ && ZZ.readBits(4), ZZ.readBits(5), ZZ.readBits(5), ZZ.readBits … [truncated]
-         for (let yZ = 0; yZ <= QZ; yZ++) {
-           let fZ = !0;
- ... (26 more removed lines; see GitHub link above)
+         if (this.UH || this.ownChanges !== bh) return;
+         const xh = Xh(Bh);
+         (0, Wh.g)(xh, this.playerPack) || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
+           pack: xh,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.UH = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: hh,
+ ... (37 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1067-L1129` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L367) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1067-L1129)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = GZ >> 6 & 3,
-             yZ = GZ >> 5 & 1,
-             rZ = 31 & GZ,
-             NZ = fZ.getUint32(QZ, !1);
-           QZ += 4;
-           const gZ = ZZ.subarray(QZ, QZ + 6);
-           QZ += 6;
-           const IZ = fZ.getUint8(QZ++),
-             CZ = (15 & fZ.getUint8(QZ++)) << 8 | fZ.getUint8(QZ++),
-             KZ = 3 & fZ.getUint8(QZ++),
-             vZ = 3 & fZ.getUint8(QZ++),
-             uZ = 7 & fZ.getUint8(QZ++),
- ... (47 more removed lines; see GitHub link above)
+           xh = Xh(await this.host.fetchLatest(bh))
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1131-L1350` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L369) · [Before (L1131-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1131-L1350)

```diff
-           return GZ.b._error("Error deserializing HEVC Decoder Configuration Record:", fZ), null
-         }
-       };
-     var UZ;
-     ! function(ZZ) {
-       ZZ[ZZ.audAllowed = 0] = "audAllowed", ZZ[ZZ.beforeFirstVcl = 1] = "beforeFirstVcl", ZZ[ZZ.afterFirstVcl = 2] = "afterFirstVcl", ZZ[ZZ.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ZZ[ZZ.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(UZ || (UZ = {}));
-     const kZ = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (204 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${bh} didn't update to version ${Bh}`, kh)
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1352-L1359` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L371-L385) · [Before (L1352-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1352-L1359)

```diff
-       },
-       TZ = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
-       RZ = ZZ => {
-         const fZ = ZZ[0] >> 3,
-           QZ = 3 & ZZ[0];
-         let aZ;
-         return aZ = 0 === QZ ? 1 : 1 === QZ || 2 === QZ ? 2 : 63 & ZZ[1], {
-           durationInSamples: TZ[fZ] * aZ
+         null === xh || this.UH || this.playerPack !== hh || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
+           pack: xh,
+           gameSource: null
+         }, !1), await this.storePlayerPack(xh) && this.announce())
+       }
+       announce() {
+         const hh = (0, vh.e)();
+         null !== hh && this.ownAnnouncements.add(hh)
+       }
+       setOwn(hh) {
+         this.playerPack = hh;
+         for (const Bh of [...this.ownListeners]) try {
+           Bh()
+         } catch (bh) {
+           this.host.warn("a texture pack listener threw", bh)
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1361-L1389` → after: `L387-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L387-L398) · [Before (L1361-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1361-L1389)

```diff
-       },
-       mZ = ZZ => {
-         if (ZZ.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== ZZ[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...ZZ.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const fZ = ZZ.length,
-           QZ = new Uint8Array(fZ);
-         for (let gZ = 0; gZ < fZ; gZ++) QZ[gZ] = ZZ[fZ - 1 - gZ];
-         const aZ = new gZ.e(QZ);
-         let sZ = 0;
-         for (; aZ.getBitsLeft() > 97;)
-           if (1 === aZ.readBits(1)) {
-             sZ = aZ.pos;
-             break
-           } if (0 === sZ) throw new Error("Invalid Setup header: framing bit not found.");
-         let GZ = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(hh) {
+         try {
+           return null === hh ? (await this.host.store.removeItem(Oh.d), !0) : await this.host.store.setItem(Oh.d, hh)
+         } catch (bh) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", bh), !1
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1391-L1398` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L400-L404) · [Before (L1391-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1391-L1398)

```diff
-         if (!pZ) throw new Error("Invalid Setup header: mode header not found.");
-         if (yZ > 63) throw new Error(`Unsupported mode count: ${yZ}.`);
-         const rZ = yZ;
-         aZ.pos = 0, aZ.skipBits(sZ);
-         const NZ = Array(rZ).fill(0);
-         for (let gZ = rZ - 1; gZ >= 0; gZ--) aZ.skipBits(40), NZ[gZ] = aZ.readBits(1);
-         return {
-           modeBlockflags: NZ
+       }
+       change(hh, bh) {
+         if (!this.UH) {
+           this.changes++, this.onGamePack = bh, this.state = hh;
+           for (const hh of [...this.listeners.keys()]) this.deliver(hh)
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1400-L1477` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L406-L413) · [Before (L1400-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1400-L1477)

```diff
-       },
-       lZ = (ZZ, fZ, QZ) => {
-         switch (ZZ) {
-           case "avc":
-             for (const ZZ of ((ZZ, fZ) => {
-                 if (fZ.description) {
-                   const QZ = 3 & (0, sZ.yd)(fZ.description)[4];
-                   return KZ(ZZ, QZ + 1)
-                 }
-                 return CZ(ZZ)
-               })(QZ, fZ)) {
-               const fZ = QZ[ZZ.offset],
-                 aZ = vZ(fZ);
-               if (aZ >= rZ.NON_IDR_SLICE && aZ <= rZ.SLICE_DPC) return "delta";
-               if (aZ === rZ.IDR) return "key";
-               if (aZ === rZ.SEI && !(0, sZ.Rb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(hh) {
+         if (!this.UH && this.listeners.has(hh) && this.listeners.get(hh) !== this.state) {
+           this.listeners.set(hh, this.state);
+           try {
+             hh(this.state)
+           } catch (bh) {
+             this.host.warn("a texture pack listener threw", bh)
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1485-L2855` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L424-L430) · [Before (L1485-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L1485-L2855)

```diff
-     var xZ;
-     ! function(ZZ) {
-       ZZ[ZZ.STREAMINFO = 0] = "STREAMINFO", ZZ[ZZ.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ZZ[ZZ.PICTURE = 6] = "PICTURE"
-     }(xZ || (xZ = {}));
-     const wZ = (ZZ, fZ, QZ) => {
-         const aZ = [ZZ],
-           GZ = sZ.td.encode(IZ.c);
-         let pZ = new Uint8Array(4 + GZ.length),
-           yZ = new DataView(pZ.buffer);
-         yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ);
-         const rZ = [],
-           NZ = (ZZ, fZ) => {
-             const QZ = `${ZZ}=${fZ}`,
-               GZ = sZ.td.encode(QZ);
-             pZ = new Uint8Array(4 + GZ.length), yZ = new DataView(pZ.buffer), yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ), rZ.push(ZZ)
-           };
- ... (1355 more removed lines; see GitHub link above)
+       const Vh = await Bh.packKey(hh);
+       if (null === Vh) return null;
+       const kh = (0, Zh.c)(await Bh.fetchPack(Vh));
+       if (null === kh) throw new Error(`no texture pack at ${Vh}`);
+       return {
+         pack: kh,
+         key: Vh
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2858-L2952` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L433) · [Before (L2858-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L2858-L2952)

```diff
-     class gZ extends NZ {
-       constructor(ZZ) {
-         super(ZZ)
-       }
-       add(ZZ, fZ) {
-         if (!(ZZ instanceof sZ.e)) throw new TypeError("packet must be an EncodedPacket.");
-         if (ZZ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== fZ && (!fZ || "object" !== typeof fZ)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ZZ, fZ)
-       }
-     }
-     class IZ extends GZ {
-       constructor(ZZ) {
-         if (super(), !aZ.r.includes(ZZ)) throw new TypeError(`Invalid subtitle codec '${ZZ}'. Must be one of: ${aZ.r.join(", ")}.`);
-         this._codec = ZZ
-       }
- ... (79 more removed lines; see GitHub link above)
+ 
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2954-L3597` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L435) · [Before (L2954-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L2954-L3597)

```diff
-       if (!ZZ) throw new Error("Assertion failed.")
-     }
-     QZ.d(fZ, {
-       $c: () => jZ,
-       Bb: () => BZ,
-       Bc: () => vZ,
-       Bd: () => Jf,
-       C: () => XZ,
-       Eb: () => YZ,
-       Ed: () => Mf,
-       Fc: () => pZ,
-       G: () => WZ,
-       Gd: () => Df,
-       Hb: () => Zf,
-       Hd: () => JZ,
-       Ic: () => bf,
- ... (628 more removed lines; see GitHub link above)
+       return null === hh || hh.metaData.id === Vh.e
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3599-L3632` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L437-L440) · [Before (L3599-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L3599-L3632)

```diff
-     const NZ = (ZZ, fZ) => {
-         if (ZZ.filePos < ZZ.start || ZZ.filePos + fZ > ZZ.end) throw new RangeError(`Tried reading [${ZZ.filePos}, ${ZZ.filePos+fZ}), but slice is [${ZZ.start}, ${ZZ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       gZ = (ZZ, fZ) => {
-         NZ(ZZ, fZ);
-         const QZ = ZZ.bytes.subarray(ZZ.bufferPos, ZZ.bufferPos + fZ);
-         return ZZ.bufferPos += fZ, QZ
-       };
-     var IZ, CZ;
-     ! function(ZZ) {
-       ZZ[ZZ.Unsynchronisation = 128] = "Unsynchronisation", ZZ[ZZ.ExtendedHeader = 64] = "ExtendedHeader", ZZ[ZZ.ExperimentalIndicator = 32] = "ExperimentalIndicator", ZZ[ZZ.Footer = 16] = "Footer"
-     }(IZ || (IZ = {})),
-     function(ZZ) {
-       ZZ[ZZ.ISO_8859_1 = 0] = "ISO_8859_1", ZZ[ZZ.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ZZ[ZZ.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ZZ[ZZ.UTF_8 = 3] = "UTF_8"
-     }(CZ || (CZ = {}));
-     var KZ = QZ(43423);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function Xh(hh) {
+       const bh = (0, Zh.c)(hh);
+       return fh(bh) ? null : bh
```

#### 50. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3634-L3684` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L442-L448) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L3634-L3684)

```diff
-     var uZ = QZ(43460),
-       qZ = QZ(43445);
-     var zZ = QZ(43472),
-       hZ = QZ(43469);
-     class oZ {
-       constructor(ZZ) {
-         this.writer = ZZ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(ZZ) {
-         this.helperView.setUint32(0, ZZ, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(ZZ) {
-         this.helperView.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), this.helperView.setUint32(4, ZZ, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(ZZ) {
-         for (let fZ = 0; fZ < ZZ.length; fZ++) this.helperView.setUint8(fZ % 8, ZZ.charCodeAt(fZ)), fZ % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function Kh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.b;
+       if (null === hh.pack) return null;
+       const {
+         packAssets: xh
+       } = await Bh.e(63).then((() => Bh(67069)));
+       return xh(hh, bh)
```

#### 51. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3686-L8303` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L450-L457) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L3686-L8303)

```diff
-     const nZ = new Uint8Array(8),
-       JZ = new DataView(nZ.buffer),
-       cZ = ZZ => [(ZZ % 256 + 256) % 256],
-       bZ = ZZ => (JZ.setUint16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       AZ = ZZ => (JZ.setInt16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       WZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[1], nZ[2], nZ[3]]),
-       SZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       LZ = ZZ => (JZ.setInt32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       eZ = ZZ => (JZ.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       MZ = ZZ => (JZ.setInt32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       XZ = ZZ => (JZ.setInt16(0, 256 * ZZ, !1), [nZ[0], nZ[1]]),
-       dZ = ZZ => (JZ.setInt32(0, 65536 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       EZ = ZZ => (JZ.setInt32(0, 2 ** 30 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       tZ = (ZZ, fZ) => {
-         const QZ = [];
-         let aZ = ZZ;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function mh(hh) {
+       const bh = (0, Oh.z)();
+       return null === bh ? () => {} : (bh.onmessage = bh => {
+         hh.readPlayerPack((0, vh.h)(bh.data))
+       }, () => {
+         bh.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   44389: (ZZ, fZ, QZ) => {
+   40019: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L6)

```diff
-       default: () => GZ
+       packDisplayName: () => th,
+       packModelMessage: () => fh,
+       packModelSummary: () => Kh,
+       refusedPackModels: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L11-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L8-L9)

```diff
-     var aZ = QZ(42033),
-       sZ = QZ.n(aZ);
+     var xh = Bh(6697),
+       Vh = Bh(6705);
+     const kh = "DRACO",
+       Oh = 0,
+       vh = 1,
+       Zh = 0,
+       Rh = 1,
+       nh = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L20-L39) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L11-L17)

```diff
-     function GZ() {
-       return sZ()('/*! For license information please see replayMoments.worker.f8f1c62d.worker.js.LICENSE.txt */\n(()=>{var ZZ={4:(ZZ,fZ,QZ)=>{var aZ=QZ(7),sZ=QZ(23);ZZ.exports={Protocol:aZ.Service,assemble:aZ.assembleProtocol},sZ.copyOwnProperties(aZ,ZZ.exports)},7:(ZZ,fZ,QZ)=>{ … [truncated]
-     }
-   },
-   42033: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       var sZ = self || window;
+     function oh(hh) {
+       const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
+       let Bh = 0;
+       const xh = () => {
+           if (Bh >= hh.byteLength) throw new RangeError("past the stream");
+           return hh[Bh++]
+         },
+         Vh = () => {
+           if (Bh + 4 > hh.byteLength) throw new RangeError("past the stream");
+           const xh = bh.getUint32(Bh, !0);
+           return Bh += 4, xh
+         },
+         oh = () => {
+           let hh = 0;
+           for (let bh = 0; bh < 35; bh += 7) {
+             const Bh = xh();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L41-L81) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L19-L24)

```diff
-         try {
-           var GZ;
-           try {
-             GZ = new sZ.Blob([ZZ])
-           } catch (NZ) {
-             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+         for (let hh = 0; hh < kh.length; hh++)
+           if (xh() !== kh.charCodeAt(hh)) return null;
+         const bh = xh(),
+           Wh = xh(),
+           Th = xh(),
+           Hh = xh(),
+           th = xh() | xh() << 8;
+         if (2 !== bh) return null;
+         0 !== (th & nh) && function(hh, bh, Bh) {
+           const xh = () => {
+               bh(Bh())
+             },
+             Vh = () => {
+               let Bh = 1,
+                 Vh = !0;
+               for (; Bh > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L84-L93) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/301.js#L33-L35)

```diff
-       } catch (NZ) {
-         if (!aZ) throw Error("Inline worker is not supported");
-         return new sZ[fZ](aZ, QZ)
+         if (Hh !== Rh) return null;
+         xh(), Wh < 2 && oh();
+         const Xh = oh();
+         return {
+           faces: oh(),
+           vertices: Xh,
+           minor: Wh
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L12` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L5-L8) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/302.js#L4-L12)

```diff
-   42041: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CAPPED_COUNTS_VISIT_CAP: () => GZ,
-       reportCappedWasmFailure: () => rZ,
-       reportUncappedWasmFailure: () => yZ,
-       reportWasmCrash: () => sZ,
-       reportWasmFailure: () => pZ
-     });
-     var aZ = QZ(2379);
+   43189: (hh, bh, Bh) => {
+     function xh() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L11-L60) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/302.js#L15)

```diff
-       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+       return hh instanceof Uint8Array && (!xh() || !Buffer.isBuffer(hh))
+     }
+ 
+     function kh(hh) {
+       return hh instanceof ArrayBuffer
+     }
+ 
+     function Oh(hh) {
+       return !!xh() && Buffer.isBuffer(hh)
+     }
+     var vh = Bh(43197).c,
+       Zh = Bh(43201).e,
+       Rh = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     bh.e = function(hh) {
+       if (!Vh(hh) && !kh(hh) && !Oh(hh)) throw new TypeError(Rh);
+       var bh = !1,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L20-L22` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L64) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/302.js#L20-L22)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
-         context: sZ
-       })
+       return xh < 12 && Bh < 2048 ? (hh[bh] = 1 + (xh - 4 << 2) + (Bh >>> 8 << 5), hh[bh + 1] = 255 & Bh, bh + 2) : (hh[bh] = 2 + (xh - 1 << 2), hh[bh + 1] = 255 & Bh, hh[bh + 2] = Bh >>> 8, bh + 3)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L28` → after: `L68-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L68-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L68-L133) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/302.js#L26-L28)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
-         context: sZ
-       })
+       for (; xh >= 68;) bh = vh(hh, bh, Bh, 64), xh -= 64;
+       return xh > 64 && (bh = vh(hh, bh, Bh, 60), xh -= 60), vh(hh, bh, Bh, xh)
+     }
+ 
+     function Rh(hh, bh, vh, Rh, nh) {
+       for (var oh = 1; 1 << oh <= vh && oh <= 14;) oh += 1;
+       var Wh = 32 - (oh -= 1);
+       "undefined" === typeof Bh[oh] && (Bh[oh] = new Uint16Array(1 << oh));
+       var Th, Hh = Bh[oh];
+       for (Th = 0; Th < Hh.length; Th++) Hh[Th] = 0;
+       var th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh = bh + vh,
+         Lh = bh,
+         ph = bh,
+         dh = !0;
+       if (vh >= 15)
+         for (th = Qh - 15, Xh = xh(Vh(hh, bh += 1), Wh); dh;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L32-L34` → after: `L137-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L137-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L137-L8303) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/302.js#L32-L34)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
-         context: sZ
-       })
+       var Vh;
+       for (Vh = 0; Vh < xh; Vh++) hh[bh + Vh] = hh[bh - Bh + Vh]
+     }
+ 
+     function kh(hh) {
+       this.array = hh, this.pos = 0
+     }
+     kh.prototype.readUncompressedLength = function() {
+       for (var hh, bh, Bh = 0, xh = 0; xh < 32 && this.pos < this.array.length;) {
+         if (hh = this.array[this.pos], this.pos += 1, (bh = 127 & hh) << xh >>> xh !== bh) return -1;
+         if (Bh |= bh << xh, hh < 128) return Bh;
+         xh += 7
+       }
+       return -1
+     }, kh.prototype.uncompressToBuffer = function(hh) {
+       for (var bh, kh, Oh, vh, Zh = this.array, Rh = Zh.length, nh = this.pos, oh = 0; nh < Zh.length;)
+ ... (8151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L4-L7)

```diff
-   44896: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       e: () => pZ
+   44315: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L9-L10)

```diff
-     var aZ = QZ(2648);
-     let sZ = !1;
+     var xh = Bh(41990),
+       Vh = Bh.n(xh);
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L13-L250` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L12) · [Before (L13-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L13-L250)

```diff
-       sZ = !0
-     }
- 
-     function pZ() {
-       sZ && (sZ = !1, (0, aZ.d)())
-     }
-   },
-   42760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => pZ,
-       k: () => yZ
-     });
-     let aZ = !1;
-     const sZ = [];
- 
- ... (222 more removed lines; see GitHub link above)
+       return Vh()('/*! For license information please see replayMoments.worker.1c4ae234.worker.js.LICENSE.txt */\n(()=>{var hh={6:(hh,bh,Bh)=>{var xh=Bh(13),Vh=Bh(24);hh.exports={Protocol:xh.Service,assemble:xh.assembleProtocol},Vh.copyOwnProperties(xh,hh.exports)},13:(hh,bh,Bh)= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L290` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L15-L19) · [Before (L253-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L253-L290)

```diff
-   44857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => CZ,
-       f: () => rZ,
-       g: () => gZ
-     });
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
- ... (22 more removed lines; see GitHub link above)
+   41990: hh => {
+     hh.exports = function(hh, bh, Bh, xh) {
+       var Vh = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L292-L541` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L21-L24) · [Before (L292-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L292-L541)

```diff
-           if (ZZ) this.members.delete(aZ), fZ.removed.push({
-             playerId: aZ,
-             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
-           })
-         }
-         return fZ
-       }
-       has(ZZ) {
-         return this.members.has(ZZ)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
- ... (234 more removed lines; see GitHub link above)
+           try {
+             kh = new Vh.Blob([hh])
+           } catch (Rh) {
+             (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L543-L636` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L26-L35) · [Before (L543-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/303.js#L543-L636)

```diff
-         }
-       },
-       tZ = {
-         localPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ) return MZ;
-           const fZ = ZZ.api.apiView;
-           for (let QZ = 0; QZ < 3; QZ++) XZ[QZ] = yZ.t.localPos(fZ, 0, QZ);
-           return XZ
-         },
-         targetedBlockPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ || yZ.t.targetBlockId(ZZ.api.apiView, 0) === yZ.Xc) return null;
-           for (let fZ = 0; fZ < 3; fZ++) dZ[fZ] = yZ.t.targetBlock(ZZ.api.apiView, 0, fZ);
-           return dZ
-         }
- ... (78 more removed lines; see GitHub link above)
+           var Oh = Vh.URL || Vh.webkitURL,
+             vh = Oh.createObjectURL(kh),
+             Zh = new Vh[bh](vh, Bh);
+           return Oh.revokeObjectURL(vh), Zh
+         } catch (Rh) {
+           return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
+         }
+       } catch (Rh) {
+         if (!xh) throw Error("Inline worker is not supported");
+         return new Vh[bh](xh, Bh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L4-L8)

```diff
-   42420: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ,
-       f: () => gZ,
-       j: () => NZ
+   41994: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CAPPED_COUNTS_VISIT_CAP: () => kh,
+       reportCappedWasmFailure: () => Zh,
+       reportUncappedWasmFailure: () => vh,
+       reportWasmCrash: () => Vh,
+       reportWasmFailure: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L12) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L10-L11)

```diff
-     var aZ = QZ(1866),
-       sZ = QZ(826);
+     var xh = Bh(2419);
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L13-L14` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L14-L15) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L13-L14)

```diff
-     function GZ() {
-       return "mobileAndroid" === sZ.siteUsed
+     function Vh(hh) {
+       (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L16` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L17) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L16)

```diff
-     let pZ;
+     const kh = xh.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L19-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L18-L19)

```diff
-     function yZ() {
-       return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
+     function Oh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
+         context: Vh
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L23` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L25-L28) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L22-L23)

```diff
-     function rZ(ZZ) {
-       return ZZ && GZ() && !yZ()
+     function vh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
+         context: Vh
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L26-L1039` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L31-L34) · [Before (L26-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/304.js#L26-L1039)

```diff
-     function NZ() {
-       const ZZ = navigator.userAgent.includes("Chrome/") ? new URLSearchParams(window.location.search).get("warmBeforeJoin") : null;
-       return null !== ZZ ? "0" === ZZ ? "warm_off" : "warm_on" : GZ() ? "warm_app" : (0, aZ.g)("userAgentData" in navigator, navigator.userAgent, navigator.platform) ? "warm_on" : "warm_none"
-     }
- 
-     function gZ() {
-       return GZ() ? "Android app hold" + (yZ() ? " (?warmBeforeJoin= overrides)" : "") : null
-     }
-   },
-   42131: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
-       const aZ = document.createElement("canvas");
-       return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
-     }
- 
- ... (998 more removed lines; see GitHub link above)
+     function Zh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
+         context: Vh
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/305.js#L4-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   42071: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ITEM_FILES_WITHOUT_SPRITE: () => yZ,
-       ITEM_SPRITES: () => GZ,
-       ITEM_SPRITES_WITHOUT_FILE: () => pZ,
-       ITEM_SPRITE_RUNS: () => sZ,
-       MAX_SPRITE_ITEM_ID: () => aZ
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L16` → after: `L10-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L10-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/305.js#L10-L310) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/305.js#L12-L16)

```diff
-     const aZ = 14758,
-       sZ = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       GZ = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       pZ = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       yZ = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42262: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Ih,
+       g: () => rh,
+       h: () => Ph,
+       j: () => yh,
+       n: () => qh,
+       r: () => Gh,
+       v: () => jh
+ ... (285 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   42114: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       rasterNametag: () => pZ
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L33` → after: `L10-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L10-L28) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L8-L33)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (10 more removed lines; see GitHub link above)
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42340: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       f: () => nh,
+       g: () => Oh,
+       k: () => Vh,
+       m: () => vh,
+       q: () => Rh
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L37-L43` → after: `L59-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L59-L69) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L37-L43)

```diff
-   42078: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       holdPreviewsLow: () => GZ.h,
-       openLiveFigure: () => SZ,
-       pageRenderBackend: () => nZ.C,
-       rasterNametag: () => oZ.rasterNametag,
-       yoursOnly: () => JZ
+   42390: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh,
+       f: () => Xh,
+       h: () => th,
+       j: () => fh,
+       m: () => Wh,
+       n: () => Th,
+       q: () => nh,
+       u: () => oh,
+       w: () => Hh
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L45-L54` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L71-L81) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L45-L54)

```diff
-     var aZ = QZ(4822),
-       sZ = QZ(39895),
-       GZ = QZ(42087),
-       pZ = QZ(42092),
-       yZ = QZ(6099),
-       rZ = QZ(6883);
-     var NZ = QZ(42100),
-       gZ = QZ(42102);
-     const IZ = 16,
-       CZ = 40;
+     class xh extends Error {
+       constructor(hh) {
+         super(`the join's code did not load: ${hh instanceof Error?hh.message:String(hh)}`, {
+           cause: hh
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === hh || void 0 === hh ? void 0 : hh.request
+       }
+     }
+     let Vh = null,
+       kh = null,
+       Oh = null;
+     const vh = [];
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L58-L73` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L85-L88) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L58-L73)

```diff
-       let {
-         canvas: QZ,
-         x: aZ,
-         width: sZ
-       } = ZZ;
-       if (0 === sZ || 0 === QZ.height) return null;
-       if (KZ ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === KZ) return null;
-       const GZ = KZ.canvas;
-       GZ.height = Math.min(QZ.height, fZ), GZ.width = Math.max(1, Math.round(sZ * GZ.height / QZ.height));
-       const pZ = KZ;
-       return pZ.imageSmoothingQuality = "high", pZ.drawImage(QZ, aZ, 0, sZ, QZ.height, 0, 0, GZ.width, GZ.height), {
-         cols: GZ.width,
-         rows: GZ.height,
-         pixels: pZ.getImageData(0, 0, GZ.width, GZ.height).data
+       try {
+         hh(bh)
+       } catch (Bh) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Bh)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L96-L160` → after: `L92-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L92-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L92-L104) · [Before (L96-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L96-L160)

```diff
-     function SZ(ZZ, fZ, QZ, rZ) {
-       const KZ = sZ.j.openCharacter(ZZ, "player");
-       let oZ = !1,
-         nZ = !1,
-         JZ = null,
-         bZ = {
-           alpha: aZ.c.player.yaw,
-           beta: aZ.c.player.pitch
-         };
-       let AZ = null,
-         SZ = null,
-         LZ = !1;
-       const eZ = ZZ => fZ => {
-           const QZ = () => {
-             (0, GZ.d)((() => {
-               const aZ = KZ.lastShown();
- ... (49 more removed lines; see GitHub link above)
+     function nh() {
+       return Zh
+     }
+ 
+     function oh(hh) {
+       null === Zh ? vh.push(hh) : Rh(hh, Zh)
+     }
+ 
+     function Wh(hh) {
+       return Vh ??= Promise.all([Bh.e(102), Bh.e(139), Bh.e(227), Bh.e(106), Bh.e(265), Bh.e(308), Bh.e(166), Bh.e(291), Bh.e(136), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(113), Bh.e(290), Bh.e(170), Bh.e(269), Bh.e(60), Bh.e(127), Bh.e(349), Bh.e(335), Bh.e(322), Bh.e(3 … [truncated]
+         bh.loadAudio(hh), Zh = bh;
+         for (const hh of vh.splice(0)) Rh(hh, bh);
+         return bh
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L162-L208` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L106-L114) · [Before (L162-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L162-L208)

```diff
-         console.warn("[loading-character] a figure couldn't draw", ZZ)
-       })), {
-         resize: (ZZ, fZ) => {
-           const aZ = (0, pZ.k)(ZZ, fZ, window.devicePixelRatio, void 0, WZ),
-             sZ = null !== JZ && (JZ[0] !== aZ[0] || JZ[1] !== aZ[1]);
-           JZ = aZ, KZ.resize(ZZ, fZ, WZ), sZ && nZ && (nZ = !1, QZ(!1), MZ())
-         },
-         turn: (ZZ, fZ) => {
-           !oZ && KZ.isReady() && ((ZZ, fZ) => {
-             bZ = (0, yZ.j)(bZ, ZZ, fZ), KZ.setOrbit({
-               yaw: bZ.alpha,
-               pitch: bZ.beta
-             })
-           })(ZZ, fZ)
-         },
-         readHitMask: () => {
- ... (31 more removed lines; see GitHub link above)
+         throw Vh = null, hh
+       })), Vh
+     }
+     async function Th(hh, bh) {
+       try {
+         const Bh = await Wh(hh);
+         await Bh.loadClientGame(bh)
+       } catch (Bh) {
+         throw new xh(Bh)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L222-L225` → after: `L118-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L118-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L118-L141) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/306.js#L222-L225)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
-       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
-       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
+     function Hh(hh, bh) {
+       kh = {
+         running: hh,
+         shell: bh
+       }
+     }
+ 
+     function th() {
+       return Oh
+     }
+     async function fh(hh) {
+       const bh = kh;
+       if ((null === bh || void 0 === bh ? void 0 : bh.running) !== hh) throw new Error("the core's session has ended");
+       const Bh = await Wh(bh.shell.audio).catch((hh => {
+         throw new xh(hh)
+       }));
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   44816: (ZZ, fZ, QZ) => {
+   44839: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       c: () => IZ
+       b: () => kh,
+       d: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L14` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L9-L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L8-L14)

```diff
-     var aZ = QZ(1621),
-       sZ = QZ(1247);
-     const GZ = "canvas gave no texture",
-       pZ = 8,
-       yZ = 5,
-       rZ = "canvasTextureLines",
-       NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+     var xh = Bh(2653);
+     let Vh = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L16-L23` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L12-L13) · [Before (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L16-L23)

```diff
-     function gZ(ZZ) {
-       try {
-         var fZ;
-         const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
-         return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
-       } catch {
-         return !1
-       }
+     function kh() {
+       Vh = !0
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L26-L40` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L16-L17) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L26-L40)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       let QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.oR) || void 0 === fZ ? void 0 : fZ.call(ZZ);
-       for (; void 0 !== QZ;) {
-         var pZ, yZ;
-         const [, fZ, rZ, IZ, CZ, KZ] = null !== (pZ = NZ.exec(QZ)) && void 0 !== pZ ? pZ : [];
-         void 0 !== fZ && gZ(fZ) && (0, aZ.logClientLineFromEveryPage)(GZ, {
-           ...(0, sZ.d)(),
-           canvas: fZ,
-           what: rZ,
-           why: IZ,
-           frames: CZ,
-           ms: KZ
-         }), QZ = null === ZZ || void 0 === ZZ || null === (yZ = ZZ.oR) || void 0 === yZ ? void 0 : yZ.call(ZZ)
-       }
+     function Oh() {
+       Vh && (Vh = !1, (0, xh.e)())
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L43` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L20) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L43)

```diff
-   44805: (ZZ, fZ, QZ) => {
+   42727: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L46` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L22-L24) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L45-L46)

```diff
-       d: () => pZ,
-       e: () => GZ
+       c: () => kh,
+       e: () => Oh,
+       g: () => vh
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L48-L49` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L26-L27) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L48-L49)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(164);
+     let xh = !1;
+     const Vh = [];
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L51-L52` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L29-L30) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L51-L52)

```diff
-     function GZ(ZZ, fZ) {
-       return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
+     function kh() {
+       return xh
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L55-L58` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L33-L41) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L55-L58)

```diff
-     function pZ(ZZ, fZ) {
-       if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
-       const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
-       return null !== QZ && GZ(ZZ, QZ)
+     function Oh(hh) {
+       if (xh === hh) return !1;
+       xh = hh;
+       for (const bh of Vh) bh();
+       return !0
+     }
+ 
+     function vh(hh) {
+       Vh.push(hh)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L61` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L44) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L61)

```diff
-   44735: (ZZ, fZ, QZ) => {
+   44836: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L63` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L46-L48) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L63)

```diff
-       c: () => NZ
+       d: () => Oh,
+       g: () => kh,
+       h: () => vh
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L65` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L50-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L65)

```diff
-     var aZ = QZ(461);
+     var xh = Bh(44382),
+       Vh = Bh(42390);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L87` → after: `L67-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L67-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L67-L96) · [Before (L67-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L67-L87)

```diff
-     function sZ(ZZ, fZ) {
-       const {
-         width: QZ,
-         height: aZ
-       } = ZZ, sZ = 32 - Math.clz32(Math.max(QZ, aZ)), pZ = Array.from({
-         length: sZ
-       }, ((ZZ, fZ) => [Math.max(QZ >> fZ, 1), Math.max(aZ >> fZ, 1)])), yZ = new Uint8Array(pZ.reduce(((ZZ, fZ) => {
-         let [QZ, aZ] = fZ;
-         return ZZ + QZ * aZ * 4
-       }), 0));
-       let rZ = ZZ.pixels,
-         NZ = pZ[0],
-         gZ = 0;
-       for (const [IZ, CZ] of pZ.entries()) {
-         const ZZ = yZ.subarray(gZ, gZ + CZ[0] * CZ[1] * 4);
-         0 !== IZ || fZ ? GZ(rZ, NZ, ZZ, CZ, fZ) : ZZ.set(rZ), rZ = ZZ, NZ = CZ, gZ += ZZ.length
- ... (5 more removed lines; see GitHub link above)
+     function kh(hh) {
+       if (hh.queries.drawCensus() < xh.qb.BYTES) return null;
+       const bh = hh.memoryData(hh.scratch(), xh.qb.BYTES, 4, "the draw census");
+       return null === bh ? null : {
+         terrainOpaque: xh.qb.terrainOpaque(bh, 0),
+         terrainTransparent: xh.qb.terrainTransparent(bh, 0),
+         terrainPack: xh.qb.terrainPack(bh, 0),
+         earthSky: xh.qb.earthSky(bh, 0),
+         skyMeshes: xh.qb.skyMeshes(bh, 0),
+         regular: xh.qb.regular(bh, 0),
+         thin: xh.qb.thin(bh, 0),
+         line: xh.qb.line(bh, 0),
+         text: xh.qb.text(bh, 0),
+         particles: xh.qb.particles(bh, 0),
+         terrainParts: xh.qb.terrainParts(bh, 0),
+         terrainCompiling: xh.qb.terrainCompiling(bh, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L91-L194` → after: `L100-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L100-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L100-L112) · [Before (L91-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L91-L194)

```diff
-     function GZ(ZZ, fZ, QZ, aZ, sZ) {
-       let [GZ, pZ] = fZ, [yZ, rZ] = aZ;
-       const NZ = new Float64Array(7),
-         gZ = (fZ, QZ, aZ, sZ) => {
-           NZ.fill(0);
-           for (let pZ = QZ; pZ < sZ; pZ++)
-             for (let QZ = fZ; QZ < aZ; QZ++) {
-               const fZ = 4 * (pZ * GZ + QZ),
-                 aZ = ZZ[fZ + 3];
-               NZ[3] += aZ;
-               for (let QZ = 0; QZ < 3; QZ++) NZ[QZ] += ZZ[fZ + QZ] * aZ, NZ[4 + QZ] += ZZ[fZ + QZ]
-             }
-         },
-         IZ = (ZZ, fZ, QZ) => Math.floor(Math.max(ZZ, 0) * QZ / fZ),
-         CZ = (ZZ, fZ, QZ) => Math.min(Math.ceil((Math.min(ZZ, fZ - 1) + 1) * QZ / fZ), QZ);
-       for (let KZ = 0, vZ = 0; KZ < rZ; KZ++) {
- ... (88 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       const {
+         terrainOpaque: bh,
+         terrainTransparent: Bh,
+         earthSky: xh,
+         skyMeshes: Vh,
+         regular: kh,
+         thin: Oh,
+         line: vh,
+         text: Zh,
+         particles: Rh
+       } = hh;
+       return bh + Bh + xh + Vh + kh + Oh + vh + Zh + Rh
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L209-L259` → after: `L115-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L115-L119) · [Before (L209-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L209-L259)

```diff
-     function gZ(ZZ, fZ) {
-       const QZ = ZZ;
-       return {
-         lastKillAt: "number" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.lastKillAt) && Number.isFinite(QZ.lastKillAt) && QZ.lastKillAt <= fZ ? QZ.lastKillAt : null,
-         restoresAt: Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.restoresAt) ? QZ.restoresAt.filter((ZZ => "number" === typeof ZZ && ZZ > fZ - 864e5 && ZZ <= fZ)) : []
-       }
-     }
-     const IZ = new class {
-       constructor(ZZ) {
-         this.deps = ZZ, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack … [truncated]
-       }
-       beforeFrame(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
-           aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this.enabled ??= this.deps.on();
-         let sZ = null;
- ... (35 more removed lines; see GitHub link above)
+     function vh() {
+       const hh = (0, Vh.h)();
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.isCoreRunning) ? function(hh) {
+         const bh = kh(hh);
+         if (null === bh) return [];
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L261-L304` → after: `L121-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L121-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L121-L149) · [Before (L261-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L261-L304)

```diff
-           unshown: QZ
-         } = this;
-         if (null !== QZ && null === this.due) {
-           const aZ = this.deps.drewAt();
-           null !== aZ && aZ > QZ.since ? this.unshown = null : fZ && !this.deps.pageHidden() && null !== this.gameFrameAt && (QZ.shownMs += Math.min(Math.max(0, ZZ - this.gameFrameAt), 1e3), QZ.shownMs >= 2e4 && (this.due = "unshown"))
-         }
-         const aZ = this.due;
-         return null === aZ || null !== this.fellBack ? null : (this.fellBack = aZ, this.unshown = null, aZ)
-       }
-       lost(ZZ, fZ) {
-         var QZ, sZ;
-         this.lossCount++;
-         const GZ = !0 === this.enabled && !0 === (null === ZZ || void 0 === ZZ || null === (QZ = (sZ = ZZ).kR) || void 0 === QZ ? void 0 : QZ.call(sZ));
-         var pZ;
-         (this.frameHidden && this.noteKill(GZ), GZ) ? (this.restoredCount++, this.unshown = {
-           since: null !== (pZ = this.frameAt) && void 0 !== pZ ? pZ : 0,
- ... (28 more removed lines; see GitHub link above)
+           terrainOpaque: Bh,
+           terrainTransparent: xh,
+           terrainPack: Vh,
+           earthSky: vh,
+           skyMeshes: Zh,
+           regular: Rh,
+           thin: nh,
+           line: oh,
+           text: Wh,
+           particles: Th
+         } = bh;
+         return [{
+           label: "Drawn",
+           value: `${Oh(bh)}`
+         }, {
+           label: "Terrain",
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L306` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L151) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L306)

```diff
-   44733: (ZZ, fZ, QZ) => {
+   44801: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L312` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L155) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L312)

```diff
-       j: () => oZ
+       l: () => Th
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L314-L342` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L157-L165) · [Before (L314-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L314-L342)

```diff
-     var aZ = QZ(3420),
-       sZ = QZ(1770),
-       GZ = QZ(42451),
-       pZ = QZ(42505),
-       yZ = QZ(42499),
-       rZ = QZ(44735),
-       NZ = QZ(44739);
-     const gZ = 396,
-       IZ = 1,
-       CZ = 2,
-       KZ = 3,
-       vZ = 1,
-       uZ = 2,
-       qZ = {
-         Glb: 1,
-         LifeformAtlas: 2,
- ... (13 more removed lines; see GitHub link above)
+     var xh = Bh(2662),
+       Vh = Bh(13467),
+       kh = Bh(1587),
+       Oh = Bh(44411),
+       vh = Bh(44810),
+       Zh = Bh(44414),
+       Rh = Bh(44431);
+     const nh = new kh.b;
+     let oh = !1;
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L344-L487` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L167-L177) · [Before (L344-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L344-L487)

```diff
-     function oZ(ZZ) {
-       (0, pZ.h)().catch((() => {}));
-       let fZ = null;
-       return {
-         glbUrl: ZZ,
-         lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
-         armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
-         capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
-         attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
-         blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
-         groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
-         particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
-         particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
-           throw fZ = null, ZZ
-         })), (await fZ).particleItemUrl(ZZ))
-       }
- ... (128 more removed lines; see GitHub link above)
+     function Wh() {
+       oh || (oh = !0, (0, Rh.f)(Oh.k, (hh => {
+         var bh, Bh;
+         const xh = (0, Zh.c)(Oh.k, hh);
+         if (!(0, Zh.b)(xh)) return;
+         const kh = xh;
+         (0, Vh.h)(kh.WB, vh.c) && Th(kh.TB, {
+           icon: kh.tB,
+           level: kh.XB,
+           displayName: null !== (bh = kh.HB) && void 0 !== bh ? bh : null,
+           durationMs: null !== (Bh = kh.fB) && void 0 !== Bh ? Bh : null
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L489-L568` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L179-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L179-L188) · [Before (L489-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L489-L568)

```diff
-       }
-       tryLater(ZZ, fZ, QZ) {
-         if (QZ >= hZ.length || WZ.includes(fZ) || ZZ.kind === qZ.Particle) return;
-         const aZ = JZ(ZZ),
-           sZ = setTimeout((() => {
-             this.loadKey(ZZ).then((fZ => {
-               var QZ;
-               this.late.get(aZ) === GZ ? (this.late.delete(aZ), this.answerLoaded(ZZ, fZ), null === (QZ = this.onLateAnswer) || void 0 === QZ || QZ.call(this)) : this.release(fZ.id)
-             }), (fZ => {
-               this.late.get(aZ) === GZ && (this.late.delete(aZ), this.tryLater(ZZ, AZ(fZ), QZ + 1))
-             }))
-           }), hZ[QZ]),
-           GZ = {
-             key: ZZ,
-             timer: sZ
-           };
- ... (64 more removed lines; see GitHub link above)
+       })), (0, Rh.f)(Oh.P, (hh => {
+         const bh = (0, Zh.c)(Oh.P, hh);
+         if (!(0, Zh.b)(bh)) return;
+         const Bh = bh;
+         (0, Vh.h)(Bh.WB, vh.c) && xh.d.remove(Bh.TB)
+       })), (0, Rh.d)((() => {
+         xh.d.clear()
+       })), (0, Vh.s)((() => {
+         xh.d.clear()
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L572-L595` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L192-L194) · [Before (L572-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L572-L595)

```diff
-       if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
-       return ZZ
-     }
-     class bZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
-       }
-     }
- 
-     function AZ(ZZ) {
-       if (ZZ instanceof bZ) return ZZ.status;
-       const fZ = !(ZZ instanceof NZ.c);
-       if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
-       if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
-       const QZ = fZ ? null : ZZ.cause;
-       return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
- ... (8 more removed lines; see GitHub link above)
+       xh.d.update(hh, bh), nh.forEach((bh => {
+         bh(hh)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L597-L609` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L196-L198) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L597-L609)

```diff
-     const LZ = 1179937895,
-       eZ = 1313821514,
-       MZ = 5130562;
- 
-     function XZ(ZZ) {
-       var fZ;
-       const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
-       if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
-       let aZ, sZ = 20 + QZ.getUint32(12, !0);
-       try {
-         aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
-       } catch {
-         return []
+     const Hh = {
+       localEffectUpdated: {
+         watch: hh => nh.add(hh)
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L625` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L202) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L625)

```diff
-   44660: (ZZ, fZ, QZ) => {
+   44816: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L629-L692` → after: `L206-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L206-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L206-L239) · [Before (L629-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L629-L692)

```diff
-     var aZ = QZ(1267),
-       sZ = QZ(1024),
-       GZ = QZ(1018),
-       pZ = QZ(42544);
-     const yZ = new class {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.report = ZZ, this.now = fZ, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
-       }
-       setGameInView(ZZ) {
-         this.gameInView = ZZ
-       }
-       watch(ZZ, fZ) {
-         this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
-           this.watched.has(ZZ) && this.lost(fZ())
-         })), ZZ.addEventListener("webglcontextrestored", (() => {
- ... (48 more removed lines; see GitHub link above)
+     var xh = Bh(8393),
+       Vh = Bh(8389),
+       kh = Bh(44417),
+       Oh = Bh(44431);
+     const vh = new Set(xh.$),
+       Zh = xh.$.map((hh => (new TextEncoder).encode(hh))),
+       Rh = new Map;
+ 
+     function nh(hh, bh) {
+       var Bh;
+       return null === (Bh = Rh.get(hh)) || void 0 === Bh ? void 0 : Bh[bh]
+     }(0, Oh.f)(xh.Mc.NewOtherEntitySettings, (hh => {
+       hh.payloadKind === Vh.Bc.Msgpack && Zh.some((bh => function(hh, bh) {
+         const Bh = bh[0];
+         for (let xh = hh.indexOf(Bh); - 1 !== xh && xh + bh.length <= hh.length; xh = hh.indexOf(Bh, xh + 1)) {
+           let Bh = 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L695` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L242) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L695)

```diff
-   44795: (ZZ, fZ, QZ) => {
+   44810: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L697-L700` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L244) · [Before (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L697-L700)

```diff
-       c: () => gZ,
-       e: () => GZ,
-       g: () => IZ,
-       i: () => pZ
+       c: () => Vh
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L702-L703` → after: `L246-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L246-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L246-L263) · [Before (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L702-L703)

```diff
-     var aZ = QZ(44733),
-       sZ = QZ(42505);
+     var xh = Bh(42390);
+ 
+     function Vh(hh) {
+       const bh = (0, xh.h)();
+       return null !== bh && String(hh) === String(bh.api.localId)
+     }
+   },
+   44799: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       f: () => Zh,
+       h: () => nh
+     });
+     var xh = Bh(2647),
+       Vh = Bh(1587),
+       kh = Bh(44411),
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L706-L709` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L266) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L706-L709)

```diff
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+         this.members = new Map
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L711-L728` → after: `L268-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L268-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L268-L287) · [Before (L711-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L711-L728)

```diff
-       setPageFiles(ZZ) {
-         this.change((() => {
-           this.page = ZZ
-         }))
-       }
-       setSessionFiles(ZZ) {
-         const fZ = void 0 !== this.session && void 0 === ZZ;
-         if (this.change((() => {
-             this.session = ZZ
-           })), fZ)
-           for (const QZ of [...this.pageListeners]) QZ()
-       }
-       showsPage() {
-         return void 0 === this.session
-       }
-       onPageShown(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+       apply(hh) {
+         const bh = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const xh of hh.WO) {
+           let hh = this.members.get(xh.HO);
+           if (hh || (hh = {
+               name: null,
+               settings: {}
+             }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
+             const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
+             Object.assign(hh.settings, Bh);
+             for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
+             bh.settingChanges.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L730-L741` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L289-L295) · [Before (L730-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L730-L741)

```diff
-       }
-       setFollower(ZZ) {
-         this.follower = ZZ, this.startFollower()
-       }
-       wanted() {
-         this.isWanted = !0;
-         for (const ZZ of [...this.wantedListeners]) ZZ();
-         this.startFollower()
-       }
-       onWanted(ZZ) {
-         return this.wantedListeners.add(ZZ), () => {
-           this.wantedListeners.delete(ZZ)
+         for (const xh of hh.KO) {
+           const hh = this.members.get(xh);
+           var Bh;
+           if (hh) this.members.delete(xh), bh.removed.push({
+             playerId: xh,
+             name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
+           })
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L744-L747` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L299-L300) · [Before (L744-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L744-L747)

```diff
-       onChange(ZZ) {
-         return this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         }
+       has(hh) {
+         return this.members.has(hh)
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L753` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L302-L303) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L749-L753)

```diff
-       startFollower() {
-         const ZZ = this.follower;
-         this.isWanted && null !== ZZ && (this.follower = null, ZZ((() => {
-           this.follower = ZZ
-         })))
+       ids() {
+         return [...this.members.keys()]
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L755-L758` → after: `L305-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L305-L307) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L755-L758)

```diff
-       change(ZZ) {
-         const fZ = this.current;
-         if (ZZ(), this.current !== fZ)
-           for (const QZ of this.listeners) QZ()
+       getName(hh) {
+         var bh, Bh;
+         return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L760-L778` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L309-L311) · [Before (L760-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L760-L778)

```diff
-     };
- 
-     function pZ(ZZ, fZ) {
-       return {
-         ...ZZ,
-         armourAtlasUrl: () => {
-           var QZ, aZ;
-           return null !== (QZ = null === (aZ = fZ()) || void 0 === aZ ? void 0 : aZ.armourAtlasUrl()) && void 0 !== QZ ? QZ : ZZ.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.LIFEFORM_ATLAS_PATHS[QZ]), (() => ZZ.lifeformAtlasUrl(QZ))),
-         groupAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.GROUP_ATLAS_PATHS[QZ]), (() => ZZ.groupAtlasUrl(QZ))),
-         particleItemUrl: aZ => NZ(fZ(), (async () => {
-           const ZZ = await QZ.e(52).then((() => QZ(55994))).catch((() => null));
-           return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.particleItemSprite(aZ)) || null
-         }), (() => ZZ.particleItemUrl(aZ))),
-         blockImageUrl: QZ => NZ(fZ(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       getSettings(hh) {
+         var bh;
+         return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L780-L787` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L313) · [Before (L780-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L780-L787)

```diff
-     }
- 
-     function yZ() {
-       return (0, sZ.h)().catch((() => null))
-     }
- 
-     function rZ(ZZ, fZ, QZ) {
-       return NZ(ZZ, (async () => {
+       getSetting(hh, bh) {
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L789-L799` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L315) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L789-L799)

```diff
-         const QZ = await yZ(),
-           aZ = null === QZ ? null : fZ(QZ),
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
-         return "Player_Atlas" === sZ ? null : sZ
-       }), QZ)
-     }
-     async function NZ(ZZ, fZ, QZ) {
-       if (null !== ZZ) {
-         const QZ = await fZ(),
-           aZ = null === QZ ? null : ZZ.textureUrl(QZ);
-         if (null !== aZ) return aZ
+         return null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.settings[bh]
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L801-L836` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L317-L321) · [Before (L801-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L801-L836)

```diff
-       return QZ()
-     }
-     const gZ = 0;
- 
-     function IZ(ZZ) {
-       const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
-       ZZ.reload(fZ, (ZZ => {
-         switch (ZZ.kind) {
-           case aZ.e.Particle:
-             return ZZ.index === aZ.h.Item;
-           case aZ.e.LifeformAtlas:
-             return ZZ.word !== gZ;
-           default:
-             return !0
-         }
-       }))
- ... (20 more removed lines; see GitHub link above)
+       clear() {
+         this.members.clear()
+       }
+     };
+     let Rh = {};
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L839-L841` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L324) · [Before (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L839-L841)

```diff
-       rZ((() => {
-         window.location.replace(ZZ(window.location.href))
-       }))
+       return Rh[hh]
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L845-L852` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L329) · [Before (L845-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L845-L852)

```diff
-       Promise.resolve().then((() => QZ(128))).then((fZ => {
-         let {
-           currentUrl: QZ
-         } = fZ;
-         pZ((() => QZ.mergeSearchParamsInto(ZZ)))
-       }), (() => {
-         pZ((() => ZZ))
-       }))
+       return oh.add(hh)
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L856-L863` → after: `L333-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L333-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L333-L358) · [Before (L856-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L856-L863)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => QZ(2333))).then((fZ => {
-         let {
-           prepareForUnloadWithoutConfirmation: QZ
-         } = fZ;
-         try {
-           QZ()
-         } catch (aZ) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", aZ), window.onbeforeunload = null
+       oh.callEach(hh, "a roster listener")
+     }(0, vh.f)(kh.bb, (hh => {
+       const bh = (0, Oh.c)(kh.bb, hh);
+       if (void 0 === bh) return;
+       const Bh = bh.WO.some((hh => {
+           let {
+             HO: bh,
+             tO: Bh
+           } = hh;
+           return null !== Bh && Zh.has(bh) && Zh.getName(bh) !== Bh
+         })),
+         {
+           added: Vh,
+           removed: vh,
+           settingChanges: Rh
+         } = Zh.apply(bh),
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L865-L869` → after: `L360-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L360-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L360-L393) · [Before (L865-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L865-L869)

```diff
-         ZZ()
-       }), (() => {
-         window.onbeforeunload = null, ZZ()
-       })) : ZZ()
-     }
+         xh.e.replaceAll(hh)
+       }(), Th({
+         kind: "roster",
+         members: oh,
+         settings: nh
+       })
+     })), (0, vh.f)(kh.N, (hh => {
+       const bh = (0, Oh.c)(kh.N, hh);
+       if (void 0 !== bh) {
+         for (const {
+             ZV: hh,
+             RV: Bh,
+             nV: xh
+           }
+           of bh) Rh[hh] = {
+           ...Rh[hh],
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L871` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L395) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L871)

```diff
-   42087: (ZZ, fZ, QZ) => {
+   44833: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L877-L884` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L398-L400) · [Before (L877-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L877-L884)

```diff
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
+       e: () => Xh,
+       g: () => ah,
+       j: () => Nh
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L886-L924` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L402-L413) · [Before (L886-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L886-L924)

```diff
-     var aZ = QZ(7599);
-     const sZ = 30,
-       GZ = 4,
-       pZ = 10,
-       yZ = 5,
-       rZ = 3;
-     let NZ = 0,
-       gZ = [],
-       IZ = !1,
-       CZ = !1,
-       KZ = null,
-       vZ = !1,
-       uZ = Number.NEGATIVE_INFINITY,
-       qZ = [],
-       zZ = [],
-       hZ = [];
- ... (23 more removed lines; see GitHub link above)
+     var xh = Bh(1535),
+       Vh = Bh(402),
+       kh = Bh(87),
+       Oh = Bh(8393),
+       vh = Bh(44382),
+       Zh = Bh(44404),
+       Rh = Bh(42390),
+       nh = Bh(44816),
+       oh = Bh(44810),
+       Wh = Bh(44799),
+       Th = Bh(44414),
+       Hh = Bh(44431);
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L927-L931` → after: `L416-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L416-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L416-L433) · [Before (L927-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L927-L931)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
+       let {
+         deadEId: bh,
+         killerEId: Bh,
+         killerLifeformType: xh,
+         withItem: Vh,
+         killstreak: kh
+       } = hh;
+       return {
+         killer: lh({
+           eId: Bh,
+           lifeformType: xh
+         }),
+         victim: lh({
+           eId: bh
+         }),
+         withItem: Vh,
+ ... (2 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L935-L939` → after: `L437-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L437-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L437-L447) · [Before (L935-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L935-L939)

```diff
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
+       let {
+         killer: bh,
+         victim: Bh,
+         withItem: xh
+       } = hh;
+       return {
+         killer: lh(bh),
+         victim: lh(Bh),
+         withItem: xh,
+         killstreak: 0
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L943` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L451) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L943)

```diff
-       IZ = ZZ
+       Qh && ph((() => "killed" === hh.kind ? th(hh.body) : fh(hh.body)))
```

#### 50. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L946-L947` → after: `L456-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L456-L458) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L946-L947)

```diff
-     function SZ() {
-       return NZ > 0
+     function wh(hh, bh) {
+       var Bh;
+       return Wh.f.has(hh) ? null === (Bh = Wh.f.getSettings(hh)) || void 0 === Bh ? void 0 : Bh[bh] : (0, nh.d)(hh, bh)
```

#### 51. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L951-L955` → after: `L462-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L462-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L462-L497) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L951-L955)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       var bh, Bh, Oh, vh, nh;
+       let {
+         eId: Th,
+         name: Hh,
+         colour: th,
+         lifeformType: fh
+       } = hh;
+       if (void 0 === Th || null === Th || "" === Th) {
+         const hh = Hh || null;
+         return {
+           id: null,
+           shownName: hh,
+           lifeformType: null === hh && null !== fh && void 0 !== fh ? fh : null,
+           colour: th || null,
+           local: !1,
+           realName: null
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L961-L965` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L507) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L961-L965)

```diff
-       return ZZ.costAware
-     }
- 
-     function MZ() {
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       null === Yh ? (ih.length === Ch && ih.shift(), ih.push(hh)) : Yh(hh())
```

#### 53. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L969-L979` → after: `L511-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L511-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L511-L558) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L969-L979)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
-     }
- 
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       Lh || (Lh = !0, (0, Hh.f)(Oh.Mc.PlayerKilled, (hh => {
+         const bh = (0, Th.f)(hh);
+         (0, Th.b)(bh) && ph((() => th(bh)))
+       })), (0, Hh.f)(Oh.Mc.CustomKillfeed, (hh => {
+         const bh = (0, Th.f)(hh);
+         (0, Th.b)(bh) && (0, Th.b)(bh.killer) && (0, Th.b)(bh.victim) && ph((() => fh(bh)))
+       })), (0, Hh.d)((() => {
+         ih = []
+       })))
+     }
+     const Ih = Object.freeze([0, 0, 0]),
+       Jh = [0, 0, 0],
+       Sh = [0, 0, 0],
+       ah = {
+         kill: {
+           watch(hh) {
+ ... (32 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L981` → after: `L560-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L560-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L560-L568) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L981)

```diff
-     }
+   },
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
+     });
+     const xh = 1024,
+       Vh = 1024 * xh;
```

#### 55. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L984-L993` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L571) · [Before (L984-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L984-L993)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
-       }
+       return (hh / Vh).toFixed(1)
```

#### 56. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L996` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L574) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L996)

```diff
-   44799: (ZZ, fZ, QZ) => {
+   44824: (hh, bh, Bh) => {
```

#### 57. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L998` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L576-L578) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L998)

```diff
-       e: () => GZ
+       d: () => vh,
+       e: () => Vh,
+       i: () => Oh
```

#### 58. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1000-L1020` → after: `L580-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L580-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L580-L616) · [Before (L1000-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L1000-L1020)

```diff
-     var aZ = QZ(44805),
-       sZ = QZ(44795);
-     const GZ = new class {
-       constructor(ZZ) {
-         this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(ZZ) {
-         if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const fZ = this.inGame();
-         if (this.game = ZZ, this.update(), this.inGame() !== fZ)
-           for (const QZ of this.gameListeners) QZ()
-       }
-       inGame() {
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(44587);
+     const Vh = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let kh = 0;
+ 
+     function Oh() {
+       kh++
+     }
+     class vh {
+       constructor() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => kh;
+         this.menus = hh, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = hh()
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1023-L1040` → after: `L619-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L619-L632) · [Before (L1023-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L1023-L1040)

```diff
-       unwantedLeave(ZZ) {
-         ZZ && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
-       }
-       rejoinHold() {
-         return this.hold
-       }
-       releaseHold(ZZ) {
-         null !== ZZ && ZZ === this.hold && this.release()
-       }
-       release() {
-         if (null === this.hold) return;
-         const ZZ = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
-       }
- ... (2 more removed lines; see GitHub link above)
+       listen() {
+         const hh = hh => {
+             this.blurred(hh.timeStamp)
+           },
+           bh = hh => {
+             this.focused(hh.timeStamp)
+           };
+         window.addEventListener("blur", hh), window.addEventListener("focus", bh);
+         const Bh = (0, xh.C)(((hh, bh) => {
+           this.lockChanged(hh, (0, xh.f)(), bh)
+         }));
+         this.unlisten = () => {
+           window.removeEventListener("blur", hh), window.removeEventListener("focus", bh), Bh()
+         }
```

#### 60. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1042-L1043` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L634-L636) · [Before (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L1042-L1043)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       stop() {
+         var hh;
+         null === (hh = this.unlisten) || void 0 === hh || hh.call(this), this.unlisten = null
```

#### 61. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1045-L1060` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L638) · [Before (L1045-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/307.js#L1045-L1060)

```diff
-     }(sZ.e)
-   },
-   44789: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   44772: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   44779: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
-   44769: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
-   },
-   44784: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   44747: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return "string" === typeof ZZ ? ZZ : ZZ.key
+   42076: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
+       const xh = document.createElement("canvas");
+       return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
+     }
+ 
+     function Vh(hh, bh) {
+       return hh.getContext("2d", bh)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L10` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L15-L21) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L9-L10)

```diff
-       b: () => sZ,
-       d: () => aZ
+       e: () => Vh,
+       f: () => xh
+     })
+   },
+   42353: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L39` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L23-L32) · [Before (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L12-L39)

```diff
-     class sZ {
-       constructor(ZZ, fZ) {
-         this.layout = fZ, this.layers = new Map;
-         const QZ = ZZ.split("\n"),
-           aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
-         QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
-           this.layers.set(ZZ, fZ)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
-       }
-       cell(ZZ, fZ) {
-         const QZ = this.layers.get(ZZ);
-         if (void 0 === QZ) return null;
-         const {
-           blockAtlasUrls: aZ,
-           imagesPerAtlas: sZ,
-           blockAtlasWidth: GZ
- ... (12 more removed lines; see GitHub link above)
+     const xh = 1 << 20,
+       Vh = 1 << 21,
+       kh = 1024,
+       Oh = 2048;
+ 
+     function vh(hh, bh, Bh) {
+       const vh = hh + xh,
+         Zh = bh + kh,
+         Rh = Bh + xh;
+       return vh < 0 || vh >= Vh || Rh < 0 || Rh >= Vh || Zh < 0 || Zh >= Oh ? -1 : (vh * Vh + Rh) * Oh + Zh
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L35) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L42)

```diff
-   44752: (ZZ, fZ, QZ) => {
+   42348: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L46-L47` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L38-L39) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L46-L47)

```diff
-       g: () => gZ,
-       j: () => IZ,
+       e: () => Oh,
+       i: () => Vh,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L49` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L41-L43) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L49)

```diff
-       n: () => NZ,
+       m: () => nh,
+       o: () => Rh,
+       p: () => Zh,
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L52-L65` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L46-L47) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L52-L65)

```diff
-     var aZ = QZ(2275),
-       sZ = QZ(23);
-     const GZ = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     Bh(6290);
+     Bh(42353);
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L67-L69` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L49) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L67-L69)

```diff
-     function pZ() {
-       return (0, aZ.l)("frame")
-     }
+     function xh(hh) {}
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L71-L80` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L51) · [Before (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L71-L80)

```diff
-     function yZ(ZZ, fZ) {
-       if (!pZ()) return fZ();
-       const QZ = performance.now();
-       try {
-         return fZ()
-       } finally {
-         const fZ = performance.now() - QZ;
-         GZ[ZZ] += fZ, GZ.maxMs = Math.max(GZ.maxMs, fZ)
-       }
-     }
+     function Vh(hh) {}
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L82-L84` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L53) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L82-L84)

```diff
-     function rZ(ZZ) {
-       pZ() && (ZZ ? GZ.modelPageDraws++ : GZ.pageDraws++)
-     }
+     function kh(hh) {}
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L86-L88` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L55) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L86-L88)

```diff
-     function NZ() {
-       pZ() && GZ.workerDraws++
-     }
+     function Oh(hh) {}
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L90-L92` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L57) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L90-L92)

```diff
-     function gZ() {
-       pZ() && GZ.workerAskedMs < 0 && (GZ.workerAskedMs = performance.now())
-     }
+     function vh(hh) {}
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L94-L97` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L59) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L94-L97)

```diff
-     function IZ() {
-       pZ() && GZ.workerStartedMs < 0 && (GZ.workerStartedMs = performance.now())
-     }
-     let CZ = null;
+     function Zh(hh, bh, Bh) {}
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L99-L101` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L61) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L99-L101)

```diff
-     function KZ() {
-       return CZ
-     }
+     function Rh(hh) {}
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L103-L113` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L63) · [Before (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L103-L113)

```diff
-     function vZ() {
-       return {
-         ...GZ
-       }
-     }
-     sZ.l.subscribe("gameJoined", (() => {
-       pZ() && (GZ.maxMs = 0, CZ = {
-         atJoin: vZ(),
-         joinedMs: performance.now()
-       })
-     }))
+     function nh(hh) {}
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L115` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L65) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L115)

```diff
-   44742: (ZZ, fZ, QZ) => {
+   42337: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L117` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L67) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L117)

```diff
-       c: () => DZ,
+       e: () => ih,
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L123-L129` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L71-L81) · [Before (L123-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L123-L129)

```diff
-       o: () => XZ
-     });
-     var aZ = QZ(806),
-       sZ = QZ(116);
-     const GZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(2), QZ.b), {
-       name: "blockIconWorker",
-       type: "module"
+       p: () => Fh,
+       r: () => Ch,
+       t: () => wh,
+       x: () => lh,
+       z: () => Jh,
+       A: () => yh,
+       D: () => Lh,
+       G: () => Dh,
+       I: () => Mh,
+       M: () => sh,
+       P: () => zh
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L150` → after: `L83-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L83-L181) · [Before (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L131-L150)

```diff
-     var pZ = QZ(1149),
-       yZ = QZ(3071),
-       rZ = QZ(44747),
-       NZ = QZ(44752);
-     const gZ = 1e4,
-       IZ = 3e4,
-       CZ = 2e3,
-       KZ = 1e4;
-     let vZ = null,
-       uZ = null,
-       qZ = null,
-       zZ = 0,
-       hZ = !1,
-       oZ = 0;
-     const nZ = new Map;
-     let JZ = null;
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(8389),
+       Vh = Bh(42340),
+       kh = (Bh(42348), Bh(6));
+     class Oh {
+       constructor(hh, bh) {
+         this.memory = hh, this.access = bh, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new kh.h(0), this.f32 = new kh.e(0), this.u8 = new kh.b(0), this.dataView = new kh.g(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, kh.K)(this.memory()), this.u32 = new kh.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new kh.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new kh.b(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, kh.K)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L153-L161` → after: `L184-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L184-L211) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L153-L161)

```diff
-       const fZ = new Promise(((fZ, QZ) => {
-         const aZ = new Image;
-         aZ.crossOrigin = "anonymous", aZ.fetchPriority = "high", aZ.onload = () => {
-           fZ(aZ)
-         }, aZ.onerror = () => {
-           QZ(new Error(`A block icon's texture did not load: ${ZZ.slice(0,100)}`))
-         }, aZ.src = ZZ
-       }));
-       return (0, yZ.f)(fZ)
+       if (0 === hh) return vh;
+       const bh = new kh.b(xh.oc);
+       for (let Bh = 0; Bh < xh.oc; Bh++) bh[Bh] = hh >>> 8 * Bh & 255;
+       return bh
+     }
+     class Rh {
+       constructor(hh, bh) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Oh(bh, {
+           ptr: () => hh.wH(),
+           capacity: () => hh.M_(),
+           reserve: bh => hh.Hhh(bh)
+         }), this.net = new Oh(bh, {
+           ptr: () => hh.bhh(),
+           capacity: () => hh.hhh(),
+           reserve: bh => hh.thh(bh)
+         }), this.worker = new Oh(bh, {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L164-L171` → after: `L240-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L240-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L240-L263) · [Before (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L164-L171)

```diff
-     function LZ(ZZ) {
-       let fZ = WZ.get(ZZ);
-       if (void 0 === fZ) {
-         fZ = (0, pZ.i)(SZ(ZZ), KZ, "the block atlas sheet timed out"), WZ.set(ZZ, fZ);
-         const QZ = () => {
-           WZ.delete(ZZ)
-         };
-         fZ.then(QZ, QZ)
+     function sh(hh, bh) {
+       hh.forEachWorkerOut(((Bh, Vh, kh) => {
+         if ((0, xh.se)(Bh)) try {
+           var Oh;
+           null === (Oh = bh.worldgen) || void 0 === Oh || Oh.take(Bh, kh)
+         } catch (Zh) {
+           hh.crash(Lh, Zh)
+         } else try {
+           var vh;
+           null === (vh = bh.mesh) || void 0 === vh || vh.take(Bh, Vh, kh)
+         } catch (Zh) {
+           hh.crash(Fh, Zh)
+         }
+       }))
+     }
+     const qh = 1048576;
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L177-L180` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L269) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L177-L180)

```diff
-       var fZ, QZ;
-       hZ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ZZ}`), hZ = !0, null === (fZ = vZ) || void 0 === fZ || fZ.terminate(), vZ = null, uZ = null, cZ.clear(), AZ.clear(), bZ.clear();
-       for (const aZ of nZ.values()) aZ(null);
-       nZ.clear(), null === (QZ = JZ) || void 0 === QZ || QZ()
+       return Nh.has(hh.site) ? hh.error instanceof WebAssembly.RuntimeError || (0, Vh.k)(hh.error) : !ch.has(hh.site) && hh.error instanceof Error
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L183-L184` → after: `L280-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L280-L294) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L183-L184)

```diff
-     function MZ() {
-       return null !== uZ
+     function Mh(hh, bh) {
+       const {
+         site: Bh,
+         error: Vh,
+         header: kh
+       } = hh, Oh = kh ? (0, xh.oe)(kh.lastError) : "noFrame", vh = `CORE-${Bh===mh?Oh:Bh}`, Zh = null === Vh || void 0 === Vh ? "" : ` ${(0,Th.e)(Vh)}`, Rh = {
+         site: Bh,
+         wasmBuild: bh.wasm,
+         clientVersion: bh.client
+       };
+       return kh && (Rh.status = String(kh.status), Rh.lastError = Oh, Rh.lastErrorCode = String(kh.lastError), Rh.lastErrorDetail = String(kh.lastErrorDetail), Rh.errorCount = String(kh.errorCount), Rh.frameIndex = String(kh.frameIndex), Rh.tickIndex = String(kh.tickIndex)), {
+         code: vh,
+         message: `core ${Bh}, last error ${Oh};${Zh}`,
+         details: Rh
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L186-L190` → after: `L296-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L296-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L296-L333) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L186-L190)

```diff
- 
-     function XZ() {
-       return (0, NZ.g)(), qZ ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === aZ.c.ios_icon_worker_v1 && (0, sZ.isWebKit)()) return;
+     class Eh {
+       constructor(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = hh, this.memory = bh, this.handlers = Bh, this.webGpu = xh, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames =  … [truncated]
+           ptr: 0,
+           len: 0,
+           net: eh,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Rh(hh, bh)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L194` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L335) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L192-L194)

```diff
-           vZ = await async function() {
-             return await GZ.ready(), GZ.start()
-           }()
+           return this.core.R0(hh)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L196` → after: `L337-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L337-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L337-L433) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L196)

```diff
-           return void eZ(`did not start (${String(yZ)})`)
+           return this.crash(Kh, bh), Xh
+         }
+       }
+       get isStopped() {
+         return this.stopped
+       }
+       frame(hh, bh) {
+         var Bh;
+         let kh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: Oh,
+           net: vh,
+           worker: Zh,
+           cmd: Rh
+ ... (81 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L198-L211` → after: `L435-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L435-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L435-L475) · [Before (L198-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L198-L211)

```diff
-         let ZZ = () => {};
-         const fZ = new Promise((fZ => {
-           ZZ = fZ
-         }));
-         vZ.onmessage = fZ => {
-           let {
-             data: QZ
-           } = fZ;
-           if ("started" === QZ.type) uZ = vZ, (0, NZ.j)(), ZZ();
-           else if ("failed" === QZ.type) eZ(`failed a draw (${QZ.message})`);
-           else {
-             var aZ;
-             const ZZ = nZ.get(QZ.id);
-             ZZ && ("drawn" === QZ.type && (0, NZ.n)(), ZZ(QZ), nZ.delete(QZ.id)), null === (aZ = JZ) || void 0 === aZ || aZ()
+         for (const kh of this.envEvents) {
+           if (this.stopped) return !1;
+           try {
+             var Bh, xh;
+             null === (Bh = (xh = this.handlers).onEnvEvent) || void 0 === Bh || Bh.call(xh, kh)
+           } catch (Vh) {
+             return this.crashOn(Ih, Vh), !1
+           }
+         }
+         return !this.stopped
+       }
+       setEventWalker(hh) {
+         this.eventWalker = hh
+       }
+       get afterWalkMs() {
+         var hh;
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L218` → after: `L477-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L477-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L477-L516) · [Before (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L213-L218)

```diff
-         }, vZ.onerror = fZ => {
-           fZ.preventDefault(), eZ(`stopped (${fZ.message||"its script did not load or run"})`), ZZ()
-         };
-         const QZ = `did not start in ${IZ/1e3} s`;
-         await (0, pZ.i)(fZ, IZ, QZ).catch((() => {
-           eZ(QZ)
+           kh > 0 && this.unsentOptions.splice(0, kh)
+         } catch (bh) {
+           return this.crash(lh, bh), !1
+         }
+         return !0
+       }
+       setHoldDraws(hh) {
+         this.drawsHeld = hh
+       }
+       setUiPrefs(hh) {
+         this.unsentUiPrefs = {
+           ...hh
+         }
+       }
+       setEnvPrefs(hh) {
+         this.unsentEnvPrefs = {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L220-L233` → after: `L518-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L518-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L518-L890) · [Before (L220-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L220-L233)

```diff
-       }(), qZ
-     }
- 
-     function dZ() {
-       if (null !== JZ || 0 === nZ.size) return;
-       const ZZ = new Promise((ZZ => {
-           JZ = ZZ
-         })),
-         fZ = `did not answer in ${gZ/1e3} s`;
-       (0, pZ.i)(ZZ, gZ, fZ).then((() => {
-         JZ = null, dZ()
-       }), (() => {
-         JZ = null, eZ(fZ)
-       }))
+       }
+       addDistanceInUse() {
+         const hh = this.callCore("addDistanceInUse", null, (hh => hh.K9()));
+         return 0 === hh ? null : hh
+       }
+       setChunkAddDistance(hh, bh) {
+         return this.callCore("setChunkAddDistance", !1, (Bh => Bh.Yhh(hh, bh)))
+       }
+       setGameHost(hh) {
+         return this.callCore("setGameHost", !1, (bh => (bh.q_(hh), this.gameHost = hh, !0)))
+       }
+       setAntiCheatProbes(hh) {
+         return this.callCore("setAntiCheatProbes", !1, (bh => bh.lhh(hh)))
+       }
+       setAmbientOcclusion(hh) {
+         this.callCore("setAmbientOcclusion", void 0, (bh => {
+ ... (357 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L238` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L907) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L237-L238)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       ZZ.postMessage(fZ, QZ)
+       hh !== kh.e.Joined ? (vh ??= bh, Rh ||= null !== Zh) : Zh = bh
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L245` → after: `L910-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L910-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L910-L944) · [Before (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L241-L245)

```diff
-     function tZ(ZZ, fZ, QZ) {
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
-         ZZ.get(fZ) === aZ && ZZ.delete(fZ)
-       })), ZZ.set(fZ, aZ)), aZ
+     function oh(hh) {
+       const bh = hh.webGpu ? (0, Vh.i)() : null;
+       if (null === bh || null === vh || null === Zh) return;
+       const Bh = Zh - vh;
+       (0, xh.O)(Rh ? [{
+         value: "warm_rejoined",
+         amount: Bh
+       }] : function(hh, bh, Bh) {
+         if (!hh) return [{
+           value: "warm_app",
+           amount: Bh
+         }];
+         if (0 === bh.length) return [{
+           value: "warm_unstarted",
+           amount: Bh
+         }];
+ ... (19 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L247-L253` → after: `L946-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L946-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L946-L954) · [Before (L247-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L247-L253)

```diff
-     async function iZ(ZZ, fZ, QZ) {
-       try {
-         const aZ = await createImageBitmap(fZ);
-         EZ(ZZ, QZ(aZ), [aZ])
-       } catch (aZ) {
-         eZ(`could not take an image (${String(aZ)})`)
-       }
+   },
+   42364: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = {
+       Home: 0,
+       Play: 1,
+       Joined: 2
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L256-L290` → after: `L965-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L965-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L965-L968) · [Before (L256-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L256-L290)

```diff
-     function HZ(ZZ, fZ) {
-       const QZ = (0, rZ.d)(fZ);
-       return tZ(cZ, QZ, (async () => {
-         if ("string" !== typeof fZ) try {
-           return void await
-           function(ZZ, fZ) {
-             let {
-               sheetUrl: QZ,
-               key: aZ,
-               top: sZ,
-               size: GZ
-             } = fZ, pZ = AZ.get(QZ);
-             if (void 0 === pZ) {
-               const fZ = [];
-               pZ = {
-                 cells: fZ,
- ... (19 more removed lines; see GitHub link above)
+     function kh(hh) {
+       Vh = {
+         scanned: !1
+       };
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L292-L297` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L970) · [Before (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L292-L297)

```diff
-         const aZ = await createImageBitmap(await LZ(fZ));
-         EZ(ZZ, {
-           type: "sheet",
-           bitmap: aZ,
-           cells: QZ
-         }, [aZ])
+         return hh()
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L299` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L972) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L299)

```diff
-         AZ.delete(fZ)
+         Vh = null
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L302-L303` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L975-L976) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L302-L303)

```diff
-     async function UZ(ZZ, fZ) {
-       XZ();
+ 
+     function Oh() {
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L305-L308` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L978-L980) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L305-L308)

```diff
-       if (null === QZ) return null;
-       if (await ZZ(QZ), uZ !== QZ) return null;
-       const aZ = await kZ(QZ, fZ);
-       return "drawn" === (null === aZ || void 0 === aZ ? void 0 : aZ.type) ? aZ.url : null
+       if (null === hh) return (0, xh.b)();
+       const bh = (0, xh.b)(!hh.scanned);
+       return hh.scanned = !0, bh
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L310-L315` → after: `L982-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L982-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L982-L990) · [Before (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L310-L315)

```diff
- 
-     function kZ(ZZ, fZ, QZ) {
-       const aZ = ++oZ;
-       return new Promise((sZ => {
-         nZ.set(aZ, sZ), EZ(ZZ, fZ(aZ), QZ), dZ()
-       }))
+   },
+   42500: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L317-L344` → after: `L992-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L992-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L992-L1004) · [Before (L317-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L317-L344)

```diff
-     async function VZ(ZZ, fZ, QZ) {
-       const aZ = XZ();
-       if (hZ) return "no_worker";
-       if (zZ > 0) return "late";
-       let sZ = !1;
-       const GZ = (async () => {
-         var GZ;
-         if (null === uZ && await aZ, null === uZ || sZ) return "no_worker";
-         const pZ = ZZ.slice(),
-           yZ = await kZ(uZ, (ZZ => ({
-             type: "levels",
-             id: ZZ,
-             png: pZ,
-             flipY: fZ,
-             bleed: QZ
-           })), [pZ.buffer]);
- ... (12 more removed lines; see GitHub link above)
+   },
+   42433: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Rh,
+       e: () => Oh,
+       i: () => vh,
+       j: () => kh
+     });
+     var xh = Bh(6322),
+       Vh = Bh(6316);
+ 
+     function kh(hh) {
+       return null !== hh && void 0 !== hh && hh.sunShadow ? "all" : null !== hh && void 0 !== hh && hh.airShadow ? "air" : "none"
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L347-L354` → after: `L1007-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1007-L1010) · [Before (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L347-L354)

```diff
-     function DZ(ZZ, fZ, QZ) {
-       return UZ((fZ => Promise.all([ZZ.top, ZZ.left, ZZ.right].map((ZZ => HZ(fZ, ZZ))))), (aZ => {
-         const {
-           top: sZ,
-           left: GZ,
-           right: pZ,
-           itemType: yZ
-         } = ZZ;
+     function Oh(hh, bh) {
+       if (void 0 === hh.builtIn) return function(hh, bh) {
+         const Bh = hh.filter((hh => (0, xh.p)([hh], bh))),
+           Vh = hh => Bh.some((bh => bh[hh]));
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L356-L363` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1012-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1012-L1014) · [Before (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L356-L363)

```diff
-           type: "draw",
-           id: aZ,
-           top: (0, rZ.d)(sZ),
-           left: (0, rZ.d)(GZ),
-           right: (0, rZ.d)(pZ),
-           itemType: yZ,
-           size: fZ,
-           outlineWidth: QZ
+           sceneDepth: Vh("sceneDepth"),
+           sunShadow: Vh("sunShadow"),
+           airShadow: Vh("airShadow")
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L365` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1016-L1021) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L365)

```diff
-       }))
+       }(hh.variants, bh);
+       return {
+         sceneDepth: (0, Vh.i)(bh) && Vh.c[hh.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L368-L388` → after: `L1024-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1024-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1024-L1035) · [Before (L368-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L368-L388)

```diff
-     function YZ(ZZ, fZ, QZ, aZ) {
-       return UZ((QZ => function(ZZ, fZ, QZ) {
-         return tZ(bZ, fZ, (async () => {
-           const {
-             texture: aZ,
-             ...sZ
-           } = await QZ();
-           await iZ(ZZ, await SZ(aZ), (ZZ => ({
-             type: "model",
-             name: fZ,
-             bitmap: ZZ,
-             geometry: sZ
-           })))
-         }))
-       }(QZ, ZZ, fZ)), (fZ => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function vh(hh, bh) {
+       return bh && function(hh) {
+         return Zh.test(hh)
+       }(hh) ? `${hh}_spot` : hh
+     }
+     const Zh = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function Rh(hh) {
+       if (void 0 === hh.builtIn) return "compiled";
+       const bh = hh.plantless ? "builtin_plantless" : "builtin",
+         Bh = (0, Vh.h)(hh.builtIn);
+       return 0 === Bh ? bh : `${bh}_levers${Bh}`
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L391` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1038) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L391)

```diff
-   42108: (ZZ, fZ, QZ) => {
+   42001: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L393` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1040-L1042) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L393)

```diff
-       d: () => sZ
+       b: () => vh,
+       c: () => kh,
+       e: () => Rh
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L395-L434` → after: `L1044-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1044-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1044-L1062) · [Before (L395-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L395-L434)

```diff
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
-         this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
-       }
-       ready() {
-         if (null === this.fetched) {
- ... (24 more removed lines; see GitHub link above)
+     var xh = Bh(6);
+     const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function kh(hh) {
+       if (hh instanceof WebAssembly.RuntimeError) return !0;
+       const bh = hh instanceof Error ? hh.stack : void 0;
+       return "string" === typeof bh && Vh.test(bh)
+     }
+     const Oh = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function vh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(hh instanceof Error) || !Oh.test(hh.message)) return {};
+       if (!("detached" in Bh)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L436-L469` → after: `L1064-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1064-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1064-L1077) · [Before (L436-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/308.js#L436-L469)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (18 more removed lines; see GitHub link above)
+     }
+     const Zh = 500;
+ 
+     function Rh(hh) {
+       let bh = "[object Object]";
+       try {
+         bh = String(hh)
+       } catch {}
+       if ("[object Object]" !== bh) return bh;
+       try {
+         var Bh, xh;
+         return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
+       } catch {
+         return bh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   42114: (ZZ, fZ, QZ) => {
+   42019: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       rasterNametag: () => pZ
+       ITEM_FILES_WITHOUT_SPRITE: () => vh,
+       ITEM_SPRITES: () => kh,
+       ITEM_SPRITES_WITHOUT_FILE: () => Oh,
+       ITEM_SPRITE_RUNS: () => Vh,
+       MAX_SPRITE_ITEM_ID: () => xh
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L50` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L12-L16) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/309.js#L8-L50)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (27 more removed lines; see GitHub link above)
+     const xh = 14758,
+       Vh = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       kh = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Oh = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       vh = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   44970: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ
+   42061: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rasterNametag: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L26` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L8-L33) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L8-L26)

```diff
-     var aZ = QZ(42589),
-       sZ = QZ(2662),
-       GZ = QZ(5046);
-     const pZ = 1e3;
- 
-     function yZ(ZZ) {
-       let fZ;
-       const QZ = () => {
-           clearTimeout(fZ);
-           const ZZ = (0, GZ.x)(),
-             QZ = (0, aZ.i)(ZZ);
-           null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
-         },
-         yZ = () => {
-           ZZ(), QZ()
-         },
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(42065),
+       Vh = Bh(42067),
+       kh = Bh(42162);
+     async function Oh(hh) {
+       var bh;
+       await kh.k.load();
+       const Bh = {
+           name: hh.name,
+           info: null,
+           colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
+           ranks: hh.ranks,
+           effects: [],
+           health: null,
+           cv: null,
+           hideNameSeed: null,
+           player: !hh.isYou && void 0 === hh.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L30-L34` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L37-L43) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L30-L34)

```diff
-   44962: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       g: () => pZ,
-       h: () => sZ
+   42022: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       holdPreviewsLow: () => kh.g,
+       openLiveFigure: () => Lh,
+       pageRenderBackend: () => wh.K,
+       rasterNametag: () => mh.rasterNametag,
+       yoursOnly: () => lh
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L36-L75` → after: `L45-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L45-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L45-L55) · [Before (L36-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L36-L75)

```diff
-     var aZ = QZ(42144);
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const aZ of ZZ) {
-         var QZ;
-         if (aZ) fZ.set(aZ.currency, (null !== (QZ = fZ.get(aZ.currency)) && void 0 !== QZ ? QZ : 0) + aZ.amount)
-       }
-       return [...fZ].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           currency: fZ,
-           amount: QZ
-         }
-       }))
-     }
- ... (24 more removed lines; see GitHub link above)
+     var xh = Bh(3675),
+       Vh = Bh(39863),
+       kh = Bh(42027),
+       Oh = Bh(42033),
+       vh = Bh(6147),
+       Zh = Bh(6950);
+     var Rh = Bh(42041),
+       nh = Bh(42048);
+     const oh = 16,
+       Wh = 40;
+     let Th = null;
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L78-L83` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L58-L73) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L78-L83)

```diff
-       const QZ = [ZZ.newLevel, fZ.newLevel].filter((ZZ => null !== ZZ));
-       return {
-         keys: [...ZZ.keys, ...fZ.keys],
-         xp: ZZ.xp + fZ.xp,
-         rewards: sZ([...ZZ.rewards, ...fZ.rewards]),
-         newLevel: 0 === QZ.length ? null : Math.max(...QZ)
+       let {
+         canvas: Bh,
+         x: xh,
+         width: Vh
+       } = hh;
+       if (0 === Vh || 0 === Bh.height) return null;
+       if (Th ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Th) return null;
+       const kh = Th.canvas;
+       kh.height = Math.min(Bh.height, bh), kh.width = Math.max(1, Math.round(Vh * kh.height / Bh.height));
+       const Oh = Th;
+       return Oh.imageSmoothingQuality = "high", Oh.drawImage(Bh, xh, 0, Vh, Bh.height, 0, 0, kh.width, kh.height), {
+         cols: kh.width,
+         rows: kh.height,
+         pixels: Oh.getImageData(0, 0, kh.width, kh.height).data
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L86-L124` → after: `L76-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L76-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L76-L143) · [Before (L86-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L86-L124)

```diff
-   },
-   44931: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => qZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
-       GZ = QZ(42574),
-       pZ = QZ(42606),
-       yZ = QZ(44939),
-       rZ = QZ(39965),
-       NZ = QZ(42589),
-       gZ = QZ(42144),
-       IZ = QZ(44946),
-       CZ = QZ(4761);
-     class KZ {
- ... (23 more removed lines; see GitHub link above)
+     var th = Bh(747),
+       fh = Bh(5248);
+     const Xh = 30,
+       Kh = 1e4;
+     var mh = Bh(42061),
+       wh = Bh(42200);
+     const lh = !1,
+       Ch = (ih = {
+         joinedAt: kh.B,
+         playable: kh.F
+       }, {
+         minGapMs: () => {
+           const hh = ih.joinedAt();
+           return null !== hh && Yh() - hh >= 1500 && !ih.playable() ? 1e3 : 250
+         },
+         now: Yh = () => performance.now()
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L126-L148` → after: `L145-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L145-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L145-L207) · [Before (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L126-L148)

```diff
-           return this.isUnclaimed(fZ) && (null === ZZ || (null === (QZ = (0, aZ.i)(fZ)) || void 0 === QZ ? void 0 : QZ.scope) === ZZ)
-         })).sort(((ZZ, fZ) => this.record.unlocks[ZZ] - this.record.unlocks[fZ]))
-       }
-       getClaimableKeys(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return this.getUnclaimedKeys(fZ).filter((fZ => this.pC.givesClaimAt(fZ, ZZ)))
-       }
-       getCounter(ZZ, fZ) {
-         var QZ;
-         return ZZ === sZ.pb && sZ.G.includes(fZ) ? this.getDerivedCounters()[fZ] : null !== (QZ = this.record.counters[(0, aZ.e)(ZZ, fZ)]) && void 0 !== QZ ? QZ : 0
-       }
-       getDerivedCounters() {
-         const {
-           shown: ZZ
-         } = this.release;
-         let fZ = 0;
- ... (7 more removed lines; see GitHub link above)
+           hh.setCosmetic(Oh, null !== (xh = bh.cosmetics[Oh]) && void 0 !== xh ? xh : (0, fh.c)(Oh))
+         }
+         const Vh = Promise.all(th.y.map((bh => hh.untilDrawn(bh)))).then((() => {
+             var bh;
+             return null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh)
+           })).then((() => !0)),
+           kh = new Promise((hh => {
+             setTimeout((() => {
+               Bh((() => {
+                 hh(!1)
+               }))
+             }), Kh)
+           }));
+         return Promise.race([Vh, kh])
+       }(Th, bh, kh.c))).then((async hh => {
+         if (!mh && Th.isReady() && (ph = hh, await Ih() && hh)) return (0, Rh.f)(Th.dev.canvas(), (() => !mh && Th.isReady()), Zh, Xh, dh(!1))
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L350-L353` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L212-L216) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L350-L353)

```diff
-   44959: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AchievementClientState: () => hZ,
-       achievementClientState: () => JZ
+   42033: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh,
+       e: () => Vh,
+       g: () => Oh
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L355-L847` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L218-L220) · [Before (L355-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L355-L847)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(23),
-       GZ = QZ(42574),
-       pZ = QZ(43044),
-       yZ = QZ(42606),
-       rZ = QZ(4768),
-       NZ = QZ(44946),
-       gZ = QZ(44944),
-       IZ = QZ(44962),
-       CZ = QZ(44970),
-       KZ = QZ(44931),
-       vZ = QZ(2637),
-       uZ = QZ(1756),
-       qZ = QZ(1764);
-     class zZ {
-       constructor() {
- ... (477 more removed lines; see GitHub link above)
+     const xh = 4e5,
+       Vh = 16e5,
+       kh = 2;
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L850-L948` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L223-L225) · [Before (L850-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/310.js#L850-L948)

```diff
-       return rZ(ZZ).filter((aZ => {
-         const sZ = ZZ.achievements[aZ].progress;
-         return (null === sZ || void 0 === sZ ? void 0 : sZ.counter) === fZ && sZ.target > QZ
-       }))
-     }
- 
-     function IZ(ZZ) {
-       const fZ = fZ => (0, sZ.g)(ZZ.scope, fZ),
-         QZ = fZ => (0, sZ.g)(ZZ.scope, fZ, "counter");
-       return Object.keys(ZZ.achievements).every(fZ) && Object.keys(ZZ.counters).every(QZ) ? ZZ : {
-         ...ZZ,
-         achievements: (0, aZ.n)(ZZ.achievements, fZ),
-         counters: (0, aZ.n)(ZZ.counters, QZ)
-       }
-     }
-     class CZ {
- ... (83 more removed lines; see GitHub link above)
+       let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
+       const Rh = Math.max(0, Vh, hh) * Math.max(0, Oh, bh) * Zh * Zh;
+       return Rh > vh && (Zh *= Math.sqrt(vh / Rh)), [Math.max(1, Math.floor(Math.max(0, hh) * Zh)), Math.max(1, Math.floor(Math.max(0, bh) * Zh))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L4-L785) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   42213: (ZZ, fZ, QZ) => {
+   44761: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => oh
+     });
+     var xh = Bh(1600),
+       Vh = Bh(1204);
+     const kh = "canvas gave no texture",
+       Oh = 8,
+       vh = 5,
+       Zh = "canvasTextureLines",
+       Rh = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function nh(hh) {
+       try {
+         var bh;
+         const Bh = Number(null !== (bh = sessionStorage.getItem(Zh)) && void 0 !== bh ? bh : 0);
+ ... (766 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L7` → after: `L787-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L787-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L787-L830) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/311.js#L6-L7)

```diff
-       return QZ(42221)
-     }
+       return (0, Vh.o)().catch((() => null))
+     }
+ 
+     function Zh(hh, bh, Bh) {
+       return Rh(hh, (async () => {
+         var hh;
+         const Bh = await vh(),
+           xh = null === Bh ? null : bh(Bh),
+           Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.slice(xh.lastIndexOf("/") + 1)) && void 0 !== hh ? hh : null;
+         return "Player_Atlas" === Vh ? null : Vh
+       }), Bh)
+     }
+     async function Rh(hh, bh, Bh) {
+       if (null !== hh) {
+         const Bh = await bh(),
+           xh = null === Bh ? null : hh.textureUrl(Bh);
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L15` → after: `L833-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L833-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L833-L875) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/311.js#L10-L15)

```diff
-       return QZ(42230)
-     }
- 
-     function GZ(ZZ) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
+       Zh((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function kh() {
+       return new Promise((() => {}))
+     }
+ 
+     function Oh(hh) {
+       Zh((() => {
+         window.location.replace(hh(window.location.href))
+       }))
+     }
+ 
+     function vh(hh) {
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L26` → after: `L882-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L882-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L882-L1064) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/311.js#L19-L26)

```diff
-       h: () => sZ
-     })
-   },
-   42221: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   42230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+       j: () => Jh,
+       l: () => Qh,
+       n: () => lh,
+       q: () => ih,
+       s: () => wh,
+       t: () => ah,
+       w: () => Lh
+     });
+     var xh = Bh(7639);
+     const Vh = 30,
+       kh = 4,
+       Oh = 10,
+       vh = 5,
+       Zh = 3;
+     let Rh = 0,
+       nh = [],
+ ... (167 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L918` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L4-L918)

```diff
-   42259: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => sZ
-     });
-     const aZ = "renderer",
-       sZ = "bloxdRenderer"
-   },
-   42254: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => nQ,
-       f: () => hf,
-       h: () => Nf,
-       l: () => AQ,
-       n: () => Lf,
-       o: () => Vf,
- ... (899 more removed lines; see GitHub link above)
+   44696: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L920-L951` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L6) · [Before (L920-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L920-L951)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
-         QZ = arguments.length > 2 ? arguments[2] : void 0;
-       return fZ ? function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
-           QZ = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
-             sZ = (0, ff.f)(ZZ, QZ),
-             GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
-           return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
-             var QZ;
-             fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
-           })), GZ
-         } catch {
-           return !1
-         }
- ... (16 more removed lines; see GitHub link above)
+       return `hidden ${hh.changes} changes, ${Math.round(hh.hiddenMs)} ms`
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1109-L1110` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L10) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1109-L1110)

```diff
-       h: () => sZ,
-       j: () => GZ
+       i: () => xh
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1122-L1132` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L13-L14) · [Before (L1122-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1122-L1132)

```diff
-       constructor(ZZ) {
-         var fZ, QZ;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
-           var fZ;
-           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
-         }, this.onRestored = () => {
-           var ZZ;
-           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
-         };
-         const aZ = ZZ;
-         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1134-L1150` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L16-L17) · [Before (L1134-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1134-L1150)

```diff
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const ZZ = Date.now();
-         return new Promise((fZ => {
-           let QZ = null;
-           const sZ = ZZ => {
-               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
-             },
-             GZ = () => {
-               if (this.restoredSeen) return void sZ("restored");
-               null !== QZ && clearTimeout(QZ);
-               const fZ = Date.now() - ZZ,
-                 pZ = this.lossSeen ? aZ : 1e3;
-               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
-             };
-           this.wake = GZ, GZ()
- ... (1 more removed lines; see GitHub link above)
+       changed(hh) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = hh : this.hiddenSinceMs >= 0 && (this.hiddenMs += hh - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1152-L1154` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L19-L23) · [Before (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1152-L1154)

```diff
-       stop() {
-         var ZZ, fZ;
-         this.wake = null, null === (ZZ = this.target) || void 0 === ZZ || ZZ.removeEventListener("webglcontextlost", this.onLost), null === (fZ = this.target) || void 0 === fZ || fZ.removeEventListener("webglcontextrestored", this.onRestored)
+       totals(hh) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? hh - this.hiddenSinceMs : 0)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1218` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L26-L27) · [Before (L1157-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1157-L1218)

```diff
-   },
-   42316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       g: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(1631),
-       sZ = QZ(1018);
-     const GZ = "wasmNoContextWaited",
-       pZ = "wasmNoContextBlockedAt",
-       yZ = sZ.c + 1e4;
- 
-     function rZ(ZZ, fZ) {
-       return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
-     }
- ... (46 more removed lines; see GitHub link above)
+   },
+   44698: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1220-L1226` → after: `L29-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L29-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L29-L62) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1220-L1226)

```diff
-       var fZ;
-       const QZ = (0, sZ.pageOperatingSystem)();
-       return null !== (fZ = function(ZZ, fZ, QZ) {
-         return "android" !== fZ || QZ || "webgl" !== ZZ ? void 0 : GZ
-       }(ZZ, QZ, (0, sZ.isMobileApp)())) && void 0 !== fZ ? fZ : function(ZZ, fZ, QZ) {
-         return "windows" !== fZ || "webgl" !== ZZ && "webgpu" !== ZZ || "capped" !== QZ ? void 0 : pZ
-       }(ZZ, QZ, aZ.c.cpu_warm_links_v1)
+       return "string" === typeof hh ? hh : hh.key
+     }
+     Bh.d(bh, {
+       c: () => Vh,
+       g: () => xh
+     });
+     class Vh {
+       constructor(hh, bh) {
+         this.layout = bh, this.layers = new Map;
+         const Bh = hh.split("\n"),
+           xh = bh.imagesPerAtlas.reduce(((hh, bh) => hh + bh), 0);
+         Bh.length === xh && bh.blockAtlasUrls.length === bh.imagesPerAtlas.length ? Bh.forEach(((hh, bh) => {
+           this.layers.set(hh, bh)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${Bh.length} texture names for the built atlas's ${xh} layers`)
+       }
+       cell(hh, bh) {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1229` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L65) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1229)

```diff
-   42249: (ZZ, fZ, QZ) => {
+   44703: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1234-L1237` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L70-L71) · [Before (L1234-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1234-L1237)

```diff
-       h: () => jZ,
-       j: () => qf,
-       l: () => Cf,
-       n: () => wZ,
+       i: () => oh,
+       k: () => Zh,
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1239-L1253` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L73) · [Before (L1239-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1239-L1253)

```diff
-       q: () => lZ,
-       u: () => sf,
-       x: () => pf,
-       z: () => Af,
-       A: () => bf,
-       C: () => If,
-       F: () => Qf,
-       H: () => Nf,
-       I: () => Sf,
-       L: () => Wf,
-       P: () => gf,
-       R: () => zf,
-       T: () => Kf,
-       U: () => yf,
-       W: () => Lf
+       r: () => vh
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1255-L1323` → after: `L75-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L75-L88) · [Before (L1255-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1255-L1323)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(6982),
-       pZ = QZ(116),
-       yZ = QZ(796),
-       rZ = QZ(6311),
-       NZ = QZ(2475),
-       gZ = QZ(1024),
-       IZ = QZ(1018),
-       CZ = QZ(34),
-       KZ = QZ(2466),
-       vZ = QZ(1003),
-       uZ = QZ(42254),
-       qZ = QZ(42310),
-       zZ = QZ(42316),
-       hZ = QZ(42282),
- ... (53 more removed lines; see GitHub link above)
+     var xh = Bh(2275),
+       Vh = Bh(23);
+     const kh = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1326-L1346` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L91) · [Before (L1326-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1326-L1346)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, uZ.n)(),
-           override: () => (0, uZ.Z)(!1)
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
-       try {
-         const QZ = fZ();
-         if (null === QZ) return !1;
-         const aZ = (0, uZ.Vb)(ZZ);
-         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
-         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
-         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
-           GZ = {
-             intelGen9: sZ,
-             webGlArm: sZ ? null : (0, uZ.w)(QZ.gpuClass, QZ.family, tZ.siteUsed),
-             webGlDefaultFamily: (0, uZ.Qb)(QZ.os, QZ.family)
- ... (5 more removed lines; see GitHub link above)
+       return (0, xh.m)("frame")
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1353-L1365` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L95-L101) · [Before (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1353-L1365)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (ZZ) {
-         case "override":
-           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
-         case "setting":
-           return `setting:${(0,DZ.l)(!1,QZ)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return ZZ;
-         default:
-           return ZZ
+       if (!Oh()) return bh();
+       const Bh = performance.now();
+       try {
+         return bh()
+       } finally {
+         const bh = performance.now() - Bh;
+         kh[hh] += bh, kh.maxMs = Math.max(kh.maxMs, bh)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1375` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L106) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1375)

```diff
-       mZ = ZZ
+       Oh() && (hh ? kh.modelPageDraws++ : kh.pageDraws++)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1380` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L110) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1380)

```diff
-       xZ = !0
+       Oh() && kh.workerDraws++
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L114) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1384)

```diff
-       return xZ
+       Oh() && kh.workerAskedMs < 0 && (kh.workerAskedMs = performance.now())
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1389` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L118) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1389)

```diff
-       BZ = !0
+       Oh() && kh.workerStartedMs < 0 && (kh.workerStartedMs = performance.now())
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1397` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L127-L129) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1397)

```diff
-       return mZ
+       return {
+         ...kh
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1400-L1407` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L174-L188) · [Before (L1400-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1400-L1407)

```diff
- 
-     function sf(ZZ) {
-       af = ZZ, (0, gZ.e)(ZZ), KZ.b.noteOpened()
-     }
-     const Gf = "wasmClientRenderLost";
- 
-     function pf() {
-       CZ.m.setItem(Gf, !0)
+     const Qh = new Map,
+       Lh = new Map,
+       ph = new Map,
+       dh = new Map;
+ 
+     function Ih(hh) {
+       const bh = new Promise(((bh, Bh) => {
+         const xh = new Image;
+         xh.crossOrigin = "anonymous", xh.fetchPriority = "high", xh.onload = () => {
+           bh(xh)
+         }, xh.onerror = () => {
+           Bh(new Error(`A block icon's texture did not load: ${hh.slice(0,100)}`))
+         }, xh.src = hh
+       }));
+       return (0, Zh.d)(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1410-L1411` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L191-L200) · [Before (L1410-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1410-L1411)

```diff
-     function yf() {
-       return !0 === CZ.m.getItem(Gf)
+     function Jh(hh) {
+       let bh = dh.get(hh);
+       if (void 0 === bh) {
+         bh = (0, vh.k)(Ih(hh), Hh, "the block atlas sheet timed out"), dh.set(hh, bh);
+         const Bh = () => {
+           dh.delete(hh)
+         };
+         bh.then(Bh, Bh)
+       }
+       return bh
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1414-L1415` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L203-L210) · [Before (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1414-L1415)

```diff
-     function rf() {
-       af = null
+     function Sh(hh) {
+       var bh, Bh;
+       mh || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${hh}`), mh = !0, null === (bh = th) || void 0 === bh || bh.terminate(), th = null, fh = null, Qh.clear(), ph.clear(), Lh.clear();
+       for (const {
+           answer: xh
+         }
+         of ih.values()) xh(null);
+       ih.clear(), null === (Bh = Yh) || void 0 === Bh || Bh()
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1419` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L214) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1419)

```diff
-       return af
+       return null !== fh
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1423-L1424` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L218-L222) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1423-L1424)

```diff
-       if (null === TZ) {
-         CZ.j.removeItem("wasmLastPick"), CZ.j.removeItem("wasmGuessVerdict");
+       return (0, nh.g)(), Xh ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === xh.d.ios_icon_worker_v1 && (0, Vh.isWebKit)()) return;
+         const hh = performance.now();
+         lh = hh;
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1426-L1436` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L224-L234) · [Before (L1426-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1426-L1436)

```diff
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, gZ.m)(), TZ = (0, vZ.m)().then((() => (0, uZ.S)(MZ.f))).then((ZZ => (KZ.b.notePick(ZZ, (0, pZ.pageOperatingSystem)()), function(ZZ) {
-           if (null !== ZZ && !("missing" in ZZ) && "not_requested" === ZZ.reason) try {
-             (0, VZ.g)({
-               id: "device.webgpu_not_requested",
-               value: YZ(ZZ.source, (0, uZ.X)())
-             })
-           } catch (fZ) {
-             console.error("Failed to report device.webgpu_not_requested", fZ)
-           }
-         }(ZZ), QZ.e(353).then((() => QZ(45787))).then((ZZ => {
+           th = await async function() {
+             return await kh.ready(), kh.start()
+           }()
+         } catch (Rh) {
+           return void Sh(`did not start (${String(Rh)})`)
+         }
+         let bh = () => {};
+         const Bh = new Promise((hh => {
+           bh = hh
+         }));
+         th.onmessage = Bh => {
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1438` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L236) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1438)

```diff
-             scheduleWebGpuOffReset: fZ
+             data: xh
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1440-L1445` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L238-L252) · [Before (L1440-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1440-L1445)

```diff
-           fZ()
-         }), (ZZ => {
-           console.warn("The WebGPU setting's off reset didn't load", ZZ)
-         })), null === ZZ || (0, uZ.D)(ZZ) && (0, uZ.F)(ZZ) || (0, zZ.g)(), null === ZZ || (0, uZ.D)(ZZ) || (RZ = XZ.d[ZZ.backend], sZ.e.followGameGpu("webgpu" === ZZ.backend ? ZZ.adapter : null), "webgpu" === ZZ.backend && (0, kZ.f)()), ZZ)))
-       }
-       return TZ
+           if ("started" === xh.type) fh = th, Ch = performance.now() - hh, (0, nh.i)(), bh();
+           else if ("failed" === xh.type) Sh(`failed a draw (${xh.message})`);
+           else {
+             var Vh;
+             const hh = ih.get(xh.id);
+             hh && (hh.icon && ((0, Oh.g)(xh.id), (0, nh.o)()), hh.answer(xh), ih.delete(xh.id)), null === (Vh = Yh) || void 0 === Vh || Vh()
+           }
+         }, th.onerror = hh => {
+           hh.preventDefault(), Sh(`stopped (${hh.message||"its script did not load or run"})`), bh()
+         };
+         const Zh = `did not start in ${Wh/1e3} s`;
+         await (0, vh.k)(Bh, Wh, Zh).catch((() => {
+           Sh(Zh)
+         }))
+       }(), Xh
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1449-L1460` → after: `L256-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L256-L268) · [Before (L1449-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1449-L1460)

```diff
-       return RZ
-     }
- 
-     function Cf(ZZ) {
-       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       })).then((ZZ => ZZ.bloxdWasmClient))
-     }
- 
-     function Kf(ZZ) {
-       CZ.j.setItem(FZ, ZZ)
+       return mh ? {
+         worker: "stopped",
+         workerStartMs: Ch
+       } : null !== fh ? {
+         worker: "started",
+         workerStartMs: Ch
+       } : null !== lh ? {
+         worker: "starting",
+         workerStartMs: performance.now() - lh
+       } : {
+         worker: "none",
+         workerStartMs: Ch
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1464` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L272-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L272-L281) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1464)

```diff
-       return null !== CZ.j.getItem(FZ)
+       if (null !== Yh || 0 === ih.size) return;
+       const hh = new Promise((hh => {
+           Yh = hh
+         })),
+         bh = `did not answer in ${oh/1e3} s`;
+       (0, vh.k)(hh, oh, bh).then((() => {
+         Yh = null, Fh()
+       }), (() => {
+         Yh = null, Sh(bh)
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1468-L1490` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L285-L286) · [Before (L1468-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1468-L1490)

```diff
-       const QZ = CZ.j.getItem(FZ);
-       return null === QZ ? function(ZZ) {
-         if (!1 === (0, yZ.v)()) return "webgl1";
-         if (void 0 !== (0, aZ.e)(ZZ, "webgpu") && UZ()) return "webgpu";
-         return function() {
-           try {
-             return (0, uZ.Rb)((0, pZ.getOperatingSystem)(), yZ.n)
-           } catch (ZZ) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ZZ), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(ZZ) : "none" === QZ ? null : "string" === typeof QZ && void 0 !== (0, aZ.e)(ZZ, QZ) ? QZ : (fZ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(QZ)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function qf() {
-       if (null === MZ.f) return Cf(null);
-       const ZZ = uf(MZ.f, !0);
- ... (7 more removed lines; see GitHub link above)
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       hh.postMessage(bh, Bh)
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1497-L1526` → after: `L289-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L289-L293) · [Before (L1497-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1497-L1526)

```diff
-     function bf() {
-       return hf ??= gf().then((async ZZ => {
-         const fZ = null !== ZZ && !(0, uZ.D)(ZZ),
-           QZ = fZ ? LZ(ZZ) : void 0,
-           aZ = fZ && (0, NZ.b)(),
-           sZ = {
-             indirectHangs: fZ && await (0, uZ.hb)(ZZ, window.location.search),
-             storagePullBreaks: fZ && (0, uZ.Bb)(ZZ, window.location.search),
-             firstInstanceBreaks: fZ && (0, uZ.gb)(ZZ, window.location.search),
-             splitPassBreaks: fZ && (0, uZ.Ab)(ZZ, window.location.search),
-             earlySky: fZ && (0, uZ.cb)(ZZ, window.location.search),
-             instancedTerrain: fZ ? (0, uZ.kb)(ZZ, window.location.search) : null,
-             cellLight: fZ && await (0, GZ.i)("cellLight"),
-             framesAhead: (0, uZ.s)(window.location.search, fZ ? ZZ : null),
-             webGpuRestores: !fZ || (0, uZ.Fb)(ZZ, (0, oZ.d)()),
-             bufferCopiesCrash: fZ && (0, uZ._)(ZZ, window.location.search),
- ... (14 more removed lines; see GitHub link above)
+     function qh(hh, bh, Bh) {
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), xh.catch((() => {
+         hh.get(bh) === xh && hh.delete(bh)
+       })), hh.set(bh, xh)), xh
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1528-L1530` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L295-L301) · [Before (L1528-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1528-L1530)

```diff
- 
-     function Af() {
-       return of
+     async function zh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(bh);
+         sh(hh, Bh(xh), [xh])
+       } catch (xh) {
+         Sh(`could not take an image (${String(xh)})`)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1533-L1534` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L304-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L304-L336) · [Before (L1533-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1533-L1534)

```diff
-     function Wf() {
-       return nf
+     function ch(hh, bh) {
+       const Bh = (0, Rh.g)(bh);
+       return qh(Qh, Bh, (async () => {
+         if ("string" !== typeof bh) try {
+           return void await
+           function(hh, bh) {
+             let {
+               sheetUrl: Bh,
+               key: xh,
+               top: Vh,
+               size: kh
+             } = bh, Oh = ph.get(Bh);
+             if (void 0 === Oh) {
+               const bh = [];
+               Oh = {
+                 cells: bh,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1536-L1538` → after: `L338-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L338-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L338-L348) · [Before (L1536-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1536-L1538)

```diff
- 
-     function Sf() {
-       return Jf
+     async function Dh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(await Jh(bh));
+         sh(hh, {
+           type: "sheet",
+           bitmap: xh,
+           cells: Bh
+         }, [xh])
+       } finally {
+         ph.delete(bh)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1540-L1542` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L350-L356) · [Before (L1540-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1540-L1542)

```diff
-     async function Lf() {
-       const ZZ = null === TZ ? null : await TZ;
-       return null !== ZZ && (0, uZ.D)(ZZ) && (TZ = null, hf = null, of = null, nf = null), gf()
+     async function jh(hh, bh) {
+       Nh();
+       const Bh = fh;
+       if (null === Bh) return null;
+       if (await hh(Bh), fh !== Bh) return null;
+       const xh = await eh(Bh, bh);
+       return "drawn" === (null === xh || void 0 === xh ? void 0 : xh.type) ? xh.url : null
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1553-L1556` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L359-L367) · [Before (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1553-L1556)

```diff
-     function GZ(ZZ, fZ) {
-       if ("webgl" !== ZZ) return;
-       const QZ = new URLSearchParams(fZ).get(sZ);
-       return "first" === QZ || "last" !== QZ && null
+     function eh(hh, bh, Bh) {
+       const xh = ++wh;
+       return new Promise((Vh => {
+         const kh = bh(xh);
+         ih.set(xh, {
+           icon: "draw" === kh.type || "drawModel" === kh.type,
+           answer: Vh
+         }), sh(hh, kh, Bh), Fh()
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1558-L1562` → after: `L369-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L369-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L369-L396) · [Before (L1558-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1558-L1562)

```diff
-     const pZ = new WeakSet;
- 
-     function yZ(ZZ, fZ) {
-       var QZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (QZ = null === (sZ = globalThis.navigator) || void 0 === sZ ? void 0 : sZ.userAgent) && void 0 !== QZ ? QZ : "";
+     async function Gh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Vh = Nh();
+       if (mh) return "no_worker";
+       if (Kh > 0) return "late";
+       let kh = !1;
+       const Zh = (async () => {
+         var vh;
+         if (null === fh && await Vh, null === fh || kh) return "no_worker";
+         const Zh = hh.slice();
+         if ((0, Oh.h)(), null !== xh) {
+           const hh = [...ih.values()].filter((hh => {
+             let {
+               icon: bh
+             } = hh;
+             return bh
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1564-L1578` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L398) · [Before (L1564-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1564-L1578)

```diff
-         !1 === fZ || pZ.has(ZZ) || (pZ.add(ZZ), ZZ.addEventListener("webglcontextrestored", (() => {
-           yZ(ZZ, fZ, GZ)
-         })));
-         const QZ = ZZ.getContext("webgl2");
-         if (null === QZ || QZ.isContextLost()) return !1;
-         if (!(null !== fZ && void 0 !== fZ ? fZ : function(ZZ, fZ) {
-             var QZ, sZ;
-             const GZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-             if (null === GZ) return !1;
-             return function(ZZ, fZ, QZ) {
-               return QZ.includes("Windows") && "adreno_6" === (0, aZ.l)(ZZ, fZ)
-             }(String(null !== (QZ = ZZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== QZ ? QZ : ""), String(null !== (sZ = ZZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sZ ? sZ : ""), fZ)
-           }(QZ, GZ))) return !1;
-         const sZ = QZ.getExtension("WEBGL_provoking_vertex");
-         return null !== sZ && (sZ.provokingVertexWEBGL(sZ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+         return await (0, vh.k)(Zh, Th, `no levels in ${Th/1e3} s`)
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1580` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L400-L405) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1580)

```diff
-         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rZ), !1
+         if (!(Rh instanceof vh.f)) throw null === xh || void 0 === xh || xh.markUnsent(), Rh;
+         kh = !0, Kh++;
+         const hh = () => {
+           Kh--
+         };
+         return Zh.then(hh, hh), "late"
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1584` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L453) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1584)

```diff
-   42302: (ZZ, fZ, QZ) => {
+   44694: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1586-L1588` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L455-L456) · [Before (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1586-L1588)

```diff
-       c: () => NZ,
-       e: () => yZ,
-       f: () => gZ,
+       d: () => Th,
+       g: () => nh,
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1591-L1593` → after: `L459-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L459-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L459-L463) · [Before (L1591-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1591-L1593)

```diff
-     var aZ = QZ(1030),
-       sZ = QZ(1043);
-     let GZ;
+     var xh = Bh(1681),
+       Vh = Bh(44696);
+     const kh = -1,
+       Oh = new Set;
+     let vh = null;
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1596-L1598` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L466-L470) · [Before (L1596-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1596-L1598)

```diff
-       var fZ;
-       const QZ = GZ;
-       return GZ = void 0, null !== (fZ = rZ(ZZ)) && void 0 !== fZ ? fZ : QZ
+       let {
+         startTime: bh,
+         duration: Bh
+       } = hh;
+       for (const xh of Oh) xh.addLongTask(bh, bh + Bh)
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1601-L1608` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L473-L474) · [Before (L1601-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1601-L1608)

```diff
-     function yZ(ZZ) {
-       let fZ;
-       try {
-         fZ = rZ(ZZ), void 0 !== fZ && (GZ = fZ, (0, sZ.g)((0, aZ.r)(fZ.reason, fZ.message)))
-       } catch (QZ) {
-         console.warn("Couldn't keep the WebGPU loss's cause", QZ)
-       }
-       return fZ
+     function Rh() {
+       for (const hh of Oh) hh.noteVisibility()
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1612-L1617` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L478) · [Before (L1612-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1612-L1617)

```diff
-       var fZ;
-       const QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.bR) || void 0 === fZ ? void 0 : fZ.call(ZZ),
-         aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.JR();
-       if (void 0 === aZ) return;
-       const sZ = new Error(aZ);
-       return void 0 !== QZ && (sZ.reason = QZ), sZ
+       for (const bh of Oh) bh.addIconAnswered(hh)
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1620-L1621` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L481-L482) · [Before (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1620-L1621)

```diff
-     function NZ(ZZ) {
-       return ZZ instanceof Error ? ZZ : void 0
+     function oh() {
+       for (const hh of Oh) hh.addPictureSent()
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1624-L1625` → after: `L485-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L485-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L485-L567) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1624-L1625)

```diff
-     function gZ(ZZ, fZ) {
-       return "lost" !== ZZ && "frames_refused" !== ZZ ? {} : (0, aZ.r)("frames_refused" === ZZ ? ZZ : null === fZ || void 0 === fZ ? void 0 : fZ.reason, null === fZ || void 0 === fZ ? void 0 : fZ.message)
+     function Wh() {
+       var hh;
+       Oh.clear(), document.removeEventListener("visibilitychange", Rh), null === (hh = vh) || void 0 === hh || hh.disconnect(), vh = null
+     }
+     class Th {
+       constructor() {
+         this.hidden = new Vh.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === Oh.size && (document.addEventListener("visibilitychange", Rh), vh = (0, xh.e)("longtask", Zh)), Oh.add(this)
+       }
+       markSent(hh, bh, Bh) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: hh,
+           iconsAhead: bh,
+           iconsAheadLeft: bh,
+           iconsAheadMs: kh,
+           iconsDrawn: 0,
+ ... (67 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1628` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L570) · [Before (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1628)

```diff
-   42356: (ZZ, fZ, QZ) => {
+   42054: (hh, bh, Bh) => {
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1630-L1631` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L572) · [Before (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1630-L1631)

```diff
-       b: () => pZ,
-       f: () => GZ
+       b: () => Vh
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1636-L1657` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L575-L578) · [Before (L1636-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1636-L1657)

```diff
-         webgpu: async () => (function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === ZZ || sZ.has(ZZ.prototype)) return;
-           sZ.add(ZZ.prototype);
-           const fZ = ZZ.prototype.requestDevice;
-           ZZ.prototype.requestDevice = function(ZZ) {
-             var QZ;
-             const sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.requiredLimits) && void 0 !== QZ ? QZ : {},
-               GZ = Object.keys(sZ).filter((ZZ => !(ZZ in this.limits)));
-             if (0 === GZ.length) return fZ.call(this, ZZ);
-             const pZ = Object.fromEntries(Object.entries(sZ).filter((ZZ => {
-               let [fZ] = ZZ;
-               return fZ in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${GZ.join(", ")}`), (0, aZ.reportDroppedRequiredLimits)(GZ), fZ.call(this, {
-               ...ZZ,
- ... (6 more removed lines; see GitHub link above)
+       wait: function(hh) {
+         return new Promise((bh => {
+           setTimeout(bh, hh)
+         }))
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1659-L1673` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L580-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L580-L628) · [Before (L1659-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1659-L1673)

```diff
-       pZ = async () => (await QZ.e(4).then((() => QZ(45848)))).compileAnimationPackInWasm
-   },
-   42347: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(116),
-       GZ = QZ(796);
-     const pZ = new Set(["android", "ios"]);
-     let yZ = null;
- 
-     function rZ() {
-       return yZ ??= function() {
-         let ZZ = null;
+       stallMs: 2e4
+     };
+     class Vh {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh;
+         this.url = hh, this.options = bh, this.timing = Bh, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = hh
+       }
+       ready() {
+         if (null === this.fetched) {
+           const hh = new AbortController;
+           this.fetchAbort = hh, this.fetched = this.fetchWithRetries(hh.signal).then((bh => (this.fetchAbort === hh && (this.fetchAbort = null), bh)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1675-L1684` → after: `L630-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L630-L643) · [Before (L1675-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1675-L1684)

```diff
-           var fZ, QZ, sZ;
-           const pZ = document.createElement("canvas"),
-             yZ = {
-               powerPreference: GZ.d
-             };
-           if (ZZ = null !== (fZ = pZ.getContext("webgl2", yZ)) && void 0 !== fZ ? fZ : pZ.getContext("webgl", yZ), !ZZ) return null;
-           const rZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-           if (!rZ) return "unknown";
-           const NZ = String(null !== (QZ = ZZ.getParameter(rZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== QZ ? QZ : "");
-           return "" === NZ ? "unknown" : (0, aZ.l)(String(null !== (sZ = ZZ.getParameter(rZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== sZ ? sZ : ""), NZ)
+           var Oh;
+           const bh = await fetch(hh, {
+             signal: Bh.signal
+           });
+           if (!bh.ok) return !1;
+           const xh = null === (Oh = bh.body) || void 0 === Oh ? void 0 : Oh.getReader();
+           if (!xh) return !1;
+           for (;;) {
+             const {
+               done: hh
+             } = await xh.read();
+             if (hh) return !0;
+             Vh()
+           }
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1686` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L645) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1686)

```diff
-           return null
+           return !1
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1688-L1691` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L647) · [Before (L1688-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/312.js#L1688-L1691)

```diff
-           try {
-             var pZ, yZ;
-             null === (pZ = ZZ) || void 0 === pZ || null === (yZ = pZ.getExtension("WEBGL_lose_context")) || void 0 === yZ || yZ.loseContext()
-           } catch {}
+           clearTimeout(xh), bh.removeEventListener("abort", kh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/313.js#L4-L12)

```diff
-   42321: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => MZ,
-       e: () => mZ,
-       i: () => RZ,
-       j: () => TZ,
-       k: () => UZ,
-       l: () => FZ,
-       m: () => YZ
+   42061: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rasterNametag: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L14-L77` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L8-L33) · [Before (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/313.js#L14-L77)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(116),
-       GZ = QZ(826),
-       pZ = QZ(977),
-       yZ = QZ(6341),
-       rZ = QZ(7295),
-       NZ = QZ(1224),
-       gZ = QZ(1631),
-       IZ = QZ(7301),
-       CZ = QZ(3180),
-       KZ = QZ(7313),
-       vZ = QZ(42326),
-       uZ = QZ(42335),
-       qZ = QZ(42338);
-     const zZ = 1048576,
-       hZ = 1024 * zZ,
- ... (48 more removed lines; see GitHub link above)
+     var xh = Bh(42065),
+       Vh = Bh(42067),
+       kh = Bh(42162);
+     async function Oh(hh) {
+       var bh;
+       await kh.k.load();
+       const Bh = {
+           name: hh.name,
+           info: null,
+           colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
+           ranks: hh.ranks,
+           effects: [],
+           health: null,
+           cv: null,
+           hideNameSeed: null,
+           player: !hh.isYou && void 0 === hh.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L98` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L36-L41) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/313.js#L80-L98)

```diff
- 
-     function LZ(ZZ) {
-       var fZ;
-       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
-     }
- 
-     function eZ(ZZ) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
-     }
- 
-     function MZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
-       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
-       const {
-         footprintBytes: QZ,
- ... (3 more removed lines; see GitHub link above)
+   },
+   42076: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
+       const xh = document.createElement("canvas");
+       return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L102-L103` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L45) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/313.js#L102-L103)

```diff
-       const QZ = Math.min(ZZ, eZ(vZ.c, fZ));
-       return fZ + Math.max(0, QZ - fZ) / 2
+       return hh.getContext("2d", bh)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L297` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L49-L50) · [Before (L228-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/313.js#L228-L297)

```diff
-       f: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(42048);
-     const sZ = 216 * aZ.f,
-       GZ = 92 * aZ.e,
-       pZ = 64 * aZ.f,
-       yZ = 136 * aZ.f,
-       rZ = 16 * aZ.f;
- 
-     function NZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
-     }
- 
-     function gZ(ZZ) {
- ... (54 more removed lines; see GitHub link above)
+       f: () => xh
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42560: (ZZ, fZ, QZ) => {
+   44898: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => uZ
+       e: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L8-L11) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L8-L18)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+     var xh = Bh(42555),
+       Vh = Bh(2669),
+       kh = Bh(5157);
+     const Oh = 1e3;
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L76` → after: `L14-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L14-L27) · [Before (L21-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L21-L76)

```diff
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       let bh;
+       const Bh = () => {
+           clearTimeout(bh);
+           const hh = (0, kh.C)(),
+             Bh = (0, xh.h)(hh);
+           null !== Bh && (bh = setTimeout(vh, Math.min(Bh - hh + Oh, Vh.c)))
+         },
+         vh = () => {
+           hh(), Bh()
+         },
+         Zh = (0, kh.u)(vh);
+       return Bh(), () => {
+         clearTimeout(bh), Zh()
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L30) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L131)

```diff
-   42565: (ZZ, fZ, QZ) => {
+   44892: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L136-L139` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L36) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L136-L139)

```diff
-     var aZ = QZ(4775);
-     const sZ = new Map([
-       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
-     ]);
+     var xh = Bh(42090);
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L142` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L39-L50) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L142)

```diff
-       return sZ.has(ZZ)
+       const bh = new Map;
+       for (const xh of hh) {
+         var Bh;
+         if (xh) bh.set(xh.currency, (null !== (Bh = bh.get(xh.currency)) && void 0 !== Bh ? Bh : 0) + xh.amount)
+       }
+       return [...bh].map((hh => {
+         let [bh, Bh] = hh;
+         return {
+           currency: bh,
+           amount: Bh
+         }
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L146` → after: `L52-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L52-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L52-L84) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L144-L146)

```diff
-     async function pZ(ZZ) {
-       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
-       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
+ 
+     function kh(hh) {
+       let bh = 0;
+       for (const Bh of hh.achClaims) bh += Bh.achXp;
+       return {
+         keys: hh.achClaims.map((hh => {
+           let {
+             achKey: bh
+           } = hh;
+           return bh
+         })),
+         xp: bh,
+         rewards: Vh(hh.achClaims.map((hh => {
+           let {
+             achReward: bh
+           } = hh;
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L149` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L87) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L149)

```diff
-   42598: (ZZ, fZ, QZ) => {
+   44869: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L151-L169` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L89) · [Before (L151-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L151-L169)

```diff
-       B: () => JZ,
-       C: () => LZ,
-       D: () => nZ,
-       H: () => gZ,
-       J: () => qZ,
-       L: () => hZ,
-       P: () => KZ,
-       Q: () => zZ,
-       R: () => MZ,
-       V: () => CZ,
-       c: () => WZ,
-       g: () => SZ,
-       j: () => NZ,
-       m: () => cZ,
-       n: () => oZ,
-       q: () => eZ,
- ... (3 more removed lines; see GitHub link above)
+       e: () => fh
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L171-L177` → after: `L91-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L91-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L91-L300) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L171-L177)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(4768),
-       GZ = QZ(42589),
-       pZ = QZ(5046);
- 
-     function yZ(ZZ, fZ) {
-       return ZZ(`achievements:set_${fZ}`)
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42542),
+       Oh = Bh(42566),
+       vh = Bh(44872),
+       Zh = Bh(39936),
+       Rh = Bh(42555),
+       nh = Bh(42090),
+       oh = Bh(44885),
+       Wh = Bh(5042);
+     class Th {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.c)(bh, "all");
+         this.record = hh, this.TW = bh, this.isScopeUnlockable = Bh, this.releaseNow = xh
+       }
+ ... (194 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L187` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L302-L303) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L179-L187)

```diff
-     const rZ = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var Hh = Bh(5157);
+     const th = (0, xh.i)(Vh.qb, "modes_played");
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L189-L198` → after: `L305-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L305-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L305-L347) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L189-L198)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const GZ = ZZ(rZ[fZ], {
-         game: yZ(ZZ, QZ),
-         minutes: aZ.n
-       });
-       return null === sZ ? GZ : ZZ("achievements:countsInWithMaxPerMinute", {
-         where: GZ,
-         max: sZ
-       })
+     function fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.e,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.C)();
+       const xh = {
+           ...(0, Oh.g)(),
+           unlocks: {
+             ...hh.unlocks
+           },
+           claims: {
+             ...hh.claims
+           },
+           counters: {
+             ...hh.counters
+           }
+         },
+         Vh = (0, vh.c)(bh, hh.releasedScopes),
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L200-L202` → after: `L349-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L349-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L349-L600) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L200-L202)

```diff
- 
-     function gZ(ZZ, fZ, QZ, GZ) {
-       const pZ = GZ.filter((ZZ => {
+   },
+   44890: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AchievementClientState: () => Kh,
+       achievementClientState: () => lh
+     });
+     var xh = Bh(119),
+       Vh = Bh(23),
+       kh = Bh(42542),
+       Oh = Bh(42963),
+       vh = Bh(42566),
+       Zh = Bh(5049),
+       Rh = Bh(44885),
+       nh = Bh(44881),
+       oh = Bh(44892),
+       Wh = Bh(44898),
+ ... (236 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L204-L215` → after: `L602-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L602-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L602-L619) · [Before (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L204-L215)

```diff
-         return (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === QZ
-       })).length;
-       if (QZ === aZ.pb) return 1 === pZ ? ZZ("achievements:toastBackfillAccountOne") : ZZ("achievements:toastBackfillAccountMany", {
-         count: pZ.toLocaleString(fZ)
-       });
-       const rZ = yZ(ZZ, QZ);
-       return 1 === pZ ? ZZ("achievements:toastBackfillOne", {
-         game: rZ
-       }) : ZZ("achievements:toastBackfillMany", {
-         count: pZ.toLocaleString(fZ),
-         game: rZ
-       })
+         const {
+           creatorGames: xh,
+           creatorSet: Vh
+         } = this.snapshot, kh = null === (Bh = (0, Zh.q)(hh)) || void 0 === Bh ? void 0 : Bh.scope;
+         if (!Vh || kh !== Vh.game.scope) return xh;
+         const Oh = xh.filter((hh => hh.scope !== kh));
+         return [{
+           scope: kh,
+           name: Vh.game.name,
+           playedAt: bh
+         }, ...Oh].slice(0, vh.h)
+       }
+       buildSnapshot(hh) {
+         return (0, Th.e)(hh, this.TW)
+       }
+       notify() {
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L218-L224` → after: `L622-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L622-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L622-L635) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L218-L224)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = QZ.amount.toLocaleString(fZ);
-       return 1 === QZ.amount ? ZZ(`achievements:reward_${QZ.currency}_one`, {
-         count: aZ
-       }) : ZZ(`achievements:reward_${QZ.currency}_many`, {
-         count: aZ
-       })
+     function mh() {
+       return {
+         hasRecord: !1,
+         releasedScopes: nh.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, xh.f)()
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L227-L229` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L638-L641) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L227-L229)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, GZ.l)((0, pZ.x)(ZZ))
+     function wh(hh) {
+       const bh = (0, xh.f)();
+       for (const Bh in hh) bh[Bh] = hh[Bh];
+       return bh
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L691-L692) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L232-L233)

```diff
-     function KZ(ZZ, fZ, QZ) {
-       return CZ(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vZ(ZZ, fZ, QZ) : null
+     function vh(hh) {
+       return (0, Vh.d)() || xh.h.includes(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L236-L239` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L695-L697) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L236-L239)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return QZ > 0 ? ZZ("achievements:seasonPassXp", {
-         xp: QZ.toLocaleString(fZ)
-       }) : null
+     function Zh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Vh.d)() || (0, xh.e)(hh, bh, Bh)
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L242-L245` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L700-L701) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L242-L245)

```diff
-     function uZ(ZZ, fZ, QZ, aZ) {
-       const sZ = null === QZ ? [] : [QZ];
-       for (const GZ of aZ) sZ.push(IZ(ZZ, fZ, GZ));
-       return sZ
+     function Rh(hh, bh) {
+       return bh === Oh.qb || (0, kh.m)(bh) || ("all" === hh || hh.includes(bh)) && vh(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L248-L249` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L734-L735) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L248-L249)

```diff
-     function qZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, KZ(ZZ, fZ, QZ), aZ)
+     function Rh(hh) {
+       return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L253` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L738-L739) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L252-L253)

```diff
-     function zZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, vZ(ZZ, fZ, QZ), aZ)
+     function nh(hh) {
+       return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L256-L266` → after: `L742-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L742-L751) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L256-L266)

```diff
-     function hZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = qZ(ZZ, fZ, QZ, aZ);
-       if (0 === GZ.length) return null;
-       const pZ = 1 === GZ.length ? GZ[0] : ZZ("achievements:claimAnd", {
-         first: GZ.slice(0, -1).join(", "),
-         last: GZ.at(-1)
-       });
-       return null === sZ ? pZ : ZZ("achievements:toastClaimIn", {
-         what: pZ,
-         game: yZ(ZZ, sZ)
-       })
+     function oh(hh) {
+       let bh;
+       if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
+       else
+         for (bh = 1; Zh[bh + 1] <= hh;) bh++;
+       return {
+         level: bh,
+         xpIntoLevel: hh - nh(bh),
+         xpForNextLevel: Rh(bh)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L269-L270` → after: `L774-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L774-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L774-L781) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L269-L270)

```diff
-     function oZ(ZZ, fZ) {
-       return ZZ(`achievements:difficulty_${fZ}`)
+     function Hh(hh) {
+       return Th[function(hh) {
+         var bh;
+         return (null !== (bh = Wh.findLast((bh => {
+           let [, Bh] = bh;
+           return hh >= Bh
+         }))) && void 0 !== bh ? bh : Wh[0])[0]
+       }(hh)]
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L273-L274` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L804-L819) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L273-L274)

```diff
-     function nZ(ZZ, fZ) {
-       return fZ.hidden ? ZZ("achievements:secretTitle") : fZ.definition.title
+     function Wh() {
+       return {
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, xh.f)(),
+         companions: (0, xh.f)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, xh.f)(),
+         schema: oh,
+         unknownFields: (0, xh.f)()
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L277-L280` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L822-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L822-L828) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L277-L280)

```diff
-     function JZ(ZZ, fZ) {
-       return ZZ("achievements:tier", {
-         tier: `${fZ.index}/${fZ.count}`
-       })
+     function Th(hh) {
+       const bh = new Set(hh.filter((hh => {
+           var bh;
+           return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
+         }))),
+         Bh = Oh.f.filter((hh => bh.has(hh)));
+       return [...new Set([...Bh, ...bh])].slice(0, nh)
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L283-L286` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L841-L842) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L283-L286)

```diff
-     function cZ(ZZ, fZ) {
-       return fZ.hidden ? fZ.definition.hint ? ZZ("achievements:secretHint", {
-         hint: fZ.definition.hint
-       }) : "" : fZ.definition.description
+     function Zh(hh) {
+       return (0, vh.ob)(hh, Number.POSITIVE_INFINITY)
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L290` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L845-L846) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L289-L290)

```diff
-     function bZ(ZZ, fZ) {
-       return null !== fZ.unlockedAt || fZ.hidden || null === fZ.progressLimit ? null : ZZ(`achievements:progressLimit_${fZ.progressLimit}`)
+     function Rh(hh) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh(hh)).reduce(((bh, Bh) => bh + (0, vh.mb)(hh.achievements[Bh])), 0)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L294-L304` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L850-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L850-L853) · [Before (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L294-L304)

```diff
-       const aZ = ZZ(`achievements:rarity_${QZ.tier}`);
-       if (QZ.percent > 0 && QZ.percent < .1) return ZZ("achievements:rarityUnderTenth", {
-         tier: aZ
-       });
-       const sZ = QZ.percent < 1 ? 1 : 0;
-       return ZZ("achievements:rarityLine", {
-         tier: aZ,
-         percent: (Math.floor(QZ.percent * 10 ** sZ) / 10 ** sZ).toLocaleString(fZ, {
-           maximumFractionDigits: sZ
-         })
-       })
+       return Zh(hh).filter((xh => {
+         const Vh = hh.achievements[xh].progress;
+         return (null === Vh || void 0 === Vh ? void 0 : Vh.counter) === bh && Vh.target > Bh
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L307-L312` → after: `L856-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L856-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L856-L912) · [Before (L307-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L307-L312)

```diff
-     function WZ(ZZ, fZ) {
-       return new Date(1e3 * fZ).toLocaleDateString(ZZ, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function oh(hh) {
+       const bh = bh => (0, Vh.f)(hh.scope, bh),
+         Bh = bh => (0, Vh.f)(hh.scope, bh, "counter");
+       return Object.keys(hh.achievements).every(bh) && Object.keys(hh.counters).every(Bh) ? hh : {
+         ...hh,
+         achievements: (0, xh.h)(hh.achievements, bh),
+         counters: (0, xh.h)(hh.counters, Bh)
+       }
+     }
+     class Wh {
+       constructor(hh, bh) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = hh => (0, kh.m)(hh) || null !== this.shown.getAchievementSet(hh), this.isKeyShown = hh => {
+           var bh;
+           const Bh = null === (bh = (0, kh.q)(hh)) || void 0 === bh ? void 0 : bh.scope;
+           return void 0 !== Bh && ((0, kh.m)(Bh) || null !== this.shown.getDefinition(hh))
+         }, this.isCounterShown = hh => {
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L316-L320` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L918-L922) · [Before (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L316-L320)

```diff
-       return new Date(fZ).toLocaleDateString(ZZ, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       const Bh = "all" === bh ? "*" : [...bh].sort().join(",");
+       let xh = Th.get(hh);
+       xh || (xh = new Map, Th.set(hh, xh));
+       let Vh = xh.get(Bh);
+       return Vh || (xh.size >= Hh && xh.clear(), Vh = new Wh(hh, bh), xh.set(Bh, Vh)), Vh
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L323-L326` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L932-L937) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L323-L326)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return ZZ(`achievements:timeLeft_${QZ.unit}`, {
-         count: QZ.count.toLocaleString(fZ)
-       })
+     function kh(hh, bh) {
+       var Bh, kh;
+       const Oh = (0, xh.q)(bh),
+         vh = Oh && hh.getAchievementSet(Oh.scope),
+         Zh = null === (Bh = hh.getDefinition(bh)) || void 0 === Bh || null === (kh = Bh.progress) || void 0 === kh ? void 0 : kh.counter;
+       return vh && void 0 !== Zh ? (0, Vh.eb)(vh, Zh).map((hh => (0, xh.i)(vh.scope, hh))) : []
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L330-L332` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L941-L942) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L330-L332)

```diff
-       return ZZ("achievements:endsIn", {
-         time: LZ(ZZ, fZ, QZ)
-       })
+       const xh = hh.indexOf(bh);
+       return xh >= 0 && xh < hh.indexOf(Bh) ? Bh : bh
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L336-L340` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L946-L948) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/314.js#L336-L340)

```diff
-       return ZZ("achievements:levelProgress", {
-         value: QZ.xpIntoLevel.toLocaleString(fZ),
-         target: QZ.xpForNextLevel.toLocaleString(fZ),
-         next: (QZ.level + 1).toLocaleString(fZ)
-       })
+       const xh = kh(hh, bh),
+         Vh = Bh.map((hh => Oh(xh, hh, bh)));
+       return [...new Set(Vh)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/315.js#L4-L18)

```diff
-   42560: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => uZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+   42176: (hh, bh, Bh) => {
+     function xh() {
+       return Bh(42179)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L20-L164` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L9-L10) · [Before (L20-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/315.js#L20-L164)

```diff
-     function vZ(ZZ) {
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
- ... (129 more removed lines; see GitHub link above)
+     function Vh() {
+       return Bh(42181)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L168-L169` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L14) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/315.js#L168-L169)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
+       return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L171-L187` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L16-L26) · [Before (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/315.js#L171-L187)

```diff
- 
-     function gZ(ZZ) {
-       const fZ = (0, sZ.i)(ZZ);
-       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
-     }
- 
-     function IZ(ZZ) {
-       let {
-         achievementKey: fZ
-       } = ZZ;
-       const QZ = (0, sZ.i)(fZ);
-       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
-         scope: QZ.scope,
-         id: QZ.name,
-         locked: !1
-       }) : null
- ... (1 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       c: () => kh,
+       d: () => xh,
+       f: () => Vh
+     })
+   },
+   42179: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42181: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42582: (ZZ, fZ, QZ) => {
+   42340: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L6)

```diff
-       d: () => gZ,
+       c: () => xh,
+       f: () => nh,
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L8` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L9-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L8)

```diff
-       k: () => IZ
+       k: () => Vh,
+       m: () => vh,
+       q: () => Rh
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L13` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L13-L16) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L10-L13)

```diff
-     var aZ = QZ(4775);
- 
-     function sZ(ZZ) {
-       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     class xh extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L16-L18` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L19-L20) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L16-L18)

```diff
-     function GZ(ZZ, fZ, QZ, GZ) {
-       const rZ = (0, aZ.Ab)(fZ);
-       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     function Vh(hh) {
+       return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L20)

```diff
-     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L23` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L25-L26) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L23)

```diff
-       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+       var bh;
+       return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L27-L696` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L30-L32) · [Before (L27-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L27-L696)

```diff
-       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
-         ...ZZ,
-         retiresAt: fZ
-       }
-     }
-     const NZ = function(ZZ) {
-         var fZ, QZ, NZ, gZ, IZ;
-         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
-           KZ = function(ZZ) {
-             const fZ = [],
-               QZ = ZZ.scope === aZ.pb;
-             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: sZ = null
-             } = ZZ;
-             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
- ... (654 more removed lines; see GitHub link above)
+       if (Oh(hh)) throw hh;
+       console.error(bh, hh)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L698-L702` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L34-L43) · [Before (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L698-L702)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const sZ = null === (QZ = gZ.find((fZ => fZ.set.scope === ZZ))) || void 0 === QZ ? void 0 : QZ.set;
-       return void 0 !== sZ && Object.hasOwn("achievement" === aZ ? sZ.achievements : sZ.counters, fZ)
+     function Zh(hh, bh, Bh, Vh, kh) {
+       if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
+     }
+ 
+     function Rh(hh, bh, Bh, xh, Vh) {
+       return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
+     }
+ 
+     function nh(hh, bh, Bh, xh, Vh) {
+       return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L705` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L46) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L705)

```diff
-   42589: (ZZ, fZ, QZ) => {
+   42209: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L707-L708` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L48-L50) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L707-L708)

```diff
-       d: () => yZ,
-       h: () => pZ,
+       e: () => wB,
+       f: () => Wb,
+       g: () => YB,
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L710` → after: `L52-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L52-L89) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L710)

```diff
-       l: () => GZ
+       m: () => cb,
+       o: () => zb,
+       s: () => WB,
+       v: () => Qb,
+       w: () => Yb,
+       x: () => KB,
+       y: () => ZB,
+       A: () => RB,
+       C: () => fB,
+       D: () => HB,
+       G: () => iB,
+       I: () => eb,
+       K: () => sb,
+       N: () => Sb,
+       O: () => Ib,
+       Q: () => Eb,
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L712-L713` → after: `L91-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L91-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L91-L376) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L712-L713)

```diff
-     var aZ = QZ(2023),
-       sZ = QZ(4775);
+     var xh = Bh(805),
+       Vh = Bh(429),
+       kh = Bh(925),
+       Oh = Bh(933),
+       vh = Bh(19),
+       Zh = Bh(2275),
+       Rh = Bh(1604),
+       nh = Bh(7463),
+       oh = Bh(987),
+       Wh = Bh(985),
+       Th = Bh(6288),
+       Hh = Bh(87),
+       th = Bh(790),
+       fh = Bh(810),
+       Xh = Bh(981),
+       Kh = Bh(34),
+ ... (270 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L716-L718` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L379) · [Before (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L716-L718)

```diff
-       return null !== function(ZZ) {
-         return (0, aZ.e)(ZZ)
-       }(ZZ)
+       return hh.includes("Web page caused context loss and was blocked")
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L721-L722` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L382-L383) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L721-L722)

```diff
-     function pZ(ZZ, fZ) {
-       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     function Rb(hh) {
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(hh) || hh.includes("disabled by enterprise policy or commandline switch") || hh.includes("WebGL is currently disabled")
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L725-L726` → after: `L386-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L386-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L386-L398) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L725-L726)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return null !== fZ || pZ(ZZ, QZ) > 0
+     function nb() {
+       const hh = document.createElement("canvas");
+       let bh = "";
+       hh.addEventListener("webglcontextcreationerror", (hh => {
+         bh = hh.statusMessage
+       }));
+       try {
+         var Bh, xh;
+         null === (Bh = hh.getContext("webgl")) || void 0 === Bh || null === (xh = Bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch (Vh) {
+         return String(Vh)
+       }
+       return bh
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L731-L765` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L412-L416) · [Before (L731-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L731-L765)

```diff
-       for (const {
-           startsAtMs: QZ,
-           endsAtMs: sZ
-         }
-         of aZ.l)
-         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
-       return fZ
-     }
-   },
-   42574: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
-       e: () => rZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
- ... (19 more removed lines; see GitHub link above)
+       try {
+         const hh = bh.getParameter(bh.MAX_TEXTURE_SIZE);
+         Bh = "number" === typeof hh && hh > 0 ? hh : null
+       } catch {
+         Bh = null
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L767` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L418) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L767)

```diff
-       getAchievementSet(ZZ) {
+       try {
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L769-L771` → after: `L420-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L420-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L420-L474) · [Before (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L769-L771)

```diff
-         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
-       }
-       getAchievementSetsForGame(ZZ) {
+         null === (xh = bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch {}
+       return Bh
+     }
+     const Wb = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       Tb = "mali_valhall",
+       Hb = "mali_bifrost",
+       tb = "adreno_6",
+       fb = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const Xb = new Set(["nvidia_pre_turing"]),
+       Kb = new Set(["intel_gen7_8"]),
+       mb = new Set(["intel_gen11"]);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L773-L782` → after: `L476-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L476-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L476-L604) · [Before (L773-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L773-L782)

```diff
-         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
-       }
-       getModeKey(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
-       }
-       getDefinition(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ && Object.hasOwn(QZ.achievements, fZ.name) ? QZ.achievements[fZ.name] : null
+         let Bh = !1,
+           Vh = null;
+         const vh = function(hh, bh, Bh) {
+           const xh = bh.architecture.toLowerCase(),
+             Vh = hh => "" === xh || hh.includes(xh);
+           if ("windows" !== hh || "amd" !== (0, Hh.normaliseGpuVendor)(bh.vendor) || ![...lh.e.values()].some(Vh)) return !1;
+           const Oh = Bh(),
+             vh = null === Oh ? void 0 : (0, kh.m)(Oh.renderer),
+             Zh = void 0 === vh ? void 0 : lh.e.get(vh);
+           return void 0 !== Zh && Vh(Zh)
+         }(null !== (bh = (0, Hh.pageOperatingSystem)()) && void 0 !== bh ? bh : "other", hh, (() => {
+           var hh;
+           return Bh = !0, Vh = null !== (hh = (0, Ih.o)()) && void 0 !== hh ? hh : (0, Ih.D)(), Vh
+         }));
+         if ((0, lh.s)(vh, Bh ? function(hh, bh, Bh) {
+             const xh = null === Bh ? "unknown" : (0, lh.h)(Bh.renderer);
+ ... (113 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L784-L787` → after: `L606-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L606-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L606-L640) · [Before (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L784-L787)

```diff
-       getReward(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ ? (0, sZ.cb)(QZ, fZ.name) : null
+     }
+ 
+     function Ib() {
+       var hh, bh;
+       return null !== (hh = null === (bh = ab(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === bh ? void 0 : bh.asked) && void 0 !== hh ? hh : null
+     }
+     let Jb = null;
+ 
+     function Sb() {
+       return Jb
+     }
+ 
+     function ab() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, Zh.m)("render") && "webgl1" === (0, Zh.i)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L789-L791` → after: `L642-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L642-L649) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L789-L791)

```diff
-       givesClaimAt(ZZ, fZ) {
-         const QZ = this.getDefinition(ZZ);
-         return null !== QZ && (0, pZ.d)(QZ, this.getReward(ZZ), fZ)
+       return null
+     }
+ 
+     function Nb(hh) {
+       try {
+         return hh()
+       } catch {
+         return null
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L793-L797` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L651-L657) · [Before (L793-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L793-L797)

```diff
-       isClaimableIn(ZZ, fZ) {
-         var QZ;
-         if (null === this.getReward(ZZ)) return !0;
-         const sZ = null === (QZ = (0, aZ.i)(ZZ)) || void 0 === QZ ? void 0 : QZ.scope;
-         return void 0 !== sZ && fZ.includes(sZ)
+     }
+ 
+     function gb(hh) {
+       try {
+         return hh()
+       } catch {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L799-L800` → after: `L659-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L659-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L659-L768) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L799-L800)

```diff
-       getKnownKeys(ZZ) {
-         return ZZ.filter((ZZ => null !== this.getDefinition(ZZ)))
+     }
+ 
+     function Fb(hh) {
+       return "lite" === hh ? "webgpu" : "webgl2" === hh || "babylon" === hh ? "webgl" : null
+     }
+ 
+     function sb(hh) {
+       return "none" === hh || "compatibility_mode" === hh
+     }
+     async function qb() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : db();
+       const bh = await async function(hh) {
+         var bh, Bh, xh, Vh, kh, vh, Zh, Rh, nh, oh;
+         const Wh = Db(hh),
+           {
+             source: Th
+ ... (94 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L803` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L771-L772) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L803)

```diff
-     const rZ = new yZ(GZ.d.map((ZZ => {
+ 
+     function zb(hh, bh, Bh) {
```

#### 26. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L805` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L774-L776) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L805)

```diff
-         set: fZ
+         intelGen9: xh,
+         webGlArm: Vh,
+         webGlDefaultFamily: kh
```

#### 27. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L807-L808` → after: `L778-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L778-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L778-L1837) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/316.js#L807-L808)

```diff
-       return fZ
-     })).sort(((ZZ, fZ) => Number(fZ.games === sZ.D) - Number(ZZ.games === sZ.D) || (ZZ.scope < fZ.scope ? -1 : ZZ.scope > fZ.scope ? 1 : 0))))
+       return "default" !== hh ? null : xh && Bh.intelGen9OnWebGl() ? "intel_gen9" : null !== Vh && Bh.gpuClassOnWebGl(Vh) ? "gpu_class_webgl" : kh ? "gpu_wasm_arm" : null
+     }
+ 
+     function cb(hh, bh) {
+       let {
+         source: Bh
+       } = bh;
+       return "pack" === Bh || "claim" === Bh ? void 0 : (0, ch.j)(Bh, hh.defaultCompatibility)
+     }
+ 
+     function Db(hh) {
+       const bh = hh.override(),
+         Bh = hh.webGpuSetting(),
+         xh = null === bh && !0 !== Bh && hh.oH(),
+         Vh = null !== bh || null !== Bh || xh ? null : hh.claimed(),
+         kh = null !== bh ? "override" : !0 === Bh ? "setting" : xh ? "pack" : !1 === Bh ? "setting" : null !== Vh ? "claim" : "default",
+ ... (1044 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/317.js#L4-L9)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
+   42527: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => th
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L8-L9) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/317.js#L11-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2174),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L25` → after: `L11-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L11-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L11-L225) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/317.js#L14-L25)

```diff
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
-       CZ = QZ(1422);
-     const KZ = new(GZ())({
-         ttl: 6e4,
-         max: 100
-       }),
-       vZ = new Set;
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
+ 
+     function Hh(hh) {
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+ ... (199 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L142` → after: `L228-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L228-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L228-L345) · [Before (L28-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/317.js#L28-L142)

```diff
-       KZ.clear();
-       for (const ZZ of vZ) ZZ()
-     }
- 
-     function qZ(ZZ) {
-       var fZ, QZ, aZ;
-       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
-     }
-     const zZ = new Set([420, 435]),
-       hZ = new WeakSet;
-     const oZ = 1500;
- 
-     function nZ(ZZ, fZ) {
-       const QZ = qZ(fZ),
-         aZ = KZ.get(QZ);
-       if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
- ... (99 more removed lines; see GitHub link above)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, kh.i)((0, Oh.C)(hh))
+     }
+ 
+     function Th(hh, bh, Bh) {
+       return Wh(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Hh(hh, bh, Bh) : null
+     }
+ 
+     function Hh(hh, bh, Bh) {
+       return Bh > 0 ? hh("achievements:seasonPassXp", {
+         xp: Bh.toLocaleString(bh)
+       }) : null
+     }
+ 
+     function th(hh, bh, Bh, xh) {
+       const Vh = null === Bh ? [] : [Bh];
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [317, 318];
+ export const ids = [318];
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   44994: (ZZ, fZ, QZ) => {
+   42527: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L6-L7)

```diff
-       e: () => rZ,
-       f: () => yZ
+       e: () => th
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L8-L18) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L9-L12)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L15` → after: `L21-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L21-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L21-L174) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L15)

```diff
-       return `AchievementDifficulty-${ZZ}`
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+       const vh = `AchievementArtOutline${Vh}${Bh?"Silhouette":""}`;
+       return (0, nh.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, nh.jsxs)("filter", {
+           id: vh,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, nh.jsx)("feComponentTransfer", {
+             in: Bh ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (138 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L20-L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L179) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L20-L21)

```diff
-         difficulty: fZ,
-         labelShown: QZ = !0
+         achievementKey: bh
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L23-L38` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L181-L186) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L23-L38)

```diff
-       const {
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
+       const Bh = (0, Vh.q)(bh);
+       return Bh && xh.e.getDefinition(bh) ? (0, vh.jsx)(kh.e, {
+         scope: Bh.scope,
+         id: Bh.name,
+         locked: !1
+       }) : null
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L40-L839` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L188) · [Before (L40-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/318.js#L40-L839)

```diff
-   },
-   44979: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         value: fZ,
-         target: QZ,
-         compact: aZ = !1
-       } = ZZ;
- ... (784 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L4-L96)

```diff
-   44679: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(1866),
-       sZ = QZ(859);
- 
-     function GZ() {
-       return Date.now() - performance.now()
-     }
-     class pZ {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = GZ(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const fZ of ZZ) this.viewChanges.push([fZ.time, fZ.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (77 more removed lines; see GitHub link above)
+   42551: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L99-L102` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L7-L8) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L99-L102)

```diff
-       f: () => yZ,
-       h: () => NZ,
-       i: () => rZ,
-       j: () => oZ
+       e: () => Wh,
+       h: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L104-L166` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L10) · [Before (L104-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L104-L166)

```diff
-     var aZ = QZ(475),
-       sZ = QZ(2341),
-       GZ = QZ(8385);
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
-       }
-       push(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const QZ = this.data,
-           aZ = this.next * this.width;
-         for (let sZ = 0; sZ < this.width; sZ++) QZ[aZ + sZ] = ZZ[fZ + sZ];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (47 more removed lines; see GitHub link above)
+     var xh = Bh(5052);
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L169-L280` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L13-L14) · [Before (L169-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L169-L280)

```diff
-       return "js" === ZZ ? gZ.jsClient : gZ.wasmClient
-     }
-     class hZ {
-       constructor() {
-         this.steps = new pZ(yZ, IZ), this.events = new pZ(KZ.length, IZ), this.frames = new pZ(vZ.length, IZ), this.cameraSets = new pZ(GZ.t, 256), this.changes = new pZ(qZ.length, 256)
-       }
-     }
-     const oZ = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(KZ.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(ZZ, fZ) {
-         this.startedClient = ZZ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zZ(ZZ)) : fZ && this.allocate()
- ... (96 more removed lines; see GitHub link above)
+       return Number.isInteger(hh) && hh > 0 && hh <= xh.x
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L282-L283` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L16-L23) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L282-L283)

```diff
-     function sZ() {
-       aZ = performance.now()
+     function kh(hh, bh, Bh, kh) {
+       const Zh = (0, xh.Bb)(bh);
+       return void 0 === bh.reward || kh && Vh(bh.reward) || Zh.push(`reward must be an integer 1-${xh.x}, in a set with a reward`), (0, xh.xb)(hh) || Zh.push(`id must match ${xh.k} and not be a prototype key`), bh.progress && (Object.hasOwn(Bh, bh.progress.counter) || Zh.push(`pr … [truncated]
+     }
+     const Oh = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function vh(hh) {
+       return void 0 === hh || /(Z|[+-]\d\d:\d\d)$/.test(hh) && !Number.isNaN(Date.parse(hh))
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L287-L471` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L27-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L27-L71) · [Before (L287-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L287-L471)

```diff
-       return fZ - aZ <= ZZ
-     }
-   },
-   44672: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       stop: () => aZ,
-       fade: () => aZ,
-       rate: () => aZ,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => aZ,
-       setPannerAttr: () => aZ,
-       setPosition: () => aZ,
- ... (169 more removed lines; see GitHub link above)
+       return void 0 === bh || void 0 !== hh.retiresAt && Date.parse(hh.retiresAt) <= Date.parse(bh) ? hh : {
+         ...hh,
+         retiresAt: bh
+       }
+     }
+     const Rh = function(hh) {
+         var bh, Bh, Rh, nh, oh;
+         const Wh = null !== (bh = hh.counters) && void 0 !== bh ? bh : {},
+           Th = function(hh) {
+             const bh = [],
+               Bh = hh.scope === xh.qb;
+             (0, xh.xb)(hh.scope) || bh.push(`scope must match ${xh.k} and not be a prototype key`), Bh !== (hh.games === xh.G) ? bh.push(`games is "${xh.G}" exactly for the ${xh.qb} set`) : 0 === hh.games.length && bh.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Vh = null
+             } = hh;
+             null === Vh || Number.isInteger(Vh) && Vh > 0 || bh.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L473-L482` → after: `L73-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L73-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L73-L152) · [Before (L473-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L473-L482)

```diff
-       },
-       KZ = {
-         states: {
-           ...NZ("states"),
-           localPlayerAlive: CZ
-         },
-         events: {
-           ...NZ("events"),
-           localPlayerAliveSet: {
-             watch: CZ.watch
+         if (Th.length > 0) {
+           const bh = `Invalid achievement set "${hh.scope}":\n${Th.join("\n")}`;
+           0, console.error(bh)
+         }
+         return {
+           scope: hh.scope,
+           games: hh.games,
+           earnIn: null !== (Rh = hh.earnIn) && void 0 !== Rh ? Rh : "publicLobbies",
+           seedVersion: null !== (nh = hh.seedVersion) && void 0 !== nh ? nh : null,
+           killsPerVictim: null !== (oh = hh.killsPerVictim) && void 0 !== oh ? oh : 3,
+           reward: th,
+           launchedAt: hh.launchedAt,
+           counters: Wh,
+           achievements: Xh
+         }
+       }({
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L485-L541` → after: `L155-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L155-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L155-L684) · [Before (L485-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L485-L541)

```diff
-         commands: {
-           ...NZ("commands"),
-           respawn: () => {
-             var ZZ;
-             null === (ZZ = (0, GZ.h)()) || void 0 === ZZ || ZZ.respawn()
-           },
-           playEmote: ZZ => {
-             var fZ;
-             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
-               Xy: ZZ
-             }))
-           },
-           applyTemporaryThirdPerson: ZZ => {
-             var fZ;
-             let {
-               durationMs: QZ
- ... (41 more removed lines; see GitHub link above)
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
+             }
+           },
+           games_25: {
+ ... (514 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L544-L565` → after: `L687-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L687-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L687-L696) · [Before (L544-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L544-L565)

```diff
-       }
-   },
-   44718: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => gZ,
-       f: () => NZ,
-       h: () => rZ
-     });
-     var aZ = QZ(8385),
-       sZ = QZ(4543),
-       GZ = QZ(8169);
-     let pZ = !1,
-       yZ = !1;
- 
-     function rZ(ZZ) {
-       pZ = !0;
- ... (6 more removed lines; see GitHub link above)
+       }),
+       nh = [{
+         set: Rh
+       }],
+       oh = nh.map((hh => {
+         let {
+           set: bh
+         } = hh;
+         return bh.scope
+       }));
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L568-L588` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L699-L702) · [Before (L568-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L568-L588)

```diff
-       if (pZ) return !1;
-       switch (ZZ) {
-         case aZ.hb.MouseDown:
-         case aZ.hb.MouseUp:
-         case aZ.hb.TouchStart:
-         case aZ.hb.TouchEnd:
-         case aZ.hb.TouchCancel:
-         case aZ.hb.TouchButton:
-           return !0;
-         case aZ.hb.KeyDown:
-         case aZ.hb.KeyUp:
-           return 0 === (fZ & sZ.h.Repeat) && !(0, GZ.d)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       var Bh;
+       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Vh = null === (Bh = nh.find((bh => bh.set.scope === hh))) || void 0 === Bh ? void 0 : Bh.set;
+       return void 0 !== Vh && Object.hasOwn("achievement" === xh ? Vh.achievements : Vh.counters, bh)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L705) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L591)

```diff
-   44838: (ZZ, fZ, QZ) => {
+   42555: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L593-L599` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L707-L708) · [Before (L593-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/319.js#L593-L599)

```diff
-       d: () => aZ
-     });
-     const aZ = 2e3
-   },
-   44843: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
+       c: () => vh,
+       g: () => Oh,
```
