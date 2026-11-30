# Changed — Bundle Modifications Report (Part 011 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `11 / 76` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 30. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L503-L526` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L259-L262) · [Before (L503-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L503-L526)

```diff
-           return NW.d._error("Error building AVC Decoder Configuration Record:", iW), null
-         }
-       },
-       MW = WW => {
-         const iW = [];
-         iW.push(WW.configurationVersion), iW.push(WW.avcProfileIndication), iW.push(WW.profileCompatibility), iW.push(WW.avcLevelIndication), iW.push(252 | 3 & WW.lengthSizeMinusOne), iW.push(224 | 31 & WW.sequenceParameterSets.length);
-         for (const OW of WW.sequenceParameterSets) {
-           const WW = OW.byteLength;
-           iW.push(WW >> 8), iW.push(255 & WW);
-           for (let mW = 0; mW < WW; mW++) iW.push(OW[mW])
-         }
-         iW.push(WW.pictureParameterSets.length);
-         for (const OW of WW.pictureParameterSets) {
-           const WW = OW.byteLength;
-           iW.push(WW >> 8), iW.push(255 & WW);
-           for (let mW = 0; mW < WW; mW++) iW.push(OW[mW])
- ... (8 more removed lines; see GitHub link above)
+           const CC = !this.uQ && this.picks === PC && this.holdsOtherGamePack(LC);
+           return this.host.warn(`the texture pack of ${LC} didn't load: ${CC?"the player's own shows":"the pack in play stays"}`, QC), CC && this.usePlayerPack(), void KC()
+         } finally {
+           hC.clear()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L528-L530` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L264-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L264-L280) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L528-L530)

```diff
-         return new Uint8Array(iW)
-       },
-       KW = WW => {
+         if (AC()) return void KC();
+         null !== cC && (0, vC.i)(cC.pack) && (this.host.warn(`the texture pack of ${LC} names files on other sites: the player's own shows`, null), cC = null);
+         const kC = null === cC || await this.confirmed(cC.pack, LC) ? null : cC.key;
+         AC() ? KC() : (null !== kC && (this.skippedKey = kC, cC = null), null === cC ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: cC.pack,
+           gameSource: cC.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(CC) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(CC)
+       }
+       async confirmed(CC, DC) {
+         const lC = this.confirmGamePack;
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L532-L577` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L282) · [Before (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L532-L577)

```diff
-           const iW = (0, EW.od)(WW);
-           let OW = 0;
-           const mW = iW.getUint8(OW++),
-             NW = iW.getUint8(OW++),
-             PW = iW.getUint8(OW++),
-             LW = iW.getUint8(OW++),
-             cW = 3 & iW.getUint8(OW++),
-             wW = 31 & iW.getUint8(OW++),
-             tW = [];
-           for (let EW = 0; EW < wW; EW++) {
-             const mW = iW.getUint16(OW, !1);
-             OW += 2, tW.push(WW.subarray(OW, OW + mW)), OW += mW
-           }
-           const ZW = iW.getUint8(OW++),
-             xW = [];
-           for (let EW = 0; EW < ZW; EW++) {
- ... (30 more removed lines; see GitHub link above)
+           return await lC(CC, DC)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L579-L645` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L284) · [Before (L579-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L579-L645)

```diff
-           return NW.d._error("Error deserializing AVC Decoder Configuration Record:", iW), null
-         }
-       },
-       SW = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${DC} failed: the pack is skipped`, oC), !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L647-L648` → after: `L286-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L286-L292) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L647-L648)

```diff
-       },
-       YW = WW => {
+       }
+       async readPlayerPack() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== CC && this.ownAnnouncements.delete(CC)) return;
+         await this.ready;
+         const DC = this.ownChanges;
+         let lC;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L650-L776` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L294) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L650-L776)

```diff
-           const iW = bW(WW),
-             OW = new tW.c(iW);
-           OW.skipBits(1), OW.skipBits(2);
-           if (7 !== OW.readBits(5)) return null;
-           const NW = OW.readAlignedByte(),
-             PW = OW.readAlignedByte(),
-             LW = OW.readAlignedByte();
-           (0, EW.Ic)(OW);
-           let cW = 1,
-             wW = 0,
-             ZW = 0,
-             xW = 0;
-           if (100 === NW || 110 === NW || 122 === NW || 244 === NW || 44 === NW || 83 === NW || 86 === NW || 118 === NW || 128 === NW) {
-             cW = (0, EW.Ic)(OW), 3 === cW && (xW = OW.readBits(1)), wW = (0, EW.Ic)(OW), ZW = (0, EW.Ic)(OW), OW.skipBits(1);
-             if (OW.readBits(1))
-               for (let WW = 0; WW < (3 !== cW ? 8 : 12); WW++) {
- ... (111 more removed lines; see GitHub link above)
+           lC = await this.host.store.getItem(AC.c, !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L778-L790` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L296) · [Before (L778-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L778-L790)

```diff
-           return NW.d._error("Error parsing AVC SPS:", iW), null
-         }
-       },
-       yW = WW => {
-         const iW = (0, EW.Ic)(WW);
-         WW.skipBits(4), WW.skipBits(4);
-         for (let OW = 0; OW <= iW; OW++)(0, EW.Ic)(WW), (0, EW.Ic)(WW), WW.skipBits(1);
-         WW.skipBits(5), WW.skipBits(5), WW.skipBits(5), WW.skipBits(5)
-       },
-       TW = (WW, iW) => {
-         if (iW.description) {
-           const OW = 3 & (0, EW.pd)(iW.description)[21];
-           return lW(WW, OW + 1)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aC)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L792-L795` → after: `L298-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L298-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L298-L350) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L792-L795)

```diff
-         return xW(WW)
-       },
-       JW = WW => WW >> 1 & 63,
-       hW = WW => {
+         if (this.uQ || this.ownChanges !== DC) return;
+         const oC = iC(lC);
+         (0, hC.e)(oC, this.playerPack) || (this.ownChanges++, this.setOwn(oC), this.onGamePack || this.change({
+           pack: oC,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.uQ = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: CC,
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L797-L937` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L352) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L797-L937)

```diff
-           const iW = [],
-             OW = [],
-             mW = [],
-             PW = [];
-           for (const EW of xW(WW)) {
-             const NW = WW.subarray(EW.offset, EW.offset + EW.length),
-               LW = JW(NW[0]);
-             LW === wW.VPS_NUT ? iW.push(NW) : LW === wW.SPS_NUT ? OW.push(NW) : LW === wW.PPS_NUT ? mW.push(NW) : LW !== wW.PREFIX_SEI_NUT && LW !== wW.SUFFIX_SEI_NUT || PW.push(NW)
-           }
-           if (0 === OW.length || 0 === mW.length) return null;
-           const LW = (WW => {
-             try {
-               const iW = new tW.c(bW(WW));
-               iW.skipBits(16), iW.readBits(4);
-               const OW = iW.readBits(3),
-                 mW = iW.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           oC = iC(await this.host.fetchLatest(DC))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L939-L1047` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L354) · [Before (L939-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L939-L1047)

```diff
-           return NW.d._error("Error building HEVC Decoder Configuration Record:", iW), null
-         }
-       },
-       HW = (WW, iW) => {
-         const OW = WW.readBits(2),
-           mW = WW.readBits(1),
-           EW = WW.readBits(5);
-         let NW = 0;
-         for (let tW = 0; tW < 32; tW++) NW = NW << 1 | WW.readBits(1);
-         const PW = new Uint8Array(6);
-         for (let tW = 0; tW < 6; tW++) PW[tW] = WW.readBits(8);
-         const LW = WW.readBits(8),
-           cW = [],
-           wW = [];
-         for (let tW = 0; tW < iW; tW++) cW.push(WW.readBits(1)), wW.push(WW.readBits(1));
-         if (iW > 0)
- ... (93 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${DC} didn't update to version ${lC}`, PC)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1049-L1061` → after: `L356-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L356-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L356-L370) · [Before (L1049-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1049-L1061)

```diff
-       },
-       vW = (WW, iW, OW) => {
-         for (let mW = 0; mW < iW; mW++)(0, EW.Ic)(WW), (0, EW.Ic)(WW), OW && ((0, EW.Ic)(WW), (0, EW.Ic)(WW)), WW.readBits(1)
-       },
-       gW = WW => {
-         const iW = [];
-         iW.push(WW.configurationVersion), iW.push((3 & WW.generalProfileSpace) << 6 | (1 & WW.generalTierFlag) << 5 | 31 & WW.generalProfileIdc), iW.push(WW.generalProfileCompatibilityFlags >>> 24 & 255), iW.push(WW.generalProfileCompatibilityFlags >>> 16 & 255), iW.push(WW.gener … [truncated]
-         for (const OW of WW.arrays) {
-           iW.push((1 & OW.arrayCompleteness) << 7 | 63 & OW.nalUnitType), iW.push(OW.nalUnits.length >> 8 & 255), iW.push(255 & OW.nalUnits.length);
-           for (const WW of OW.nalUnits) {
-             iW.push(WW.length >> 8 & 255), iW.push(255 & WW.length);
-             for (let OW = 0; OW < WW.length; OW++) iW.push(WW[OW])
-           }
+         null === oC || this.uQ || this.playerPack !== CC || (this.ownChanges++, this.setOwn(oC), this.onGamePack || this.change({
+           pack: oC,
+           gameSource: null
+         }, !1), await this.storePlayerPack(oC) && this.announce())
+       }
+       announce() {
+         const CC = (0, KC.c)();
+         null !== CC && this.ownAnnouncements.add(CC)
+       }
+       setOwn(CC) {
+         this.playerPack = CC;
+         for (const lC of [...this.ownListeners]) try {
+           lC()
+         } catch (DC) {
+           this.host.warn("a texture pack listener threw", DC)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1063-L1065` → after: `L372-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L372-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L372-L379) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1063-L1065)

```diff
-         return new Uint8Array(iW)
-       },
-       DW = WW => {
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(CC) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1067-L1129` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L381) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1067-L1129)

```diff
-           const iW = (0, EW.od)(WW);
-           let OW = 0;
-           const mW = iW.getUint8(OW++),
-             NW = iW.getUint8(OW++),
-             PW = NW >> 6 & 3,
-             LW = NW >> 5 & 1,
-             cW = 31 & NW,
-             wW = iW.getUint32(OW, !1);
-           OW += 4;
-           const tW = WW.subarray(OW, OW + 6);
-           OW += 6;
-           const ZW = iW.getUint8(OW++),
-             xW = (15 & iW.getUint8(OW++)) << 8 | iW.getUint8(OW++),
-             lW = 3 & iW.getUint8(OW++),
-             AW = 3 & iW.getUint8(OW++),
-             bW = 7 & iW.getUint8(OW++),
- ... (47 more removed lines; see GitHub link above)
+           return null === CC ? (await this.host.store.removeItem(AC.c), !0) : await this.host.store.setItem(AC.c, CC)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1131-L1359` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L383) · [Before (L1131-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1131-L1359)

```diff
-           return NW.d._error("Error deserializing HEVC Decoder Configuration Record:", iW), null
-         }
-       };
-     var VW;
-     ! function(WW) {
-       WW[WW.audAllowed = 0] = "audAllowed", WW[WW.beforeFirstVcl = 1] = "beforeFirstVcl", WW[WW.afterFirstVcl = 2] = "afterFirstVcl", WW[WW.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", WW[WW.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(VW || (VW = {}));
-     const pW = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (213 more removed lines; see GitHub link above)
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", DC), !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1361-L1398` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L385-L389) · [Before (L1361-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1361-L1398)

```diff
-       },
-       IW = WW => {
-         if (WW.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== WW[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...WW.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const iW = WW.length,
-           OW = new Uint8Array(iW);
-         for (let tW = 0; tW < iW; tW++) OW[tW] = WW[iW - 1 - tW];
-         const mW = new tW.c(OW);
-         let EW = 0;
-         for (; mW.getBitsLeft() > 97;)
-           if (1 === mW.readBits(1)) {
-             EW = mW.pos;
-             break
-           } if (0 === EW) throw new Error("Invalid Setup header: framing bit not found.");
-         let NW = 0,
- ... (22 more removed lines; see GitHub link above)
+       }
+       change(CC, DC) {
+         if (!this.uQ) {
+           this.changes++, this.onGamePack = DC, this.state = CC;
+           for (const CC of [...this.listeners.keys()]) this.deliver(CC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1400-L1477` → after: `L391-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L391-L398) · [Before (L1400-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1400-L1477)

```diff
-       },
-       aW = (WW, iW, OW) => {
-         switch (WW) {
-           case "avc":
-             for (const WW of ((WW, iW) => {
-                 if (iW.description) {
-                   const OW = 3 & (0, EW.pd)(iW.description)[4];
-                   return lW(WW, OW + 1)
-                 }
-                 return xW(WW)
-               })(OW, iW)) {
-               const iW = OW[WW.offset],
-                 mW = AW(iW);
-               if (mW >= cW.NON_IDR_SLICE && mW <= cW.SLICE_DPC) return "delta";
-               if (mW === cW.IDR) return "key";
-               if (mW === cW.SEI && !(0, EW.Fb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(CC) {
+         if (!this.uQ && this.listeners.has(CC) && this.listeners.get(CC) !== this.state) {
+           this.listeners.set(CC, this.state);
+           try {
+             CC(this.state)
+           } catch (DC) {
+             this.host.warn("a texture pack listener threw", DC)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L1485-L2855` → after: `L409-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L409-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L409-L415) · [Before (L1485-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L1485-L2855)

```diff
-     var rW;
-     ! function(WW) {
-       WW[WW.STREAMINFO = 0] = "STREAMINFO", WW[WW.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", WW[WW.PICTURE = 6] = "PICTURE"
-     }(rW || (rW = {}));
-     const zW = (WW, iW, OW) => {
-         const mW = [WW],
-           NW = EW.kd.encode(ZW.b);
-         let PW = new Uint8Array(4 + NW.length),
-           LW = new DataView(PW.buffer);
-         LW.setUint32(0, NW.length, !0), PW.set(NW, 4), mW.push(PW);
-         const cW = [],
-           wW = (WW, iW) => {
-             const OW = `${WW}=${iW}`,
-               NW = EW.kd.encode(OW);
-             PW = new Uint8Array(4 + NW.length), LW = new DataView(PW.buffer), LW.setUint32(0, NW.length, !0), PW.set(NW, 4), mW.push(PW), cW.push(WW)
-           };
- ... (1355 more removed lines; see GitHub link above)
+       const aC = await lC.packKey(CC);
+       if (null === aC) return null;
+       const PC = (0, LC.c)(await lC.fetchPack(aC));
+       if (null === PC) throw new Error(`no texture pack at ${aC}`);
+       return {
+         pack: PC,
+         key: aC
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L2858-L2952` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L418) · [Before (L2858-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L2858-L2952)

```diff
-     class tW extends wW {
-       constructor(WW) {
-         super(WW)
-       }
-       add(WW, iW) {
-         if (!(WW instanceof EW.c)) throw new TypeError("packet must be an EncodedPacket.");
-         if (WW.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== iW && (!iW || "object" !== typeof iW)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, WW, iW)
-       }
-     }
-     class ZW extends NW {
-       constructor(WW) {
-         if (super(), !mW.v.includes(WW)) throw new TypeError(`Invalid subtitle codec '${WW}'. Must be one of: ${mW.v.join(", ")}.`);
-         this._codec = WW
-       }
- ... (79 more removed lines; see GitHub link above)
+ 
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L2954-L3597` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L420) · [Before (L2954-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L2954-L3597)

```diff
-       if (!WW) throw new Error("Assertion failed.")
-     }
-     OW.d(iW, {
-       $: () => fi,
-       $c: () => RW,
-       A: () => rW,
-       Bb: () => eW,
-       Bd: () => KW,
-       Cc: () => Si,
-       E: () => Ji,
-       Ec: () => ii,
-       F: () => Ti,
-       Fb: () => xi,
-       Gc: () => pW,
-       Hb: () => Ai,
-       Ic: () => sW,
- ... (628 more removed lines; see GitHub link above)
+       return null === CC || CC.metaData.id === aC.b
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L3599-L3632` → after: `L422-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L422-L425) · [Before (L3599-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L3599-L3632)

```diff
-     const wW = (WW, iW) => {
-         if (WW.filePos < WW.start || WW.filePos + iW > WW.end) throw new RangeError(`Tried reading [${WW.filePos}, ${WW.filePos+iW}), but slice is [${WW.start}, ${WW.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       tW = (WW, iW) => {
-         wW(WW, iW);
-         const OW = WW.bytes.subarray(WW.bufferPos, WW.bufferPos + iW);
-         return WW.bufferPos += iW, OW
-       };
-     var ZW, xW;
-     ! function(WW) {
-       WW[WW.Unsynchronisation = 128] = "Unsynchronisation", WW[WW.ExtendedHeader = 64] = "ExtendedHeader", WW[WW.ExperimentalIndicator = 32] = "ExperimentalIndicator", WW[WW.Footer = 16] = "Footer"
-     }(ZW || (ZW = {})),
-     function(WW) {
-       WW[WW.ISO_8859_1 = 0] = "ISO_8859_1", WW[WW.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", WW[WW.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", WW[WW.UTF_8 = 3] = "UTF_8"
-     }(xW || (xW = {}));
-     var lW = OW(41134);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function iC(CC) {
+       const DC = (0, LC.c)(CC);
+       return yC(DC) ? null : DC
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L3634-L3684` → after: `L427-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L427-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L427-L433) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L3634-L3684)

```diff
-     var bW = OW(41160),
-       jW = OW(41154);
-     var UW = OW(41171),
-       kW = OW(41164);
-     class sW {
-       constructor(WW) {
-         this.writer = WW, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(WW) {
-         this.helperView.setUint32(0, WW, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(WW) {
-         this.helperView.setUint32(0, Math.floor(WW / 2 ** 32), !1), this.helperView.setUint32(4, WW, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(WW) {
-         for (let iW = 0; iW < WW.length; iW++) this.helperView.setUint8(iW % 8, WW.charCodeAt(iW)), iW % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function XC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PC.b;
+       if (null === CC.pack) return null;
+       const {
+         packAssets: oC
+       } = await Promise.all([lC.e(238), lC.e(54)]).then((() => lC(65261)));
+       return oC(CC, DC)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L3686-L8303` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L435-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L435-L442) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L3686-L8303)

```diff
-     const MW = new Uint8Array(8),
-       KW = new DataView(MW.buffer),
-       SW = WW => [(WW % 256 + 256) % 256],
-       YW = WW => (KW.setUint16(0, WW, !1), [MW[0], MW[1]]),
-       yW = WW => (KW.setInt16(0, WW, !1), [MW[0], MW[1]]),
-       TW = WW => (KW.setUint32(0, WW, !1), [MW[1], MW[2], MW[3]]),
-       JW = WW => (KW.setUint32(0, WW, !1), [MW[0], MW[1], MW[2], MW[3]]),
-       hW = WW => (KW.setInt32(0, WW, !1), [MW[0], MW[1], MW[2], MW[3]]),
-       HW = WW => (KW.setUint32(0, Math.floor(WW / 2 ** 32), !1), KW.setUint32(4, WW, !1), [MW[0], MW[1], MW[2], MW[3], MW[4], MW[5], MW[6], MW[7]]),
-       nW = WW => (KW.setInt32(0, Math.floor(WW / 2 ** 32), !1), KW.setUint32(4, WW, !1), [MW[0], MW[1], MW[2], MW[3], MW[4], MW[5], MW[6], MW[7]]),
-       uW = WW => (KW.setInt16(0, 256 * WW, !1), [MW[0], MW[1]]),
-       oW = WW => (KW.setInt32(0, 65536 * WW, !1), [MW[0], MW[1], MW[2], MW[3]]),
-       dW = WW => (KW.setInt32(0, 2 ** 30 * WW, !1), [MW[0], MW[1], MW[2], MW[3]]),
-       eW = (WW, iW) => {
-         const OW = [];
-         let mW = WW;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function RC(CC) {
+       const DC = (0, AC.x)();
+       return null === DC ? () => {} : (DC.onmessage = DC => {
+         CC.readPlayerPack((0, KC.d)(DC.data))
+       }, () => {
+         DC.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L4)

```diff
-   53676: (WW, iW, OW) => {
+   35992: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L6-L7)

```diff
-       loadGlbAsset: () => Ji,
-       loadGlbTree: () => Ti
+       packDisplayName: () => rC,
+       packModelMessage: () => yC,
+       packModelSummary: () => XC,
+       refusedPackModels: () => iC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L11` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L11-L18) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L11)

```diff
-     var mW = OW(39088),
-       EW = OW(136),
-       NW = OW(1189);
+     var oC = lC(35997),
+       aC = lC(36004);
+     const PC = "DRACO",
+       AC = 0,
+       KC = 1,
+       LC = 0,
+       vC = 1,
+       bC = 32768;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L14-L102` → after: `L21-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L36) · [Before (L14-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L14-L102)

```diff
-       return (0, EW.isDiscordClient)() ? `https://${NW.d.discordDomain}/${WW.href}` : WW.href
-     }
-     const LW = {
-       scriptUrl: PW(new OW.U(OW(53679))),
-       wasmBinaryUrl: PW(new OW.U(OW(53687)))
-     };
-     var cW = OW(2388),
-       wW = OW(37245),
-       tW = OW.n(wW);
- 
-     function ZW() {
-       return tW()('(()=>{class WW extends Error{}function iW(iW,OW){const mW=iW._malloc(OW);if(0===mW)throw new WW(`Draco: the decoder\'s heap refused ${OW} bytes`);return mW}function OW(OW,mW,EW,NW){let PW=null,LW=null,cW=null;try{PW=new OW.Decoder,LW=new OW.DecoderBuffer,LW.Ini … [truncated]
-     }
-     var xW = OW(100),
-       lW = OW(5089),
-       AW = OW(299);
- ... (73 more removed lines; see GitHub link above)
+       const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
+       let lC = 0;
+       const oC = () => {
+           if (lC >= CC.byteLength) throw new RangeError("past the stream");
+           return CC[lC++]
+         },
+         aC = () => {
+           if (lC + 4 > CC.byteLength) throw new RangeError("past the stream");
+           const oC = DC.getUint32(lC, !0);
+           return lC += 4, oC
+         },
+         cC = () => {
+           let CC = 0;
+           for (let DC = 0; DC < 35; DC += 7) {
+             const lC = oC();
+             if (CC += (127 & lC) * 2 ** DC, 0 === (128 & lC)) return CC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L104-L112` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L38) · [Before (L104-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L104-L112)

```diff
-         }, OW.onerror = mW => {
-           OW.onmessage = null, OW.onerror = null, OW.terminate(), iW.reject(new Error(`Draco: the decode worker failed: ${mW.message}`)), TW(WW)
-         };
-         const EW = {
-           id: "decode",
-           seq: mW,
-           data: iW.data,
-           attributeIds: iW.attributeIds,
-           expected: iW.expected
+           throw new RangeError("varint too long")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L171-L186` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L41-L51) · [Before (L171-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L171-L186)

```diff
-         return function(WW, iW) {
-           var OW, mW, EW, NW, PW, LW, cW, wW, tW, ZW, xW, lW, AW, bW, jW;
-           const UW = new Map,
-             kW = OW => {
-               let mW = UW.get(OW);
-               if (!mW) {
-                 var EW;
-                 const NW = WW.bufferViews[OW],
-                   PW = null !== (EW = NW.byteOffset) && void 0 !== EW ? EW : 0;
-                 mW = {
-                   index: OW,
-                   bytes: iW.subarray(PW, PW + NW.byteLength),
-                   byteStride: NW.byteStride
-                 }, UW.set(OW, mW)
-               }
-               return mW
+         for (let CC = 0; CC < PC.length; CC++)
+           if (oC() !== PC.charCodeAt(CC)) return null;
+         const DC = oC(),
+           hC = oC(),
+           kC = oC(),
+           QC = oC(),
+           rC = oC() | oC() << 8;
+         if (2 !== DC) return null;
+         0 !== (rC & bC) && function(CC, DC, lC) {
+           const oC = () => {
+               DC(lC())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L188-L205` → after: `L53-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L53-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L53-L60) · [Before (L188-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L188-L205)

```diff
-             sW = new Map,
-             MW = iW => {
-               let OW = sW.get(iW);
-               if (!OW) {
-                 var mW;
-                 const EW = WW.accessors[iW];
-                 OW = {
-                   index: iW,
-                   count: EW.count,
-                   type: EW.type,
-                   numComponents: oW.o[EW.type],
-                   componentType: EW.componentType,
-                   normalized: null !== (mW = EW.normalized) && void 0 !== mW && mW,
-                   byteOffset: EW.byteOffset,
-                   bufferView: void 0 === EW.bufferView ? null : kW(EW.bufferView),
-                   min: EW.min,
- ... (2 more removed lines; see GitHub link above)
+             aC = () => {
+               let lC = 1,
+                 aC = !0;
+               for (; lC > 0;) {
+                 lC--, aC || oC(), aC = !1;
+                 const PC = CC();
+                 for (let lC = 0; lC < PC; lC++) oC(), DC(CC());
+                 lC += CC()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L209-L413` → after: `L63-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L63-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L63-L77) · [Before (L209-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L209-L413)

```diff
-             KW = null !== (OW = null === (mW = WW.extensionsUsed) || void 0 === mW ? void 0 : mW.includes("KHR_draco_mesh_compression")) && void 0 !== OW && OW,
-             SW = (null !== (EW = WW.meshes) && void 0 !== EW ? EW : []).map(((iW, OW) => {
-               const mW = iW.primitives.map(((iW, OW) => {
-                 var mW, EW, NW;
-                 const PW = KW ? null === (mW = iW.extensions) || void 0 === mW ? void 0 : mW.KHR_draco_mesh_compression : void 0;
-                 let LW = null;
-                 const cW = [];
-                 if (PW) {
-                   const OW = {
-                     vertices: WW.accessors[iW.attributes.POSITION].count,
-                     indices: void 0 === iW.indices ? 0 : WW.accessors[iW.indices].count,
-                     components: {}
-                   };
-                   LW = {
-                     bufferView: kW(PW.bufferView),
-                     attributeIds: {},
- ... (189 more removed lines; see GitHub link above)
+             PC = CC();
+           for (let AC = 0; AC < PC; AC++) CC(), aC();
+           aC()
+         }(cC, (DC => {
+           if (lC + DC > CC.byteLength) throw new RangeError("past the stream");
+           lC += DC
+         }), oC);
+         const yC = hC < 2 ? aC : cC;
+         if (kC === AC) return {
+           faces: 0,
+           vertices: aC(),
+           minor: hC
+         };
+         if (kC !== KC) return null;
+         if (QC === LC) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L415-L421` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L79-L81) · [Before (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L415-L421)

```diff
-             kind: mW,
-             data: NW.bytes,
-             offset: null !== (OW = EW.byteOffset) && void 0 !== OW ? OW : 0,
-             stride: LW,
-             components: PW,
-             glType: EW.componentType,
-             isNormalized: EW.normalized
+             faces: yC(),
+             vertices: yC(),
+             minor: hC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L450-L632` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L84-L86) · [Before (L450-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L450-L632)

```diff
-       }));
-       return new uW.d(OW, iW.indices, iW.totalVertices, ...fW(WW.position, OW))
-     }
- 
-     function qW(WW) {
-       const iW = WW.lastIndexOf("/");
-       return iW < 0 ? WW : WW.substring(iW + 1)
-     }
- 
-     function RW(WW) {
-       const iW = WW.lastIndexOf("/");
-       return iW < 0 ? "" : WW.substring(0, iW + 1)
-     }
- 
-     function GW(WW) {
-       return WW.name || `node${WW.index}`
- ... (167 more removed lines; see GitHub link above)
+         if (QC !== vC) return null;
+         oC(), hC < 2 && cC();
+         const iC = cC();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L634-L650` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L88-L90) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L634-L650)

```diff
-           url: this.imageUrl(PW),
-           noMipmap: Wi(NW),
-           invertY: !1,
-           samplingMode: zW(NW),
-           data: {
-             bytes: LW.bytes,
-             mimeType: cW,
-             label: wW,
-             context: `/textures/${mW}`
-           },
-           sets: {
-             wrapU: QW(NW.wrapS),
-             wrapV: QW(NW.wrapT),
-             ...tW,
-             coordinatesIndex: null !== (OW = null === EW || void 0 === EW ? void 0 : EW.texCoord) && void 0 !== OW ? OW : 0,
-             hasAlpha: iW
- ... (1 more removed lines; see GitHub link above)
+           faces: cC(),
+           vertices: iC,
+           minor: hC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L701-L708` → after: `L97-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L97-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L97-L121) · [Before (L701-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L701-L708)

```diff
-     function ci(WW) {
-       if (null === WW || void 0 === WW || !WW.min || !WW.max) return null;
-       const [iW, OW, mW] = WW.min, [EW, NW, PW] = WW.max, {
-         BoundingInfo: LW,
-         fA: cW
-       } = (0, Ni.c)();
-       return new LW(new cW(iW, OW, mW), new cW(EW, NW, PW))
-     }
+     function hC(CC, DC, lC) {
+       var oC, aC;
+       if (null === (oC = null === (aC = CC.extensionsUsed) || void 0 === aC ? void 0 : aC.includes("KHR_draco_mesh_compression")) || void 0 === oC || !oC) return null;
+       for (const rC of null !== (PC = CC.meshes) && void 0 !== PC ? PC : []) {
+         var PC;
+         for (const oC of rC.primitives) {
+           var AC, KC, LC, vC, bC, hC;
+           const aC = null === (AC = oC.extensions) || void 0 === AC ? void 0 : AC.KHR_draco_mesh_compression;
+           if ("object" !== typeof aC || null === aC) continue;
+           const PC = null === (KC = CC.bufferViews) || void 0 === KC ? void 0 : KC[aC.bufferView];
+           if (null === DC || void 0 === PC) return kC;
+           const rC = null !== (LC = PC.byteOffset) && void 0 !== LC ? LC : 0,
+             yC = cC(DC.subarray(rC, rC + PC.byteLength));
+           if (null === yC && !lC) continue;
+           const iC = null !== (vC = CC.accessors) && void 0 !== vC ? vC : [],
+             XC = null === (bC = iC[oC.attributes.POSITION]) || void 0 === bC ? void 0 : bC.count,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L711-L809` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L124-L125) · [Before (L711-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L711-L809)

```diff
-       (0, Pi.f)(WW) || (WW.geometry && WW.geometry.useBoundingInfoFromGeometry ? WW._updateBoundingInfo() : WW.refreshBoundingInfo(!0, !0))
-     }
-     class ti {
-       constructor(WW, iW) {
-         this.rb = WW, this.decode = iW, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(WW) {
-         let iW = this.viewData.get(WW.index);
-         return iW || (iW = this.bufferData.then((() => WW.bytes)), this.viewData.set(WW.index, iW)), iW
-       }
-       viewBuffer(WW) {
-         let iW = this.viewBuffers.get(WW.index);
-         return iW || (iW = this.viewBytes(WW).then((WW => new((0, Ni.c)().OZ)(this.rb.VA(), WW, !1))), this.viewBuffers.set(WW.index, iW)), iW
-       }
-       vertexBuffer(WW, iW) {
-         const {
- ... (83 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = CC.name) && void 0 !== DC ? DC : CC.fromFolderName || CC.id
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L812-L816` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L128-L129) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L812-L816)

```diff
-     function Mi(WW, iW) {
-       if (iW && Object.keys(iW).length > 0) {
-         const OW = WW.metadata = WW.metadata || {};
-         (OW.uH = OW.uH || {}).extras = iW
-       }
+     function yC(CC, DC, lC) {
+       return `Texture pack "${CC}": model "${DC}" was not loaded because it ${lC}. The default model is used instead.`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L819-L998` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L132-L137) · [Before (L819-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L819-L998)

```diff
-     function Ki(WW, iW) {
-       iW.position = WW.translation ? li.fA.FromArray(WW.translation) : li.fA.Zero(), iW.rotationQuaternion = WW.rotation ? li.Quaternion.FromArray(WW.rotation) : li.Quaternion.Identity(), iW.YZ = WW.scale ? li.fA.FromArray(WW.scale) : li.fA.One()
-     }
-     class Si {
-       constructor(WW, iW) {
-         if (this.rb = WW, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, iW) {
-           const iW = WW.VA(),
-             OW = WW.jD.add((() => {
-               this.dispose()
-             })),
-             mW = iW.DA.add((() => {
-               for (const WW of [...this.geometries, ...this.meshes, ...this.textures]) WW._rebuild()
-             }));
-           this.release = () => {
-             WW.jD.remove(OW), iW.DA.remove(mW)
-           }
- ... (164 more removed lines; see GitHub link above)
+     function iC(CC, DC, lC) {
+       let {
+         strictDraco: PC = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const AC = {};
+       for (const [KC, LC] of Object.entries(DC)) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L1000-L1019` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L139-L146) · [Before (L1000-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L1000-L1019)

```diff
-         const PW = this.create((() => {
-           const PW = (0, ki.b)({
-             name: OW,
-             rb: this.rb,
-             sets: {
-               ...(0, Li.d)(this.asset, WW, mW, EW),
-               fillMode: iW
-             },
-             unrendered: !0
-           });
-           return NW = PW.model, PW.mirror
-         }));
-         let LW = Promise.resolve();
-         if (WW) {
-           const iW = `/materials/${WW.index}`,
-             mW = NW.diffuseTexture;
- ... (4 more removed lines; see GitHub link above)
+         if (LC.startsWith("data:")) try {
+           const CC = new Uint8Array((0, aC.q)(LC));
+           if (DC = (0, oC.d)(CC), null === DC) {
+             const {
+               json: lC,
+               bin: oC
+             } = (0, aC.w)(CC);
+             DC = hC(lC, oC, PC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L1021-L1026` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L148-L151) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L1021-L1026)

```diff
-           Mi(PW, WW.extras), si(PW, iW)
-         }
-         return this.tree.materials.push(PW), {
-           material: PW,
-           promise: LW
-         }
+         } catch {
+           DC = "is not a binary glTF 2.0 file"
+         } else DC = "loads data from outside the file";
+         DC && (AC[KC] = DC, lC && console.warn(yC(CC, KC, DC)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L1030-L1080` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/237.js#L156-L161) · [Before (L1030-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/237.js#L1030-L1080)

```diff
-     function yi() {
-       xi.f.dracoDecodes = SW.decodes, xi.f.dracoWorkersStarted = SW.workersStarted, xi.f.dracoMostWorkers = SW.mostWorkers
-     }
-     async function Ti(WW, iW, OW, EW, NW) {
-       try {
-         return await async function(WW, iW, OW, EW, NW, PW) {
-           var LW;
-           let cW;
-           const wW = null === (LW = (0, Ui.h)()) || void 0 === LW ? void 0 : LW.TZ,
-             tW = null !== wW && void 0 !== wW && wW.Lb && iW === wW.bD() ? wW : null,
-             ZW = NW && !tW;
-           return await Ei(WW, iW, OW, EW, mW.b, (WW => (cW = new Si(iW, ZW), new Yi(WW, iW, cW, ZW, new ti(iW, EW), PW, tW).load())), !NW), cW
-         }(WW, iW, OW, HW, EW, NW)
-       } finally {
-         yi()
-       }
- ... (35 more removed lines; see GitHub link above)
+     function XC(CC, DC) {
+       const lC = Object.keys(DC);
+       if (0 === lC.length) return null;
+       if (1 === lC.length) return yC(CC, lC[0], DC[lC[0]]);
+       const oC = lC.map((CC => `"${CC}" ${DC[CC]}`)).join("; ");
+       return `Texture pack "${CC}": ${lC.length} models were not loaded (${oC}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L4-L6)

```diff
-   53694: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => NW
+   35997: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => TC,
+       f: () => UC,
+       i: () => ZC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L8-L9` → after: `L10-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L10-L67) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L8-L9)

```diff
-     var mW = OW(37245),
-       EW = OW.n(mW);
+     var oC = lC(36004);
+     const aC = {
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
+       PC = {
+         items: 1024,
+         perFile: 1024,
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L11-L12` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L69-L70) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L11-L12)

```diff
-     function NW() {
-       return EW()('/*! For license information please see 1yqdn.procGen.worker.c2d9f7e9.worker.js.LICENSE.txt */\n(()=>{var WW={46:WW=>{const iW="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,OW=()=>iW.now(),mW=WW=>WW===1/0||(WW=> … [truncated]
+     function yC(CC) {
+       return CC.toLocaleString("en-US")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L14-L17` → after: `L72-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L72-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L72-L146) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L14-L17)

```diff
-   },
-   37245: WW => {
-     WW.exports = function(WW, iW, OW, mW) {
-       var EW = self || window;
+ 
+     function iC(CC, DC, lC) {
+       return CC > DC ? `has ${yC(CC)} ${lC} (the limit is ${yC(DC)})` : null
+     }
+ 
+     function XC(CC, DC) {
+       return Number.isInteger(CC) && CC >= 0 && CC < (null !== DC && void 0 !== DC ? DC : 0)
+     }
+ 
+     function RC(CC) {
+       return Number.isInteger(CC) && CC >= 0
+     }
+ 
+     function EC(CC, DC) {
+       return void 0 !== CC && (!Array.isArray(CC) || CC.length > DC)
+     }
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L19-L32` → after: `L148-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L148-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L148-L391) · [Before (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L19-L32)

```diff
-         try {
-           var NW;
-           try {
-             NW = new EW.Blob([WW])
-           } catch (wW) {
-             (NW = new(EW.BlobBuilder || EW.WebKitBlobBuilder || EW.MozBlobBuilder || EW.MSBlobBuilder)).append(WW), NW = NW.getBlob()
-           }
-           var PW = EW.URL || EW.webkitURL,
-             LW = PW.createObjectURL(NW),
-             cW = new EW[iW](LW, OW);
-           return PW.revokeObjectURL(LW), cW
-         } catch (wW) {
-           return new EW[iW]("data:application/javascript,".concat(encodeURIComponent(WW)), OW)
-         }
+         return function(CC, DC) {
+           var lC, AC, cC, yC, RC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC;
+           const VC = Array.isArray(CC.extensionsUsed) && CC.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(CC, DC) {
+               var lC, oC;
+               const {
+                 items: aC,
+                 perFile: AC,
+                 surfaces: KC,
+                 few: LC,
+                 bounds: vC,
+                 attributeMembers: bC
+               } = PC;
+               if (EC(CC.extensionsRequired, LC) || EC(CC.animations, 1 / 0) || EC(CC.skins, 1 / 0)) return !0;
+               if (null !== (lC = CC.animations) && void 0 !== lC && lC.length || null !== (oC = CC.skins) && void 0 !== oC && oC.length) return !1;
+               if ([
+ ... (228 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L34-L35` → after: `L393-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L393-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/238.js#L393-L420) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/238.js#L34-L35)

```diff
-         if (!mW) throw Error("Inline worker is not supported");
-         return new EW[iW](mW, OW)
+         if (lC instanceof oC.n) return lC.reason;
+         throw lC
+       }
+     }
+   },
+   36004: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => QC,
+       d: () => kC,
+       h: () => yC,
+       j: () => AC,
+       n: () => PC,
+       p: () => rC,
+       q: () => cC,
+       t: () => hC,
+       u: () => KC,
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   53708: (WW, iW, OW) => {
+   36008: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/239.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/239.js#L6)

```diff
-       default: () => NW
+       animatedBlockTextures: () => LC,
+       armourAtlasUrl: () => AC,
+       averageColors: () => vC,
+       blockAtlasUrls: () => PC,
+       blockAtlasWidth: () => oC,
+       buildHash: () => cC,
+       builtTextureIndexFingerprint: () => bC,
+       imagesPerAtlas: () => aC,
+       outputHash: () => hC,
+       rotatedBlockTextures: () => KC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L8-L37` → after: `L17-L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L17-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/239.js#L17-L10922) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/239.js#L8-L37)

```diff
-     var mW = OW(37245),
-       EW = OW.n(mW);
- 
-     function NW() {
-       return EW()('(()=>{var WW={22:(WW,iW,OW)=>{WW.exports=OW.p+"static/media/bloxd_wasm_bg.c887ae513bec2c674549.wasm"},28:(WW,iW,OW)=>{WW.exports=OW.p+"static/media/bloxd_wasm_textures_bg.5f6ebeba7b776ee2ab3c.wasm"},15:(WW,iW,OW)=>{WW.exports=OW.p+"static/media/zstdDecodeWorker … [truncated]
-     }
-   },
-   37245: WW => {
-     WW.exports = function(WW, iW, OW, mW) {
-       var EW = self || window;
-       try {
-         try {
-           var NW;
-           try {
-             NW = new EW.Blob([WW])
-           } catch (wW) {
- ... (14 more removed lines; see GitHub link above)
+     const oC = 8,
+       aC = [256, 256, 256, 256, 256, 256, 130],
+       PC = [lC(36017), lC(36022), lC(36024), lC(36032), lC(36040), lC(36047), lC(36050)],
+       AC = lC(36052),
+       KC = {
+         "alloy_kiln_top[rot[1": lC(36055),
+         "alloy_kiln_top[rot[2": lC(36059),
+         "alloy_kiln_top[rot[3": lC(36068),
+         "alloy_kiln_top[rot[4": lC(36076),
+         "auto_bench_top[rot[1": lC(36080),
+         "auto_bench_top[rot[2": lC(36084),
+         "auto_bench_top[rot[3": lC(36086),
+         "auto_bench_top[rot[4": lC(36092),
+         "belt_tunnel_exit_top[rot[1": lC(36098),
+         "belt_tunnel_exit_top[rot[2": lC(36100),
+         "belt_tunnel_exit_top[rot[3": lC(36104),
+ ... (10890 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4-L93` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L4-L6) · [Before (L4-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L4-L93)

```diff
-   37727: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW,
-       c: () => EW,
-       d: () => NW
-     });
-     var mW = OW(1755);
-     class EW extends Error {
-       constructor(WW) {
-         super("The game server didn't answer in time"), this.leg = WW, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const NW = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
- ... (74 more removed lines; see GitHub link above)
+   37967: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       WasmTextureWorker: () => XC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L95-L105` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L8-L11) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L95-L105)

```diff
-     var mW = OW(182);
-     const EW = 32 * OW(37260).d,
-       NW = 6144,
-       PW = 4608,
-       LW = 512,
-       cW = function() {
-         const WW = xW(mW.f.maxChunkHorizAddDistance + 1, mW.f.maxChunkVertAddDistance + 1);
-         let iW = WW;
-         for (; ZW(iW) < WW;) iW++;
-         return iW
-       }();
+     var oC = lC(684),
+       aC = lC(4643),
+       PC = lC(37970),
+       AC = lC.n(PC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L107-L108` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L13-L14) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L107-L108)

```diff
-     function wW(WW) {
-       return Math.floor(EW * WW / NW)
+     function KC() {
+       return AC()('(()=>{var CC={d:(DC,lC)=>{for(var oC in lC)CC.o(lC,oC)&&!CC.o(DC,oC)&&Object.defineProperty(DC,oC,{enumerable:!0,get:lC[oC]})},o:(CC,DC)=>Object.prototype.hasOwnProperty.call(CC,DC),r:CC=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(C … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L112-L120` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L23) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L112-L120)

```diff
-       const iW = ZW(WW);
-       let OW = mW.f.maxChunkHorizAddDistance,
-         EW = mW.f.maxChunkVertAddDistance;
-       if (xW(OW + 1, EW + 1) <= iW) return null;
-       for (; xW(OW + 1, EW + 1) > iW && (OW > 0 || EW > 0);) OW > EW ? OW-- : EW--;
-       return {
-         horizontal: OW,
-         vertical: EW
-       }
+       return "" === CC ? [] : CC.split("\0")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L124` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L27-L28) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L124)

```diff
-       return WW - Math.floor(WW / 6)
+       if ("" !== CC)
+         for (const DC of CC.split("\n")) console.error(DC)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L128-L191` → after: `L32-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L32-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L32-L69) · [Before (L128-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L128-L191)

```diff
-       const OW = Math.max(WW, iW);
-       let mW = 0;
-       for (let EW = -OW; EW <= OW; EW++)
-         for (let NW = -OW; NW <= OW; NW++)
-           for (let PW = -OW; PW <= OW; PW++) lW(WW, iW, EW, NW, PW) && mW++;
-       return mW
-     }
- 
-     function lW(WW, iW, OW, mW, EW) {
-       const NW = OW * OW + EW * EW;
-       return WW === iW ? NW + mW * mW <= WW * WW : WW > iW ? Math.abs(mW) <= iW && NW + mW * mW <= WW * WW : NW <= WW * WW && NW + mW * mW <= iW * iW
-     }
-   },
-   37711: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => yW,
- ... (48 more removed lines; see GitHub link above)
+       return async function(CC, DC) {
+         const lC = Object.keys(CC),
+           oC = [],
+           aC = new Map,
+           PC = new Uint32Array(lC.length);
+         for (const [AC, KC] of lC.entries()) {
+           const {
+             url: DC
+           } = CC[KC];
+           aC.has(DC) || (aC.set(DC, oC.length), oC.push(DC)), PC[AC] = aC.get(DC)
+         }
+         return {
+           sources: await DC(oC),
+           names: lC.join("\0"),
+           sourceOfName: PC
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L193-L206` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L71-L76) · [Before (L193-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L193-L206)

```diff
-       }
-       return "number" === typeof OW && Number.isFinite(OW) && OW > 0 ? {
-         footprintBytes: OW * bW * kW,
-         basis: `memory-${OW}`,
-         namesLimit: !0
-       } : "android" === iW ? {
-         footprintBytes: KW,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: YW(xW.l),
-         basis: "unreported",
-         namesLimit: !1
-       }
+         }(CC.filter((CC => !CC.startsWith("data:"))), DC);
+         return Promise.all(CC.map((CC => {
+           var DC;
+           return (0, hC.e)(null !== (DC = lC.get(CC)) && void 0 !== DC ? DC : CC)
+         })))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L209-L221` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L79-L81) · [Before (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L209-L221)

```diff
-     function YW(WW) {
-       return jW + WW * UW
-     }
- 
-     function yW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uW(),
-         iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NW.siteUsed;
-       if ("android" !== WW.os || "mobileAndroid" === iW) return !0;
-       const {
-         footprintBytes: OW,
-         basis: mW
-       } = SW(WW);
-       return "android" === mW || OW > 2 * bW
+     function yC(CC, DC) {
+       const lC = bC.n.from(CC, DC ? bC.k.Optional : bC.k.Error);
+       return lC.code !== bC.k.Fetch && lC.code !== bC.k.Error && (0, vC.e)(lC.message), lC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L225-L226` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L85) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L225-L226)

```diff
-       const iW = Math.min(WW, YW(xW.e));
-       return jW + Math.max(0, iW - jW) / 2
+       return CC.message ? new Error(`the texture worker failed: ${CC.message}`) : new bC.n(bC.k.Load, "the texture worker failed to start")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L228-L250` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L87-L91) · [Before (L228-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L228-L250)

```diff
- 
-     function JW(WW, iW, OW) {
-       var EW, NW, PW, LW;
-       let cW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         {
-           footprintBytes: wW,
-           basis: lW,
-           namesLimit: AW
-         } = SW(WW);
-       OW && (wW = TW(wW), lW += "+killed", AW = !0), null !== iW && YW(iW) < wW && (wW = YW(iW), lW += "+learned", AW = !0), lW += (0, ZW.B)(null !== (EW = WW.x32) && void 0 !== EW ? EW : null) + (0, tW.j)(null !== (NW = WW.lowRam) && void 0 !== NW ? NW : null), "fix" === WW.x32  … [truncated]
-       const bW = function(WW) {
-           const iW = Math.floor((WW - jW) / UW);
-           return Math.min(xW.e, Math.max(xW.j, iW))
-         }(wW),
-         kW = AW && bW < xW.e ? Math.min(bW, xW.h) : bW,
-         MW = (0, xW.o)(kW);
- ... (7 more removed lines; see GitHub link above)
+     class XC {
+       constructor(CC) {
+         this.worker = CC, this.failure = void 0, this.abandonStep = null, CC.addEventListener("error", (CC => {
+           CC.preventDefault(), this.failure ??= iC(CC)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L252-L266` → after: `L93-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L93-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L93-L203) · [Before (L252-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L252-L266)

```diff
-     }
-     let hW = null,
-       HW = null,
-       nW = null;
- 
-     function uW() {
-       var WW, iW;
-       return hW ??= {
-         os: (0, EW.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, PW.j)()
-       }, {
-         ...hW,
-         x32: null !== (WW = (0, ZW.y)()) && void 0 !== WW ? WW : void 0,
-         lowRam: null !== (iW = (0, tW.h)()) && void 0 !== iW ? iW : void 0
+       static async generateRequired(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bC.b,
+           vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const hC = (0, LC.k)();
+         if (null !== hC) throw yC(new bC.n(bC.k.Load, hC), !1);
+         let kC;
+         const iC = new AbortController;
+         try {
+           kC = new XC(function() {
+             try {
+               return new KC
+             } catch (CC) {
+               throw new bC.n(bC.k.Load, `the texture worker failed to start: ${(0,cC.e)(CC)}`)
+             }
+           }());
+           const hC = (0, LC.e)().catch((CC => {
+ ... (95 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L268-L285` → after: `L205-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L205-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L205-L233) · [Before (L268-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L268-L285)

```diff
-     }
- 
-     function oW() {
-       return JW(uW(), (0, LW.e)(), (0, cW.K)("wasm").length > 0, DW())
-     }
- 
-     function dW() {
-       return nW ??= (0, lW.o)(JW(uW(), null, !1, DW()).chunkCap), nW
-     }
-     const eW = "wasmMemoryRecord",
-       vW = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function gW() {
- ... (2 more removed lines; see GitHub link above)
+       async generateOptional() {
+         let CC;
+         try {
+           CC = await this.request({
+             type: "optional"
+           }, [])
+         } catch (DC) {
+           throw yC(DC, !0)
+         } finally {
+           this.terminate()
+         }
+         return QC(CC.warnings),
+           function(CC) {
+             let {
+               blocks: DC,
+               counts: lC,
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L287-L312` → after: `L235-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L235-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L235-L278) · [Before (L287-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L287-L312)

```diff
-         WW = JSON.parse(null !== (iW = (0, wW.p)((0, wW.y)(), eW)) && void 0 !== iW ? iW : "null")
-       } catch {
-         return vW
-       }
-       if ("object" !== typeof WW || null === WW) return vW;
-       const {
-         halvedAt: OW,
-         reloadSpent: mW
-       } = WW;
-       return {
-         halvedAt: "number" === typeof OW && Number.isFinite(OW) ? OW : null,
-         reloadSpent: !0 === mW
-       }
-     }
- 
-     function DW() {
- ... (10 more removed lines; see GitHub link above)
+         this.worker.terminate(), null === (CC = this.abandonStep) || void 0 === CC || CC.call(this)
+       }
+       request(CC, DC, lC) {
+         return new Promise(((oC, aC) => {
+           if (void 0 !== this.failure) return void aC(this.failure);
+           let PC = bC.q.None,
+             AC = 0,
+             KC = null;
+           const LC = () => {
+             var CC;
+             null === (CC = KC) || void 0 === CC || CC.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             LC(), aC(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = DC => {
+             let {
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L340` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L283) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L340)

```diff
-       return WW.setChunkCap(iW.chunkCap)
+       return DC > 0 ? `${CC}, its module's memory ${Math.round(DC/2**20)} MiB` : CC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L343` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L286) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L343)

```diff
-   37724: (WW, iW, OW) => {
+   37981: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L345` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L288) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L345)

```diff
-       b: () => JW,
+       c: () => oC,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L347-L352` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L290-L291) · [Before (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L347-L352)

```diff
-       h: () => ZW,
-       k: () => SW,
-       o: () => kW,
-       p: () => yW,
-       u: () => TW,
-       w: () => xW
+       i: () => PC,
+       l: () => AC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L354-L388` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L293-L294) · [Before (L354-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L354-L388)

```diff
-     var mW = OW(37260),
-       EW = OW(37717);
-     const NW = 64 * mW.b,
-       PW = 40 * mW.d,
-       LW = 36 * mW.d,
-       cW = 20 * mW.d,
-       wW = 2 * mW.d,
-       tW = 5 * mW.d;
- 
-     function ZW(WW) {
-       return "footprint" !== WW && "gcPressure" !== WW
-     }
- 
-     function xW(WW) {
-       return ZW(WW) ? "wasm memory was refused" : "gcPressure" === WW ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
-     }
- ... (19 more removed lines; see GitHub link above)
+     const oC = 1024,
+       aC = 1024 * oC;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L391-L394` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L297) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L391-L394)

```diff
-       return {
-         targetBytes: WW,
-         leastBytes: 0
-       }
+       return 2 ** Math.floor(Math.log2(Math.max(1, CC / aC)))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L398-L403` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L301) · [Before (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L398-L403)

```diff
-       return WW >= EW.e ? sW : MW
-     }
-     const YW = 2 * NW;
- 
-     function yW(WW, iW, OW) {
-       return WW + iW + YW > OW
+       return (CC / aC).toFixed(1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L405-L604` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L303-L307) · [Before (L405-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L405-L604)

```diff
-     const TW = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? WW => {
-         requestIdleCallback(WW)
-       } : null
-     };
-     class JW {
-       constructor(WW, iW, OW) {
-         let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TW;
-         this.memory = WW, this.readPeakStoredChunks = iW, this.onError = OW, this.clock = mW, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(WW, iW, OW) {
-         this.shedding = {
- ... (184 more removed lines; see GitHub link above)
+   },
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L606` → after: `L309-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L309-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L309-L318) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L606)

```diff
-           return WW()
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+           }
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L608` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/240.js#L320) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/240.js#L608)

```diff
-           return this.stop(), this.onError(OW), iW
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 1. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L4-L16` → after: `L5-L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L5-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/241.js#L5-L8304) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/241.js#L4-L16)

```diff
-   37314: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       ITEM_FILES_WITHOUT_SPRITE: () => LW,
-       ITEM_SPRITES: () => NW,
-       ITEM_SPRITES_WITHOUT_FILE: () => PW,
-       ITEM_SPRITE_RUNS: () => EW,
-       MAX_SPRITE_ITEM_ID: () => mW
-     });
-     const mW = 10113,
-       EW = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       NW = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       PW = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       LW = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   41961: (CC, DC, lC) => {
+     function oC() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function aC(CC) {
+       return CC instanceof Uint8Array && (!oC() || !Buffer.isBuffer(CC))
+     }
+ 
+     function PC(CC) {
+       return CC instanceof ArrayBuffer
+     }
+ 
+     function AC(CC) {
+       return !!oC() && Buffer.isBuffer(CC)
+     }
+ ... (8284 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/242.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/242.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L4-L7)

```diff
-   42468: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW,
-       f: () => NW
+   43534: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L9-L10)

```diff
-     var mW = OW(2300),
-       EW = OW(1052);
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L12-L19` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L11-L12) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L12-L19)

```diff
-     function NW(WW, iW) {
-       return null !== WW.gameSource && (0, mW.m)(iW, WW.gameSource)
-     }
- 
-     function PW(WW, iW) {
-       if (null === WW.gameSource || "" === WW.gameSource || null === iW) return !0;
-       const OW = (0, EW.i)(iW) ? (0, EW.n)(iW) : null;
-       return null !== OW && NW(WW, OW)
+     function PC() {
+       return aC()('/*! For license information please see replayMoments.worker.ef875095.worker.js.LICENSE.txt */\n(()=>{var CC={14:(CC,DC,lC)=>{var oC=lC(17),aC=lC(26);CC.exports={Protocol:oC.Service,assemble:oC.assembleProtocol},aC.copyOwnProperties(oC,CC.exports)},17:(CC,DC,lC) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L22-L36` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L15-L17) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L22-L36)

```diff
-   42452: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => LW
-     });
-     var mW = OW(632),
-       EW = OW(42455),
-       NW = OW(42348);
-     async function PW(WW) {
-       const iW = await (0, EW.h)({
-         Helmet: OW(39154),
-         Chestplate: OW(39156),
-         Gauntlets: OW(39176),
-         Leggings: OW(39163),
-         Boots: OW(39167)
-       } [mW.d[WW]]);
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L68-L284` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L20) · [Before (L68-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L68-L284)

```diff
-           cW = await createImageBitmap(LW, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
-         } catch (wW) {
-           throw new EW.c("decode", `grayscale armour ${mW.d[WW]}`, {
-             cause: wW
-           })
-         }
-         return {
-           id: this.register(cW),
-           width: OW,
-           height: NW
-         }
-       }
-       part(WW) {
- ... (201 more removed lines; see GitHub link above)
+           var PC;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L286` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L22) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L286)

```diff
-             OW = YW(await this.fetchFile(mW))
+             PC = new aC.Blob([CC])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L288-L290` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L24) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L288-L290)

```diff
-             throw new NW.c("fetch", mW, {
-               cause: EW
-             })
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L292-L518` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L26-L29) · [Before (L292-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L292-L518)

```diff
-           this.glbTakenCount.get(WW.word) === iW && this.glbImages.set(WW.word, OW)
-         }
-         const mW = null === (iW = OW) || void 0 === iW ? void 0 : iW[WW.index];
-         if (!mW) throw new NW.c("decode", `image ${WW.index} of file ${2147483647&WW.word}`, {
-           cause: null
-         });
-         return mW
-       }
-     }
- 
-     function UW(WW) {
-       let {
-         kind: iW,
-         index: OW,
-         word: mW
-       } = WW;
- ... (211 more removed lines; see GitHub link above)
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L520` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L31) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L520)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", mW), window.onbeforeunload = null
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L588-L635` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/242.js#L34-L35) · [Before (L588-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/242.js#L588-L635)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", iW)
-       }
-     }
-   },
-   42402: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => SW,
-       e: () => xW,
-       g: () => sW,
-       k: () => KW,
-       o: () => MW,
-       q: () => YW
-     });
-     var mW = OW(167),
-       EW = OW(25),
-       NW = OW(27),
- ... (32 more removed lines; see GitHub link above)
+         if (!oC) throw Error("Inline worker is not supported");
+         return new aC[DC](oC, lC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L4-L7)

```diff
-   37444: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => LW,
-       e: () => PW
+   54361: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadGlbAsset: () => SD,
+       loadGlbTree: () => jD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L32` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L9-L11) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L9-L32)

```diff
-     var mW = OW(4459);
-     let EW = null,
-       NW = null;
- 
-     function PW() {
-       return NW ??= OW.e(241).then((() => OW(37314))).then((WW => {
-         let {
-           ITEM_SPRITES: iW,
-           ITEM_SPRITES_WITHOUT_FILE: OW,
-           ITEM_FILES_WITHOUT_SPRITE: NW
-         } = WW;
-         EW = function(WW, iW, OW) {
-           const EW = new Set,
-             NW = (0, mW.w)(iW);
-           let PW = 0;
-           for (const [mW, LW] of WW.entries()) mW === NW[PW] ? PW++ : EW.add(LW);
- ... (8 more removed lines; see GitHub link above)
+     var oC = lC(40003),
+       aC = lC(157),
+       PC = lC(1323);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L35-L52` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L14) · [Before (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L35-L52)

```diff
-       var iW, OW;
-       return null !== (iW = null === (OW = EW) || void 0 === OW ? void 0 : OW.has(WW)) && void 0 !== iW && iW
-     }
-   },
-   37436: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => tW,
-       d: () => cW,
-       f: () => LW,
-       i: () => wW
-     });
-     var mW = OW(2047);
-     let EW = null,
-       NW = 0;
-     const PW = new Set;
- 
- ... (2 more removed lines; see GitHub link above)
+       return (0, aC.isDiscordClient)() ? `https://${PC.c.discordDomain}/${CC.href}` : CC.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L56-L65` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L25) · [Before (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L56-L65)

```diff
-       return NW
-     }
- 
-     function wW(WW) {
-       EW = WW, NW++, (0, mW.b)();
-       for (const iW of PW) iW()
-     }
- 
-     function tW(WW) {
-       PW.add(WW)
+       return bC()('(()=>{class CC extends Error{}function DC(DC,lC){const oC=DC._malloc(lC);if(0===oC)throw new CC(`Draco: the decoder\'s heap refused ${lC} bytes`);return oC}function lC(lC,oC,aC,PC){let AC=null,KC=null,LC=null;try{AC=new lC.Decoder,KC=new lC.DecoderBuffer,KC.Ini … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L67-L73` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L27-L31) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L67-L73)

```diff
-   },
-   37441: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW,
-       d: () => LW
-     });
-     var mW = OW(37444);
+     var hC = lC(125),
+       kC = lC(5424),
+       QC = lC(346);
+     const rC = 2;
+     const yC = 1e3;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L78-L84` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L45-L52) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L78-L84)

```diff
-       return EW ??= OW.e(74).then((() => OW(42663))).catch((WW => {
-         throw EW = null, WW
-       })), EW
-     }
- 
-     function LW() {
-       return NW ??= Promise.all([PW(), (0, mW.e)()]).then((WW => {
+       if (!iC) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: CC,
+         wasmBinaryUrl: DC
+       } = iC;
+       return XC ??= (0, LC.R)(DC), XC.catch((() => {
+         XC = null
+       })), nC.workersStarted++, Promise.all([XC, (0, QC.o)()]).then((DC => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L86-L89` → after: `L54-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L54-L72) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L86-L89)

```diff
-         return iW
-       }), (WW => {
-         throw NW = null, WW
-       })), NW
+         return new Promise(((DC, oC) => {
+           const aC = new cC;
+           aC.onerror = CC => {
+             aC.onmessage = null, aC.onerror = null, aC.terminate(), oC(new Error("Draco: the decode worker failed to start" + (CC.message ? `: ${CC.message}` : " (its script did not load)")))
+           }, aC.onmessage = CC => {
+             let {
+               data: lC
+             } = CC;
+             aC.onmessage = null, aC.onerror = null, "initDone" === lC.id ? DC(aC) : (aC.terminate(), oC(new Error(`Draco: ${"initError"===lC.id?lC.message:"the worker did not start"}`)))
+           };
+           const PC = lC.slice().buffer,
+             AC = {
+               id: "init",
+               url: CC,
+               wasmBinary: PC
+             };
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L129` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L76-L78) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L129)

```diff
-       return "object" !== typeof WW || null === WW || Array.isArray(WW) ? void 0 : WW
+       const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1);
+       const lC = EC.shift();
+       lC && BC(lC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L134` → after: `L82-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L82-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L82-L117) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L134)

```diff
-       return "string" === typeof WW ? (0, cW.r)(WW, iW) : iW
+       CC.busy = !0, CC.releaseTimer && (clearTimeout(CC.releaseTimer), CC.releaseTimer = null);
+       CC.worker.then((lC => {
+         const oC = xC++;
+         lC.onmessage = aC => {
+           let {
+             data: PC
+           } = aC;
+           if (("decoded" === PC.id || "decodeError" === PC.id) && PC.seq === oC) {
+             if (lC.onmessage = null, lC.onerror = null, "decoded" === PC.id) return nC.decodes++, DC.resolve({
+               indices: PC.indices,
+               attributes: PC.attributes,
+               totalVertices: PC.totalVertices
+             }), void(() => {
+               const DC = EC.shift();
+               DC ? SC(CC, DC) : (CC.busy = !1, CC.releaseTimer = setTimeout((() => {
+                 const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1), CC.worker.then((CC => {
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L138` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L121-L136) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L138)

```diff
-       return kW(WW.width, tW)
+       const DC = RC.find((CC => !CC.busy));
+       if (DC) SC(DC, CC);
+       else {
+         if (wC ??= (0, kC.g)() ? 1 : function(CC, DC) {
+             const lC = CC ? Math.max(1, Math.min(Math.floor(.5 * CC), 4)) : 1;
+             return DC ? Math.min(lC, rC) : lC
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hC.isMobile)()), RC.length < wC) {
+           const DC = {
+             worker: uC(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return RC.push(DC), nC.mostWorkers = Math.max(nC.mostWorkers, RC.length), void SC(DC, CC)
+         }
+         EC.push(CC)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L141-L144` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L139-L148) · [Before (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L141-L144)

```diff
-     function MW(WW, iW) {
-       var OW;
-       const mW = null !== (OW = WW.applyTo) && void 0 !== OW ? OW : "both";
-       return "both" === mW || mW === iW
+     function sC(CC, DC, lC) {
+       return new Promise(((oC, aC) => {
+         BC({
+           data: new Int8Array(CC.buffer, CC.byteOffset, CC.byteLength).slice(),
+           attributeIds: DC,
+           expected: lC,
+           resolve: oC,
+           reject: aC
+         })
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L148-L270` → after: `L163-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L163-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L163-L252) · [Before (L148-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L148-L270)

```diff
-       const iW = sW(WW);
-       return "glow" === WW.style ? iW * ZW : Math.ceil(iW / 2) + 1
-     }
- 
-     function SW(WW, iW, OW) {
-       var mW, PW;
-       const tW = null !== (mW = jW(WW.info)) && void 0 !== mW ? mW : {},
-         SW = "string" === typeof WW.name ? WW.name : "",
-         YW = tW.subtitle;
-       if (Array.isArray(tW.content) && 0 === tW.content.length && !(Array.isArray(YW) && YW.length > 0)) return null;
-       const yW = "number" === typeof WW.hideNameSeed ? WW.hideNameSeed : null,
-         TW = "" === SW || !0 === WW.mesh ? SW : (0, EW.b)(SW, !OW.canSeeRealPlayerNames, yW);
-       if (!TW && !tW.content) return null;
-       const JW = "string" === typeof WW.colour ? WW.colour : "default",
-         hW = Object.hasOwn(NW.C, JW) ? NW.C[JW] : void 0,
-         HW = tW.content ? (0, cW.h)(tW.content, cW.c.DEFAULT_FONT_SIZE, OW, hW) : [{
- ... (107 more removed lines; see GitHub link above)
+       const DC = (0, dC.i)(CC.byteLength);
+       if (DC) throw new TC.n(DC);
+       const {
+         json: lC,
+         bin: oC
+       } = (0, TC.w)(CC), aC = (0, dC.f)(lC, oC);
+       if (aC) throw new TC.n(aC);
+       try {
+         return function(CC, DC) {
+           var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
+           const iC = new Map,
+             XC = lC => {
+               let oC = iC.get(lC);
+               if (!oC) {
+                 var aC;
+                 const PC = CC.bufferViews[lC],
+ ... (74 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L273-L289` → after: `L308-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L308-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L308-L334) · [Before (L273-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L273-L289)

```diff
-               if (WW.save(), WW.strokeStyle = iW.colour, WW.lineWidth = mW, WW.lineJoin = "round", "glow" === iW.style) WW.shadowColor = iW.colour, WW.shadowBlur = mW * ZW, LW(PW), LW(PW);
-               else if ("double" === iW.style) {
-                 LW(PW);
-                 const WW = mW + 2;
-                 LW(PW.map((iW => ({
-                   x: iW.x + WW,
-                   y: iW.y + WW,
-                   width: iW.width - 2 * WW,
-                   height: iW.height - 2 * WW
-                 }))))
-               } else LW(PW);
-               WW.restore()
-             }(WW, DW, iW)
-           }(0, cW.k)(iW, WW);
-           for (let EW = 0; EW < VW.length; EW++) {
-             const iW = OW.effectImage(VW[EW]);
- ... (1 more removed lines; see GitHub link above)
+               return {
+                 index: lC,
+                 sampler: {
+                   index: PC.index,
+                   magFilter: PC.magFilter,
+                   minFilter: PC.minFilter,
+                   wrapS: PC.wrapS,
+                   wrapT: PC.wrapT
+                 },
+                 image: null !== (aC = DC.source) && void 0 !== aC ? aC : -1
+               }
+             })),
+             sC = (null !== (hC = CC.images) && void 0 !== hC ? hC : []).map(((CC, DC) => ({
+               index: DC,
+               name: CC.name,
+               mimeType: CC.mimeType,
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L291` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L336-L338) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L291)

```diff
-         }
+         }(lC, oC)
+       } catch (PC) {
+         throw PC instanceof TC.j ? PC : new TC.j(`reading the GLB failed: ${PC instanceof Error?PC.message:String(PC)}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L294-L317` → after: `L341-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L341-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L341-L363) · [Before (L294-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L294-L317)

```diff
-   },
-   37353: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => NW,
-       d: () => kW,
-       h: () => lW,
-       k: () => KW,
-       n: () => MW,
-       p: () => sW,
-       r: () => wW,
-       s: () => ZW
-     });
-     var mW = OW(625),
-       EW = OW(327);
-     const NW = {
-         DEFAULT_FONT_SIZE: 47,
- ... (8 more removed lines; see GitHub link above)
+     async function eC(CC, DC) {
+       var lC, oC;
+       const aC = CC.draco;
+       if (!aC) throw new TC.j("not a Draco primitive");
+       let PC;
+       try {
+         PC = await DC(aC.bufferView.bytes, aC.attributeIds, aC.expected)
+       } catch (vC) {
+         throw new TC.j(`Draco decoding failed: ${vC instanceof Error?vC.message:String(vC)}`)
+       }
+       const {
+         vertices: AC,
+         indices: KC,
+         components: LC
+       } = aC.expected;
+       if (PC.totalVertices !== AC || (null !== (lC = null === (oC = PC.indices) || void 0 === oC ? void 0 : oC.length) && void 0 !== lC ? lC : 0) !== KC || PC.attributes.some((CC => CC.size !== LC[CC.kind] || CC.data.length !== AC * CC.size))) throw new TC.j("Draco decoding gave  … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L319-L320` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L365-L368) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L319-L320)

```diff
-     function LW(WW) {
-       return `bolder ${WW}px 'Jetbrains Mono'`
+     function tC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = qC.get(CC)) && void 0 !== lC ? lC : DC(CC);
+       return qC.set(CC, oC), oC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L324` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L372-L376) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L324)

```diff
-       return "object" === typeof WW && null !== WW
+       const DC = CC.bufferView,
+         lC = 5125 === CC.componentType ? Uint32Array : Uint16Array,
+         oC = DC.bytes.buffer,
+         aC = DC.bytes.byteOffset + (CC.byteOffset || 0);
+       return aC % lC.BYTES_PER_ELEMENT !== 0 ? new lC(oC.slice(aC, aC + CC.count * lC.BYTES_PER_ELEMENT), 0) : new lC(oC, aC, CC.count)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L328-L333` → after: `L380-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L380-L388) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L328-L333)

```diff
-       const OW = "number" === typeof WW ? WW : "string" === typeof WW ? Number(WW.replace("px", "")) : NaN;
-       return Number.isFinite(OW) && OW > 0 ? OW : iW
-     }
- 
-     function tW(WW) {
-       return cW(WW) ? WW : void 0
+       if (CC.min && CC.max) return [new Float64Array(CC.min), new Float64Array(CC.max)];
+       const lC = DC.find((CC => {
+           let {
+             kind: DC
+           } = CC;
+           return "position" === DC
+         })),
+         oC = lC ? (0, UC.m)(lC, CC.count) : new Float32Array(0);
+       return (0, UC.y)(oC.length / 3, ((CC, DC) => oC[3 * CC + DC]))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L337-L338` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L392-L427) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L337-L338)

```diff
-       const iW = "number" === typeof WW ? mW.E[WW] : WW;
-       return "string" === typeof iW && Object.hasOwn(mW.p, iW) ? mW.p[iW] : void 0
+       const DC = CC.attributes.map((CC => {
+           var DC, lC;
+           let {
+             kind: oC,
+             accessor: aC
+           } = CC;
+           const {
+             bufferView: PC,
+             numComponents: AC
+           } = aC;
+           if (!PC) {
+             return {
+               kind: oC,
+               data: tC(aC, (() => new Float32Array(AC * aC.count))),
+               offset: 0,
+               stride: 4 * AC,
+ ... (20 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L342-L397` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L432-L435) · [Before (L342-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L342-L397)

```diff
-       return "string" === typeof WW ? WW : cW(WW) ? "string" === typeof WW.translationKey ? iW.translate(WW.translationKey, WW.params).map((WW => "string" === typeof WW ? WW : WW.icon)).join("") : "string" === typeof WW.entityName ? iW.shownPlayerName(WW.entityName) : "" : void 0 … [truncated]
-     }
- 
-     function lW(WW, iW, OW, mW) {
-       if (!Array.isArray(WW)) return [];
-       const PW = [];
-       for (const AW of WW) {
-         var LW, ZW;
-         if (cW(AW) && "chatTag" in AW) {
-           PW.push({
-             kind: "rank",
-             rank: AW
-           });
-           continue
-         }
-         if (cW(AW) && "icon" in AW && !("mainRGB" in AW)) {
- ... (40 more removed lines; see GitHub link above)
+       const lC = DC.attributes.map((CC => {
+         let {
+           kind: DC,
+           data: lC,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L399-L402` → after: `L437-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L437-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L437-L451) · [Before (L399-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L399-L402)

```diff
-           colour: UW
-         })
-       }
-       return PW
+           byteOffset: aC,
+           byteStride: PC,
+           normalized: AC
+         } = CC;
+         return {
+           kind: DC,
+           data: lC,
+           offset: aC,
+           stride: PC,
+           components: oC,
+           glType: 5120 + VC.indexOf(lC.constructor),
+           isNormalized: AC
+         }
+       }));
+       return new UC.i(lC, DC.indices, DC.totalVertices, ...JC(CC.position, lC))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L406-L412` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L455-L456) · [Before (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L406-L412)

```diff
-       return void 0 !== WW && "rank" !== WW.kind
-     }
- 
-     function bW(WW, iW) {
-       const OW = AW(WW),
-         mW = AW(iW);
-       return void 0 === WW && !mW || !OW && void 0 === iW ? 0 : OW !== mW ? .5 * NW.HORIZONTAL_PADDING : 0
+       const DC = CC.lastIndexOf("/");
+       return DC < 0 ? CC : CC.substring(DC + 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L416` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L460-L461) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L416)

```diff
-       return "rank" === WW.kind ? NW.DEFAULT_FONT_SIZE : WW.size
+       const DC = CC.lastIndexOf("/");
+       return DC < 0 ? "" : CC.substring(0, DC + 1)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L419-L423` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L464-L465) · [Before (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L419-L423)

```diff
-     function UW(WW, iW, OW) {
-       return "icon" === WW.kind ? WW.size : "rank" === WW.kind ? function(WW, iW) {
-         const OW = iW.rankIcon(WW.rank.icon);
-         return OW ? PW * (OW.width / OW.height) : PW
-       }(WW, OW) + NW.HORIZONTAL_PADDING : (OW.glyphsShown(WW.text), iW.font = LW(WW.size), iW.measureText(WW.text).width)
+     function fC(CC) {
+       return CC.name || `node${CC.index}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L425-L430` → after: `L467-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L467-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L467-L484) · [Before (L425-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L425-L430)

```diff
- 
-     function kW(WW, iW, OW) {
-       if (0 === WW.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
+     const GC = {
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
+       },
+       gC = {
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
+       },
+       zC = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L503-L514` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L487-L490) · [Before (L503-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L503-L514)

```diff
-     function KW(WW, iW) {
-       for (const {
-           image: OW,
-           x: mW,
-           y: EW,
-           size: NW
-         }
-         of WW) iW.imageSmoothingEnabled = !1, iW.drawImage(OW, mW, EW, NW, NW)
-     }
- 
-     function SW(WW, iW, OW, mW, EW, NW) {
-       WW.save(), WW.translate(OW, mW), WW.scale(EW, EW), WW.fillStyle = NW, WW.fill(iW), WW.restore()
+     function YC(CC) {
+       var DC, lC, oC, aC;
+       const PC = null !== (DC = CC.minFilter) && void 0 !== DC ? DC : 9987;
+       return 9729 === (null !== (lC = CC.magFilter) && void 0 !== lC ? lC : 9729) ? null !== (oC = gC[PC]) && void 0 !== oC ? oC : 3 : null !== (aC = zC[PC]) && void 0 !== aC ? aC : 4
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L548-L554` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L493-L494) · [Before (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L548-L554)

```diff
-       youtube: bW.h,
-       "person-military-pointing": jW.h,
-       sparkle: UW.c,
-       user: kW.i,
-       wrench: sW.d,
-       zap: MW.d,
-       ...xW.e
+       33071: 0,
+       33648: 2
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L558-L563` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L498-L499) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L558-L563)

```diff
-       const [iW, OW, , , mW] = WW.icon;
-       return {
-         width: iW,
-         height: OW,
-         path: "string" === typeof mW ? mW : mW.join(" ")
-       }
+       var DC;
+       return null !== (DC = NC[null !== CC && void 0 !== CC ? CC : 10497]) && void 0 !== DC ? DC : 1
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L577-L580` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L503) · [Before (L577-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L577-L580)

```diff
-       return WW.split(",").map((WW => {
-         const [iW, OW = iW] = WW.slice(2).split("-");
-         return [parseInt(iW, 16), parseInt(OW, 16)]
-       }))
+       return 9728 === CC.minFilter || 9729 === CC.minFilter
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L589-L590` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L507-L512) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L589-L590)

```diff
-       return iW => {
-         console.warn(`[bloxd-wasm-client] the text font's ${WW} file did not load`, iW)
+       var DC, lC, oC;
+       const aC = Float64Array.from(null !== (DC = CC.scale) && void 0 !== DC ? DC : [1, 1, 1]);
+       return CC.hasCamera && (aC[0] = -1), {
+         translation: Float64Array.from(null !== (lC = CC.translation) && void 0 !== lC ? lC : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (oC = CC.rotation) && void 0 !== oC ? oC : [0, 0, 0, 1]),
+         scale: aC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L606-L607` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L516-L523) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L606-L607)

```diff
-     function CW() {
-       return pW
+     function lD(CC, DC) {
+       let {
+         translation: lC,
+         rotation: oC,
+         scale: aC
+       } = CC;
+       const PC = new Float32Array(16);
+       return (0, ZC.e)(aC, 0, oC, 0, lC, 0, PC), DC && (0, ZC.q)(PC, DC, 0, PC), PC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L609-L613` → after: `L525-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L525-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L525-L553) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L609-L613)

```diff
-     const XW = new Set;
- 
-     function BW(WW) {
-       return XW.add(WW), () => {
-         XW.delete(WW)
+     class oD {
+       constructor(CC, DC, lC, oC) {
+         this.model = CC, this.decode = DC, this.fileInfo = lC, this.uniqueRootUrl = oC, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const aC = new Set,
+           PC = (DC, lC) => {
+             const oC = CC.nodes[DC];
+             if (this.parents.has(oC)) throw new TC.j(`/nodes/${DC}: Invalid recursive node hierarchy`);
+             this.parents.set(oC, lC);
+             const AC = null === oC.mesh ? [] : CC.meshes[oC.mesh].primitives,
+               KC = AC.map((CC => {
+                 const DC = AC.length > 1;
+                 return {
+                   name: DC ? `${fC(oC)}_primitive${CC.index}` : fC(oC),
+                   node: oC,
+                   primitive: CC,
+                   part: DC,
+ ... (13 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L615-L630` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L555-L563) · [Before (L615-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L615-L630)

```diff
-     }
- 
-     function qW() {
-       pW++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? fW = "all" : "none" === fW && (fW = "notBoards");
-       for (const WW of XW) WW()
-     }(0, xW.o)((() => {
-       qW(!1)
-     })), (0, cW.u)((() => {
-       (function() {
-         const WW = yW;
-         return yW = !1, WW
-       })() && qW(!1)
-     }));
-     const RW = new class {
-       constructor(WW) {
-         this.loaded = WW, this.latin = null, this.rest = null, this.restWanted = !1
+       decodeGeometries() {
+         const CC = new Map;
+         return Promise.all(this.primitives.map((async DC => {
+           const {
+             primitive: lC
+           } = DC, oC = lC.draco;
+           let aC = oC ? CC.get(oC.bufferView.index) : Promise.resolve(OC(lC));
+           aC || (aC = eC(lC, this.decode).then((CC => HC(lC, CC))), CC.set(oC.bufferView.index, aC)), DC.geometry = await aC
+         })))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L632-L645` → after: `L565-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L565-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L565-L574) · [Before (L632-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L632-L645)

```diff
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(hW, `url(${(0,JW.d)()}) format("woff2")`, {
-             unicodeRange: HW
-           }).load().then((WW => {
-             document.fonts.add(WW), this.loaded()
-           }), eW("Latin"));
-           const WW = new FontFace(hW, `url(${(0,JW.h)()}) format("woff2")`, {
-             unicodeRange: nW,
-             display: "swap"
-           });
-           document.fonts.add(WW), WW.loaded.then((() => {
-             this.loaded()
-           }), eW("rest")), this.rest = WW, this.restWanted && WW.load()
+       parentOf(CC) {
+         var DC;
+         return null !== (DC = this.parents.get(CC)) && void 0 !== DC ? DC : null
+       }
+       meshesUnder(CC) {
+         const DC = this.model.nodes.filter((CC => this.uses.has(CC)));
+         for (const oC of DC) {
+           const DC = this.uses.get(oC),
+             lC = DC.find((DC => DC.name === CC));
+           if (lC) return 1 === DC.length ? this.subtree(oC) : this.own.get(oC).includes(lC) ? [lC] : []
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L647` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L576-L577) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L647)

```diff
-         return this.latin
+         const lC = DC.find((DC => 1 !== this.uses.get(DC).length && fC(DC) === CC));
+         return lC ? this.subtree(lC) : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L649-L651` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L579-L580) · [Before (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L649-L651)

```diff
-       loadRest() {
-         var WW;
-         this.restWanted || (this.restWanted = !0, null === (WW = this.rest) || void 0 === WW || WW.load())
+       subtree(CC) {
+         return [...this.own.get(CC), ...CC.children.flatMap((CC => this.subtree(this.model.nodes[CC])))]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L653-L656` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L582-L588) · [Before (L653-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L653-L656)

```diff
-       async untilLoadedFor(WW) {
-         await this.load(), this.loadFor(WW), await document.fonts.load(`16px '${hW}'`, WW).catch((iW => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", WW, iW)
-         }))
+       worldMatrix(CC, DC, lC) {
+         let oC = lD(DD(DC ? GC : {}), null);
+         const aC = [];
+         for (let AC = CC.part ? CC.node : this.parentOf(CC.node); AC; AC = this.parentOf(AC)) aC.unshift(AC);
+         for (const AC of aC) oC = lD(DD(AC), oC);
+         const PC = DD(CC.part ? {} : CC.node);
+         return void 0 !== lC && PC.scale.fill(lC), lD(PC, oC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L658-L659` → after: `L590-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L590-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L590-L651) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L658-L659)

```diff
-       loadFor(WW) {
-         !this.restWanted && dW.test(WW) && this.loadRest()
+       floats(CC) {
+         const {
+           vertexAttributes: DC,
+           vertexCount: lC
+         } = CC.geometry;
+         return new Map(DC.map((CC => [CC.kind, (0, UC.m)(CC, lC)])))
+       }
+       imageUrl(CC) {
+         return function(CC, DC, lC) {
+           let {
+             name: oC
+           } = DC;
+           return `data:${CC}${oC}#image${lC}`
+         }(this.uniqueRootUrl, this.fileInfo, CC)
+       }
+       textureDesc(CC, DC) {
+ ... (46 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L666-L668` → after: `L654-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L654-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L654-L695) · [Before (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L666-L668)

```diff
- 
-     function IW(WW) {
-       WW !== VW && (VW = WW, qW())
+     async function aD(CC, DC, lC, oC, aC, PC) {
+       let AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const KC = function(CC, DC, lC) {
+           return "string" !== typeof DC ? {
+             url: "",
+             rootUrl: CC,
+             name: lC()
+           } : DC ? DC.startsWith("data:") ? {
+             url: DC,
+             rootUrl: CC,
+             name: ""
+           } : CC ? {
+             url: CC + DC,
+             rootUrl: CC,
+             name: DC
+           } : {
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L672-L720` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L702-L707) · [Before (L672-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L672-L720)

```diff
-       if ("none" === fW || null === WW) return;
-       WW(vW, "all" === fW ? 0 : gW, new Uint8Array(0)) && (fW = "none")
-     }
-     const rW = new Map,
-       zW = new Map;
- 
-     function FW(WW, iW, OW) {
-       var mW;
-       const EW = OW ? `${WW}#${OW.join(",")}` : WW,
-         NW = rW.get(EW);
-       if (NW) return NW.image;
-       const PW = {
-         image: null !== (mW = zW.get(EW)) && void 0 !== mW ? mW : null
-       };
-       return rW.set(EW, PW), iW().then((async WW => {
-         if (null === WW) return null;
- ... (33 more removed lines; see GitHub link above)
+       if (null === CC || void 0 === CC || !CC.min || !CC.max) return null;
+       const [DC, lC, oC] = CC.min, [aC, PC, AC] = CC.max, {
+         BoundingInfo: KC,
+         tQ: LC
+       } = (0, PD.d)();
+       return new KC(new LC(DC, lC, oC), new LC(aC, PC, AC))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L724-L727` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L711) · [Before (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L724-L727)

```diff
-       return QW.has(WW) ? FW(`icon:${WW}`, (async () => {
-         var iW, OW;
-         return null !== (iW = null === (OW = (0, lW.f)()) || void 0 === OW ? void 0 : OW.textureUrl(WW)) && void 0 !== iW ? iW : (await (0, AW.c)()).ingameIconUrl(WW)
-       })) : null
+       (0, AD.g)(CC) || (CC.geometry && CC.geometry.useBoundingInfoFromGeometry ? CC._updateBoundingInfo() : CC.refreshBoundingInfo(!0, !0))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L729-L737` → after: `L713-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L713-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L713-L734) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L729-L737)

```diff
-     let mi = "unasked";
-     const Ei = {
-       get canSeeRealPlayerNames() {
-         return tW.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return tW.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
+     class bD {
+       constructor(CC, DC) {
+         this.mr = CC, this.decode = DC, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(CC) {
+         let DC = this.viewData.get(CC.index);
+         return DC || (DC = this.bufferData.then((() => CC.bytes)), this.viewData.set(CC.index, DC)), DC
+       }
+       viewBuffer(CC) {
+         let DC = this.viewBuffers.get(CC.index);
+         return DC || (DC = this.viewBytes(CC).then((CC => new((0, PD.d)().Yb)(this.mr.eQ(), CC, !1))), this.viewBuffers.set(CC.index, DC)), DC
+       }
+       vertexBuffer(CC, DC) {
+         const {
+           kind: lC,
+           data: oC
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L781-L857` → after: `L737-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L737-L747) · [Before (L781-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L781-L857)

```diff
-     }
-   },
-   37336: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => jW,
-       h: () => fW,
-       i: () => nW,
-       l: () => dW
-     });
-     var mW = OW(37423),
-       EW = OW(37343),
-       NW = OW(37348),
-       PW = OW(37353);
- 
-     function LW(WW, iW, OW) {
-       const mW = "object" === typeof WW && null !== WW ? WW : {},
- ... (61 more removed lines; see GitHub link above)
+       layoutVertexBuffer(CC, DC) {
+         let {
+           kind: lC,
+           offset: oC,
+           stride: aC,
+           components: PC,
+           glType: AC,
+           isNormalized: KC
+         } = DC;
+         const LC = this.mr.eQ();
+         return new((0, PD.d)().VertexBuffer)(LC, CC, lC, !1, void 0, aC, void 0, oC, PC, AC, KC, !0, void 0, !0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L859-L879` → after: `L749-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L749-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L749-L772) · [Before (L859-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L859-L879)

```diff
-       const tW = "string" === typeof mW.backgroundColor ? mW.backgroundColor : "#22283b";
-       return {
-         width: LW,
-         height: cW,
-         chars: wW,
-         draw: (WW, iW) => {
-           const mW = [];
-           if (WW.fillStyle = tW, WW.fillRect(0, 0, LW, cW), null === iW)
-             for (const NW of EW) NW.items.length > 0 && (0, PW.p)(NW.items.map((WW => WW.content)), 0, NW.y, NW.height, WW, OW, mW);
-           else {
-             let NW = 0;
-             for (const LW of EW)
-               for (const EW of LW.items) {
-                 if (NW >= iW) break;
-                 const cW = "text" === EW.content.kind ? {
-                   ...EW.content,
- ... (5 more removed lines; see GitHub link above)
+       load(CC, DC, lC) {
+         const oC = (0, AD.g)(lC),
+           aC = CC => {
+             oC || (lC._delayInfo = lC._delayInfo || [], -1 === lC._delayInfo.indexOf(CC) && lC._delayInfo.push(CC))
+           },
+           PC = DC.draco;
+         if (PC) {
+           for (const CC in PC.attributeIds) aC(CC);
+           let AC = this.dracoGeometry.get(PC.bufferView.index);
+           return AC || (AC = this.viewBytes(PC.bufferView).then((async () => {
+             let aC;
+             try {
+               aC = await eC(DC, this.decode)
+             } catch (LC) {
+               throw new TC.j(`${CC}: ${LC instanceof Error?LC.message:String(LC)}`)
+             }
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L883-L913` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L797-L803) · [Before (L883-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L883-L913)

```diff
-     var cW = OW(37360),
-       wW = OW(37415);
-     const tW = 256,
-       ZW = 1024,
-       xW = {
-         width: 1,
-         height: 7 / 8
-       };
-     var lW = OW(37425);
-     const AW = {
-       leaderboard: ""
-     };
-     var bW = OW(37432);
-     const jW = {
-         Nametag: 1,
-         MultilineText: 2,
- ... (15 more removed lines; see GitHub link above)
+     var cD, hD = lC(39352),
+       kD = lC(39136),
+       QD = lC(39998),
+       rD = lC(39260),
+       yD = lC(39332),
+       iD = lC(2551),
+       XD = lC(39303);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L916-L965` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L806-L809) · [Before (L916-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L916-L965)

```diff
-       const OW = HW.encode(JSON.stringify(iW)),
-         mW = new Uint8Array(OW.length + 1);
-       return mW[0] = WW, mW.set(OW, 1), mW
-     }
-     const uW = {
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         TP: null,
-         hideNameSeed: null
-       },
-       oW = [nW(jW.Nametag, uW), nW(jW.Nametag, {
-         ...uW,
- ... (34 more removed lines; see GitHub link above)
+       CC.metadata = CC.metadata || {};
+       const lC = CC._internalMetadata = CC._internalMetadata || {},
+         oC = lC.KV = lC.KV || {};
+       (oC.pointers = oC.pointers || []).push(DC)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L969-L970` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L813-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L813-L816) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L969-L970)

```diff
-       const OW = WW.get(iW);
-       return void 0 !== OW && (WW.delete(iW), WW.set(iW, OW)), OW
+       if (DC && Object.keys(DC).length > 0) {
+         const lC = CC.metadata = CC.metadata || {};
+         (lC.KV = lC.KV || {}).extras = DC
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L973-L974` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L819-L820) · [Before (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L973-L974)

```diff
-     function DW(WW, iW, OW) {
-       WW.set(iW, OW), WW.size > kW && WW.delete(WW.keys().next().value)
+     function xD(CC, DC) {
+       DC.position = CC.translation ? kD.tQ.FromArray(CC.translation) : kD.tQ.Zero(), DC.rotationQuaternion = CC.rotation ? kD.Quaternion.FromArray(CC.rotation) : kD.Quaternion.Identity(), DC.xc = CC.scale ? kD.tQ.FromArray(CC.scale) : kD.tQ.One()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L976-L980` → after: `L822-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L822-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L822-L848) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L976-L980)

```diff
- 
-     function VW(WW, iW, OW) {
-       if (WW === jW.Nametag) {
-         let WW = gW(TW, iW);
-         return void 0 === WW && (WW = (0, cW.e)(JSON.parse(iW), OW, YW), DW(TW, iW, WW)), WW
+     class nD {
+       constructor(CC, DC) {
+         if (this.mr = CC, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, DC) {
+           const DC = CC.eQ(),
+             lC = CC.DH.add((() => {
+               this.dispose()
+             })),
+             oC = DC.IQ.add((() => {
+               for (const CC of [...this.geometries, ...this.meshes, ...this.textures]) CC._rebuild()
+             }));
+           this.release = () => {
+             CC.DH.remove(lC), DC.IQ.remove(oC)
+           }
+         }
+       }
+       getNodes() {
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L982` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L850) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L982)

```diff
-       if (WW === jW.MultilineText) {
+       dispose() {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L984-L996` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L852-L854) · [Before (L984-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L984-L996)

```diff
-         const WW = JSON.parse(iW),
-           mW = JSON.stringify(null !== (EW = WW.box) && void 0 !== EW ? EW : null),
-           NW = "number" === typeof WW.shown ? WW.shown : null;
-         let PW = gW(JW, mW);
-         void 0 === PW && (PW = LW(WW.box, OW, YW), DW(JW, mW, PW));
-         const cW = null === NW ? null : Math.min(Math.max(0, Math.floor(NW)), PW.chars),
-           wW = PW;
-         return {
-           width: wW.width,
-           height: wW.height,
-           draw: WW => {
-             wW.draw(WW, cW)
-           }
+         for (const DC of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const CC of DC.slice()) CC.dispose();
+           DC.length = 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L999` → after: `L858-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L858-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L858-L877) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L999)

```diff
-       if (WW === jW.Board) return function(WW, iW) {
+     }
+     class wD {
+       constructor(CC, DC, lC, oC, aC, PC, AC) {
+         this.asset = CC, this.mr = DC, this.tree = lC, this.geometryData = aC, this.materials = PC, this.lite = AC, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = oC ? lC : null
+       }
+       create(CC) {
+         if (this.lite) return CC();
+         const DC = this.mr;
+         DC._blockEntityCollection = !!this.container;
+         try {
+           const DC = CC();
+           return this.container && (DC._parentContainer = this.container), DC
+         } finally {
+           DC._blockEntityCollection = !1
+         }
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1001-L1006` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L879-L881) · [Before (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1001-L1006)

```diff
-         if (!iW.canSeePlayerWrittenText) return null;
-         const {
-           shared: EW,
-           w: NW = 0,
-           h: PW = 0
-         } = WW, LW = !NW;
+         this.asset.model.json.nodes && this.createRoot();
+         const DC = this.lite ? null : this.mr,
+           lC = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.blockMaterialDirtyMechanism) && void 0 !== CC && CC;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1008-L1010` → after: `L883-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L883-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L883-L936) · [Before (L1008-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1008-L1010)

```diff
-         if (LW) {
-           var lW, AW;
-           cW = null !== (lW = null === EW || void 0 === EW || null === (AW = EW.text) || void 0 === AW ? void 0 : AW.toString()) && void 0 !== lW ? lW : ""
+         DC && (DC.blockMaterialDirtyMechanism = !0);
+         try {
+           oC = this.loadScene()
+         } finally {
+           null === DC || void 0 === DC || DC._forceBlockMaterialDirtyMechanism(lC)
+         }
+         await oC;
+         const {
+           root: aC,
+           tree: PC
+         } = this;
+         aC && (aC.fn(!0), PC.meshes.push(aC), PC.rootNodes.push(aC));
+         for (const KC of this.asset.model.nodes) {
+           const CC = this.nodeObjects.get(KC.index);
+           CC && ["TransformNode", "LiteNode"].includes(CC.getClassName()) && PC.transformNodes.push(CC);
+           for (const DC of null !== (AC = this.nodePrimitives.get(KC.index)) && void 0 !== AC ? AC : []) {
+ ... (38 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1012-L1013` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L938-L939) · [Before (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1012-L1013)

```diff
-           if ("string" !== typeof(null === EW || void 0 === EW ? void 0 : EW.text)) return null;
-           cW = EW.text
+           const DC = this.asset.model.meshes[CC.mesh];
+           oC.push(this.loadMesh(`/meshes/${DC.index}`, CC, DC, aC))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1015-L1028` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L941-L944) · [Before (L1015-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1015-L1028)

```diff
-         if ("" === cW.trim()) return null;
-         const bW = null !== (OW = null === EW || void 0 === EW ? void 0 : EW.textSize) && void 0 !== OW ? OW : 0,
-           jW = mW.d[bW].ingameFontSize;
-         let UW = xW,
-           kW = tW;
-         LW || (cW = (0, mW.s)(cW, bW, NW, PW), UW = (0, mW.x)(NW, PW), kW = Math.min(tW, ZW / Math.max(UW.width, UW.height)));
-         const sW = Math.round(kW * UW.width),
-           MW = Math.round(kW * UW.height),
-           KW = kW / tW;
-         return {
-           width: sW,
-           height: MW,
-           draw: WW => {
-             wW.c.fontSize = jW * KW, wW.c.fontWeight = "bold", wW.c.font = "'Jetbrains Mono', monospace", wW.c.drawText(WW, cW, 0, (-10 - 7 * bW) * KW, sW, MW)
+         return Promise.all(oC).then((() => {
+           for (const lC of null !== (DC = this.nodePrimitives.get(CC.index)) && void 0 !== DC ? DC : []) {
+             var DC;
+             vD(lC)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1031-L1032` → after: `L985-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L985-L987) · [Before (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1031-L1032)

```diff
-       }(JSON.parse(iW), YW);
-       if (WW === jW.Leaderboard) return function(WW, iW, OW) {
+         return RD(PC, CC), oC(PC), Promise.all(aC).then((() => PC))
+       }
+       loadMaterial(CC, DC, lC) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1034-L1050` → after: `L989-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L989-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L989-L1019) · [Before (L1034-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1034-L1050)

```diff
-         const EW = (0, lW.g)(WW.opts, AW),
-           NW = (0, lW.c)(EW, OW),
-           PW = {
-             top: (0, lW.d)(EW, (0, lW.k)(WW.top)),
-             around: null !== (mW = WW.around) && void 0 !== mW ? mW : null,
-             showPlayerText: iW.canSeePlayerWrittenText,
-             localPlayerDbId: iW.localPlayerDbId
-           };
-         return {
-           width: NW.pixelWidth,
-           height: NW.pixelHeight,
-           draw: WW => {
-             const {
-               a: iW,
-               d: OW
-             } = WW.getTransform();
- ... (1 more removed lines; see GitHub link above)
+         const aC = `${null!==(oC=null===CC||void 0===CC?void 0:CC.index)&&void 0!==oC?oC:"default"}:${DC}`;
+         let PC = this.materialData.get(aC);
+         return PC || (PC = this.createMaterial(CC, DC), this.materialData.set(aC, PC)), lC(PC.material), PC.promise
+       }
+       createMaterial(CC, DC) {
+         const lC = CC ? CC.name || `material${CC.index}` : "__GLTFLoader._default",
+           {
+             style: oC,
+             unlit: aC
+           } = this.materials;
+         let PC;
+         const AC = this.create((() => {
+           const AC = (0, XD.e)({
+             name: lC,
+             mr: this.mr,
+             sets: {
+ ... (15 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1053-L1054` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L1027) · [Before (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1053-L1054)

```diff
-       }(JSON.parse(iW), YW, UW);
-       throw new Error(`unknown text plane kind ${WW}`)
+       }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1058-L1060` → after: `L1030-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1030-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L1030-L1061) · [Before (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1058-L1060)

```diff
-     function fW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+     function uD() {
+       hD.i.dracoDecodes = nC.decodes, hD.i.dracoWorkersStarted = nC.workersStarted, hD.i.dracoMostWorkers = nC.mostWorkers
+     }
+     async function jD(CC, DC, lC, aC, PC) {
+       try {
+         return await async function(CC, DC, lC, aC, PC, AC) {
+           var KC;
+           let LC;
+           const vC = null === (KC = (0, iD.e)()) || void 0 === KC ? void 0 : KC.wc,
+             bC = null !== vC && void 0 !== vC && vC.ar && DC === vC.YV() ? vC : null,
+             cC = PC && !bC;
+           return await aD(CC, DC, lC, aC, oC.e, (CC => (LC = new nD(DC, cC), new wD(CC, DC, LC, cC, new bD(DC, aC), AC, bC).load())), !PC), LC
+         }(CC, DC, lC, sC, aC, PC)
+       } finally {
+         uD()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1090-L1093` → after: `L1064-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1064-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L1064-L1075) · [Before (L1090-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1090-L1093)

```diff
-           const [WW, iW] = mW ? [xW / wW.width, lW / wW.height] : [tW, tW];
-           1 === WW && 1 === iW || NW.scale(WW, iW), wW.draw(NW)
-         } finally {
-           NW.restore()
+           var PC;
+           try {
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+           }
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
+         } catch (vC) {
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1097-L1103` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/243.js#L1078-L1079) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/243.js#L1097-L1103)

```diff
-         ! function(WW, iW) {
-           hW < sW && (hW++, console.warn(`[bloxd-wasm-client] ${WW}`, iW))
-         }("could not raster a text plane", NW);
-         try {
-           iW.width = 1
-         } catch {}
-         return [0, 0]
+         if (!oC) throw Error("Inline worker is not supported");
+         return new aC[DC](oC, lC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/244.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/244.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L4-L21)

```diff
-   37343: (WW, iW, OW) => {
-     function mW(WW, iW, OW) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(WW, iW).getContext("2d", OW);
-       const mW = document.createElement("canvas");
-       return mW.width = WW, mW.height = iW, mW.getContext("2d", OW)
-     }
- 
-     function EW(WW, iW) {
-       return WW.getContext("2d", iW)
-     }
-     OW.d(iW, {
-       c: () => EW,
-       g: () => mW
-     })
-   },
-   42246: (WW, iW, OW) => {
- ... (2 more removed lines; see GitHub link above)
+   54381: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L23-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L23-L26)

```diff
-     const mW = 1 << 20,
-       EW = 1 << 21,
-       NW = 1024,
-       PW = 2048;
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L28-L32` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L11-L12) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L28-L32)

```diff
-     function LW(WW, iW, OW) {
-       const LW = WW + mW,
-         cW = iW + NW,
-         wW = OW + mW;
-       return LW < 0 || LW >= EW || wW < 0 || wW >= EW || cW < 0 || cW >= PW ? -1 : (LW * EW + wW) * PW + cW
+     function PC() {
+       return aC()('/*! For license information please see u1vbvt.procGen.worker.ae77cbe0.worker.js.LICENSE.txt */\n(()=>{var CC={60:CC=>{const DC="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,lC=()=>DC.now(),oC=CC=>CC===1/0||(CC= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L35-L344` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L15-L18) · [Before (L35-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L35-L344)

```diff
-   42244: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => mW,
-       f: () => PW,
-       h: () => EW,
-       l: () => NW,
-       p: () => tW,
-       t: () => wW,
-       u: () => cW,
-       w: () => LW
-     });
-     OW(4675);
-     OW(42246);
- 
-     function mW(WW) {}
- 
- ... (294 more removed lines; see GitHub link above)
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L346-L421` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L20) · [Before (L346-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L346-L421)

```diff
-           const iW = (ZW ? mW.Y.Draws : 0) | (NW ? mW.Y.NetAll : 0) | (TW ? mW.Y.StopForSends : 0);
-           jW = (0, lW.e)((() => {
-             let OW = this.core.frame(WW, UW, LW.cursor, sW, iW, MW);
-             for (; OW === mW.vd && TW;) {
-               var EW;
-               if (KW ??= null === (EW = this.gameHost) || void 0 === EW ? void 0 : EW.takeFault(), void 0 === KW && !this.takeSends(TW)) return mW.E.Fatal;
-               OW = this.core.LU()
-             }
-             return OW
-           }))
-         } catch (BW) {
-           SW = {
-             error: BW
-           }
-         }
-         KW ??= null === (OW = this.gameHost) || void 0 === OW ? void 0 : OW.takeFault();
- ... (60 more removed lines; see GitHub link above)
+           var PC;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L423-L424` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L22) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L423-L424)

```diff
-             var OW, mW;
-             null === (OW = (mW = this.handlers).onEnvEvent) || void 0 === OW || OW.call(mW, NW)
+             PC = new aC.Blob([CC])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L426` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L24) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L426)

```diff
-             return this.crashOn(TW, EW), !1
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L428-L708` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L26-L29) · [Before (L428-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L428-L708)

```diff
-         }
-         return !this.stopped
-       }
-       setEventWalker(WW) {
-         this.eventWalker = WW
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: WW
-         } = this.rings;
-         try {
-           const iW = this.unsentUiPrefs;
-           iW && WW.writeRecord(mW.hb.UiPrefs, 0, iW.nametagCutDistance, 0, (0, mW.Be)(iW)) && (this.unsentUiPrefs = null);
-           const OW = this.unsentEnvPrefs;
-           OW && WW.writeRecord(mW.hb.EnvPrefs, (0, mW.ge)(OW), OW.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
- ... (265 more removed lines; see GitHub link above)
+           var AC = aC.URL || aC.webkitURL,
+             KC = AC.createObjectURL(PC),
+             LC = new aC[DC](KC, lC);
+           return AC.revokeObjectURL(KC), LC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L710-L770` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/244.js#L31) · [Before (L710-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/244.js#L710-L770)

```diff
-           this.crashOn(HW, iW)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(WW) {
-         this.forEachOut(MW, "net-out", mW.ab.NetOutPtr, mW.ab.NetOutLen, mW.Ub, 0, ((iW, OW, EW, NW) => {
-           const PW = (0, mW.ne)(OW);
-           PW === mW.Wb.Frame ? WW((0, mW.me)(OW), EW) : this.crash(MW, `net-out record at ${NW} is kind ${PW}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(WW) {
-         this.forEachOut(KW, "worker-out", mW.ab.WorkerOutPtr, mW.ab.WorkerOutLen, mW.Md, 4, ((iW, OW, EW, NW) => {
-           const PW = 255 & iW,
-             LW = PW === mW._d.Init ? this.initOf(EW, NW) : EW;
- ... (45 more removed lines; see GitHub link above)
+           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/245.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/245.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L4-L6)

```diff
-   37415: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => LW
+   54393: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L8)

```diff
-     var mW = OW(1217);
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L10-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L11-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L10-L12)

```diff
-     function EW(WW) {
-       const iW = /(\d*\.?\d+)px/.exec(WW);
-       return iW ? Number(iW[1]) : null
+     function PC() {
+       return aC()('(()=>{var CC={20:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_bg.261e76e0d0e05e285715.wasm"},29:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_textures_bg.c4bc19e13ebd3b200257.wasm"},14:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L14-L66` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L14-L20) · [Before (L14-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L14-L66)

```diff
- 
-     function NW(WW) {
-       return WW.split(/[\s,]+/).pop()
-     }
-     let PW = !1;
-     const LW = {
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
- ... (37 more removed lines; see GitHub link above)
+   },
+   37970: CC => {
+     CC.exports = function(CC, DC, lC, oC) {
+       var aC = self || window;
+       try {
+         try {
+           var PC;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L68-L72` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L22-L24) · [Before (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L68-L72)

```diff
-             return WW.scale(OW, OW), {
-               height: this.drawLines(WW, iW, mW / OW, LW / OW, cW / OW, wW / OW, sW).height * OW
-             }
-           } finally {
-             WW.restore()
+             PC = new aC.Blob([CC])
+           } catch (vC) {
+             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L171-L499` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/245.js#L34-L35) · [Before (L171-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/245.js#L171-L499)

```diff
-         return void 0 !== OW && console.error(`Couldn't parse ${OW}`, mW), iW
-       }
-     }
- 
-     function ZW(WW) {
-       return tW(WW, null, "a leaderboard's rows")
-     }
- 
-     function xW(WW, iW) {
-       var OW, mW;
-       return null !== iW && void 0 !== iW ? iW : {
-         status: null !== (OW = WW.status) && void 0 !== OW ? OW : "loading",
-         entries: null !== (mW = WW.entries) && void 0 !== mW ? mW : []
-       }
-     }
- 
- ... (313 more removed lines; see GitHub link above)
+         if (!oC) throw Error("Inline worker is not supported");
+         return new aC[DC](oC, lC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L4)

```diff
-   40287: (WW, iW, OW) => {
+   38051: (CC, DC, lC) => {
+     function oC(CC, DC, lC) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
+       const oC = document.createElement("canvas");
+       return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
+     }
+ 
+     function aC(CC, DC) {
+       return CC.getContext("2d", DC)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L6` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L15-L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L6)

```diff
-       b: () => NW,
+       e: () => aC,
+       g: () => oC
+     })
+   },
+   38294: (CC, DC, lC) => {
+     lC.d(DC, {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L9-L17` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L23-L32) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L9-L17)

```diff
-     var mW = OW(27);
-     let EW = !1;
- 
-     function NW() {
-       return EW
-     }
- 
-     function PW(WW) {
-       EW !== WW && (EW = WW, mW.l.iZ("replayViewer|videoExportChanged"))
+     const oC = 1 << 20,
+       aC = 1 << 21,
+       PC = 1024,
+       AC = 2048;
+ 
+     function KC(CC, DC, lC) {
+       const KC = CC + oC,
+         LC = DC + PC,
+         vC = lC + oC;
+       return KC < 0 || KC >= aC || vC < 0 || vC >= aC || LC < 0 || LC >= AC ? -1 : (KC * aC + vC) * AC + LC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L20` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L35) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L20)

```diff
-   37709: (WW, iW, OW) => {
+   38291: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L25` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L40-L44) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L25)

```diff
-       j: () => ZW
+       j: () => PC,
+       k: () => bC,
+       o: () => vC,
+       r: () => LC,
+       v: () => KC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L27-L74` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L46-L63) · [Before (L27-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L27-L74)

```diff
-     var mW = OW(344),
-       EW = OW(678),
-       NW = OW(687),
-       PW = OW(39);
-     const LW = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       cW = "playSessionGameNameWithVariation",
-       wW = "wasMatchmakePlayer";
- 
-     function tW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.j;
-       (0, NW.h)(WW, LW)
-     }
- ... (32 more removed lines; see GitHub link above)
+     lC(4968);
+     lC(38294);
+ 
+     function oC(CC) {}
+ 
+     function aC(CC) {}
+ 
+     function PC(CC) {}
+ 
+     function AC(CC) {}
+ 
+     function KC(CC) {}
+ 
+     function LC(CC, DC, lC) {}
+ 
+     function vC(CC) {}
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L76` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L65) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L76)

```diff
-   42427: (WW, iW, OW) => {
+   38282: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L83` → after: `L73-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L73-L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L83)

```diff
-       o: () => wW
+       o: () => MC,
+       p: () => EC,
+       q: () => XC,
+       r: () => RC,
+       s: () => sC,
+       v: () => HC,
+       y: () => uC,
+       C: () => FC,
+       D: () => gC,
+       G: () => IC,
+       J: () => qC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L85-L86` → after: `L85-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L85-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L85-L238) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L85-L86)

```diff
-     let mW = null,
-       EW = null;
+     var oC = lC(5928),
+       aC = lC(38286),
+       PC = (lC(38291), lC(9));
+     class AC {
+       constructor(CC, DC) {
+         this.memory = CC, this.access = DC, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.mc = 0, this.u32 = new PC.g(0), this.f32 = new PC.d(0), this.u8 = new PC.c(0), this.dataView = new PC.e(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.mc = this.access.mc(), this.buffer = (0, PC.I)(this.memory()), this.u32 = new PC.g(this.buffer, this.ptr, this.mc >>> 2), this.f32 = new PC.d(this.buffer, this.ptr, this.mc >>> 2), this.u8 = new PC.c(this.buffer, this.ptr, this.mc), this … [truncated]
+       }
+       ensureViews() {
+         (0, PC.I)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (138 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L89-L90` → after: `L241-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L241-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L241-L849) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L89-L90)

```diff
-       return mW = WW, EW = null, LW(iW), () => {
-         mW === WW && (mW = null, EW = null)
+       CC.forEachWorkerOut(((lC, aC, PC) => {
+         if ((0, oC.fe)(lC)) try {
+           var AC;
+           null === (AC = DC.worldgen) || void 0 === AC || AC.take(lC, PC)
+         } catch (LC) {
+           CC.crash(uC, LC)
+         } else try {
+           var KC;
+           null === (KC = DC.mesh) || void 0 === KC || KC.take(lC, aC, PC)
+         } catch (LC) {
+           CC.crash(MC, LC)
+         }
+       }))
+     }
+     const eC = 1048576;
+ 
+ ... (593 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L95-L98` → after: `L854-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L854-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L854-L914) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L95-L98)

```diff
-       return null === EW ? null : {
-         ...EW
-       }
-     }
+       const CC = aC;
+       if (null === CC) return (0, oC.e)();
+       const DC = (0, oC.e)(!CC.scanned);
+       return CC.scanned = !0, DC
+     }
+   },
+   38373: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     const oC = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L102-L114` → after: `L918-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L918-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L918-L957) · [Before (L102-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L102-L114)

```diff
-       null !== (iW = mW) && void 0 !== iW && iW(WW) && (EW = {
-         ...WW
-       })
-     }
- 
-     function cW() {
-       return "undefined" === typeof location ? null : function(WW) {
-         const iW = new URLSearchParams(WW).get("renderDistanceMax");
-         if (null === iW || !/^\d{1,2}$/.test(iW)) return null;
-         const OW = Number(iW);
-         return OW >= 1 && OW <= 64 ? OW : null
-       }(location.search)
-     }
+       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(CC instanceof Error) || !LC.test(CC.message)) return {};
+       if (!("detached" in lC)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, aC.U)(null === (DC = (0, aC.O)(lC, "detached")) || void 0 === DC ? void 0 : DC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const bC = 500;
+ 
+     function cC(CC) {
+       let DC = "[object Object]";
+       try {
+         DC = String(CC)
+       } catch {}
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L117-L120` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L960) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L117-L120)

```diff
-       return null === iW ? WW : {
-         horizontal: Math.min(WW.horizontal, iW),
-         vertical: WW.vertical
-       }
+       return PC(CC, DC) ? `trap=alloc_failed ${DC} bytes` : `trap=${CC}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L124-L142` → after: `L964-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L964-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L964-L984) · [Before (L124-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L124-L142)

```diff
-       return null === iW ? WW : wW(null !== WW && void 0 !== WW ? WW : {
-         horizontal: 1 / 0,
-         vertical: 1 / 0
-       }, iW)
-     }
-   },
-   42432: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW,
-       c: () => NW
-     });
-     let mW = null;
- 
-     function EW(WW, iW) {
-       mW = {
-         conn: WW,
- ... (3 more removed lines; see GitHub link above)
+       return "unreachable" === CC && DC > 0
+     }
+ 
+     function AC(CC, DC, lC) {
+       const oC = function(CC) {
+         return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recurs … [truncated]
+       }(CC);
+       if ("unreachable" !== oC) return {
+         kind: oC,
+         panic: null,
+         refusedBytes: 0
+       };
+       const aC = DC(),
+         PC = lC();
+       return {
+         kind: oC,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L145-L194` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/246.js#L987) · [Before (L145-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/246.js#L145-L194)

```diff
-       var iW;
-       const OW = (null === (iW = mW) || void 0 === iW ? void 0 : iW.conn) === WW ? mW.reason : null;
-       return mW = null, OW
-     }
-   },
-   37436: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => tW,
-       d: () => cW,
-       f: () => LW,
-       i: () => wW
-     });
-     var mW = OW(2047);
-     let EW = null,
-       NW = 0;
-     const PW = new Set;
- ... (34 more removed lines; see GitHub link above)
+       return CC.replace(/\s*\n\s*/g, " / ").slice(0, KC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L4)

```diff
-   37486: (WW, iW, OW) => {
+   38277: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L7` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L7)

```diff
-       g: () => xW
+       f: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L9-L17` → after: `L10-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L10-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L10-L239) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L9-L17)

```diff
-     var mW = OW(62),
-       EW = OW(1422),
-       NW = OW(1172),
-       PW = OW(1383),
-       LW = OW(4718),
-       cW = OW(5686),
-       wW = OW(1283);
- 
-     function tW(WW) {
+     var oC = lC(1907);
+     class aC extends Error {
+       constructor(CC) {
+         super("The game server didn't answer in time"), this.leg = CC, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const PC = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (214 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L19-L23` → after: `L241-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L241-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L241-L304) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L19-L23)

```diff
-         loading: iW,
-         schematics: OW,
-         onSchematicPicked: mW,
-         selectedSchematicIdList: EW = [],
-         disableAutoExport: cW
+         footprintBytes: rC,
+         basis: yC,
+         namesLimit: iC
+       } = uC(CC, QC);
+       lC && (rC = sC(rC, QC), yC += "+killed", iC = !0), null !== DC && SC(DC, QC) < rC && (rC = SC(DC, QC), yC += "+learned", iC = !0), yC += (0, hC.C)(null !== (aC = CC.x32) && void 0 !== aC ? aC : null) + (0, cC.l)(null !== (PC = CC.lowRam) && void 0 !== PC ? PC : null) + (0,  … [truncated]
+       const EC = function(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XC;
+           const lC = Math.floor((CC - DC) / RC);
+           return Math.min(kC.b, Math.max(kC.h, lC))
+         }(rC, QC),
+         nC = iC && EC < kC.b ? Math.min(EC, kC.f) : EC,
+         wC = (0, kC.p)(nC);
+       return {
+         footprintBytes: rC,
+         shedFootprintBytes: iC ? Math.max(rC, SC(nC, QC)) : null,
+         chunkCap: nC,
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L25-L36` → after: `L306-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L306-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L306-L421) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L25-L36)

```diff
-       const {
-         t: tW
-       } = (0, NW.B)();
-       return (0, wW.jsxs)("div", {
-         className: "SchematicList",
-         children: [iW && (0, wW.jsx)(PW.d, {}), !iW && 0 === OW.length && (0, wW.jsx)("div", {
-           className: "NoSchematicsText",
-           children: tW("worldBuilder:noSavedSchematic")
-         }), !iW && OW.map((WW => (0, wW.jsx)(LW.d, {
-           source: {
-             type: "schematic",
-             schematic: WW
+       return {
+         halvedAt: "number" === typeof lC && Number.isFinite(lC) ? lC : null,
+         reloadSpent: !0 === oC
+       }
+     }
+ 
+     function JC() {
+       return null !== FC().halvedAt
+     }
+ 
+     function OC(CC) {
+       const DC = (0, bC.w)(),
+         lC = JSON.stringify(CC);
+       try {
+         null === DC || void 0 === DC || DC.setItem(qC, lC)
+       } catch {
+ ... (100 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L38-L90` → after: `L423-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L423-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L423-L624) · [Before (L38-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L38-L90)

```diff
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             mW(WW)
-           },
-           isSelected: EW.includes(WW.schematicId),
-           hideCcu: !0,
-           hideFavourites: !0,
-           showPublishedChip: !0,
-           hideUnpublishedChip: !0,
-           disabled: WW.isAutoExported && cW,
-           disabledReason: "worldBuilder:autoExportDisabled"
-         }, WW.schematicId)))]
-       })
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+           footprintBudgetMiB: null === DC ? -1 : Number((0, oC.l)(DC))
+         }
+       }
+     }
+   },
+   38236: (CC, DC, lC) => {
+     lC.d(DC, {
+       A: () => jC,
+       B: () => hC,
+       d: () => SC,
+       h: () => xC,
+       k: () => cC,
+       n: () => nC,
+       p: () => XC,
+       t: () => uC
+     });
+ ... (186 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L92-L235` → after: `L626-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L626-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L626-L641) · [Before (L92-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L92-L235)

```diff
-         })]
-       })
-     }
- 
-     function xW(WW) {
-       let {
-         ownedSchematics: iW,
-         currentWorldSchematicId: OW,
-         onClose: mW
-       } = WW;
-       EW.NotificationProvider.showCustomPopup({
-         body: WW => (0, wW.jsx)(ZW, {
-           ownedSchematics: iW,
-           currentWorldSchematicId: OW,
-           onClose: WW
-         }),
- ... (128 more removed lines; see GitHub link above)
+           of this.workers.values()) AC += oC.reservesRefused, KC += oC.allocationsRefused;
+         return {
+           wasmMainMiB: Number((0, oC.l)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, oC.l)(this.workersMemoryBytes())),
+           peakStoredChunks: this.peakStoredChunks,
+           refusedReserves: AC,
+           refusedAllocations: KC,
+           sheds: this.sheds,
+           ...null === (PC = this.footprint) || void 0 === PC ? void 0 : PC.snapshot()
+         }
+       }
+       workersMemoryBytes() {
+         let CC = 0;
+         for (const {
+             stats: DC,
+             gone: lC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L237-L541` → after: `L643-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L643-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/247.js#L643-L700) · [Before (L237-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/247.js#L237-L541)

```diff
-         })]
-       })
-     }
-     var sW = OW(5686),
-       MW = OW(1782),
-       KW = OW(5041),
-       SW = OW(1217);
- 
-     function YW(WW) {
-       var iW;
-       let {
-         ownedSchematics: OW,
-         onClose: mW,
-         onChosenEdit: EW,
-         onChosenNew: NW,
-         onChosenDownload: LW
- ... (289 more removed lines; see GitHub link above)
+           of this.workers.values()) CC += lC ? 0 : DC.memoryBytes;
+         return CC
+       }
+       checkFootprint() {
+         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       }
+       checkGcPressure(CC) {
+         const DC = this.gcPressure;
+         if (null === DC) return;
+         if (null !== DC.nextAt || "undefined" !== typeof document && document.hidden || (DC.nextAt = CC + 6e4), null === DC.nextAt || CC < DC.nextAt) return;
+         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
+         const lC = DC.highEpisode();
+         null !== lC && lC !== DC.shedEpisode && (DC.shedEpisode = lC, DC.nextAt = CC + 3e4, this.shedFor("gcPressure"))
+       }
+       step() {
+         this.pendingSince = null, this.call((() => this.memory.reserveAhead(vC)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [60, 248];
+ export const ids = [248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/248.js#L4) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L135)

```diff
-   39780: (WW, iW, OW) => {
-     var mW = {
-       "./combat_1.png": 39785,
-       "./dungeon_crumbling_crypt.png": 39793,
-       "./dungeon_frozen_hollow.png": 39795,
-       "./dungeon_wildwood_grove.png": 39803,
-       "./dungeons.png": 39808,
-       "./farming_1.png": 39811,
-       "./fishing_1.png": 39819,
-       "./hub.png": 39823,
-       "./island.png": 39828,
-       "./mining_1.png": 39830,
-       "./mining_1_bridge.png": 39839,
-       "./mining_1_gallery.png": 39848,
-       "./mining_1_hollow.png": 39857,
-       "./mining_1_village.png": 39863
- ... (116 more removed lines; see GitHub link above)
+   38025: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L137-L10308` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/248.js#L6-L10) · [Before (L137-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/248.js#L137-L10308)

```diff
-       default: () => nL
-     });
-     const mW = "island";
-     var EW = OW(39722);
- 
-     function NW(WW, iW, OW) {
-       const NW = "local" === iW,
-         LW = WW.background,
-         cW = iW => LW ? (0, EW.e)(iW[0] - WW.mapOrigin[0], iW[2] - WW.mapOrigin[2], LW.bounds) : [50, 50],
-         wW = (WW.insideDungeon ? [] : WW.landmarks).map((WW => {
-           var iW, mW;
-           return {
-             id: WW.id,
-             name: OW(WW.visited && WW.nameKey ? null !== (iW = WW.mapLabelKey) && void 0 !== iW ? iW : WW.nameKey : "skyblockGame:mapUnknown"),
-             icon: WW.visited && null !== (mW = WW.icon) && void 0 !== mW ? mW : "unknown",
-             visited: WW.visited,
- ... (10156 more removed lines; see GitHub link above)
+       ITEM_FILES_WITHOUT_SPRITE: () => KC,
+       ITEM_SPRITES: () => PC,
+       ITEM_SPRITES_WITHOUT_FILE: () => AC,
+       ITEM_SPRITE_RUNS: () => aC,
+       MAX_SPRITE_ITEM_ID: () => oC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L10310-L10353` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/248.js#L12-L16) · [Before (L10310-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/248.js#L10310-L10353)

```diff
-     const mW = "skyblockSkills",
-       EW = "skills_test_gym"
-   },
-   39785: (WW, iW, OW) => {
-     WW.exports = OW.p + "static/media/combat_1.72ac23641446e4f80923.png"
-   },
-   39793: (WW, iW, OW) => {
-     WW.exports = OW.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
-   },
-   39795: (WW, iW, OW) => {
-     WW.exports = OW.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
-   },
-   39803: (WW, iW, OW) => {
-     WW.exports = OW.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
-   },
-   39808: (WW, iW, OW) => {
- ... (28 more removed lines; see GitHub link above)
+     const oC = 10113,
+       aC = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       PC = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       AC = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       KC = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L29` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L298) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L29)

```diff
-   37511: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => yW
-     });
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(1616),
-       PW = OW(1081),
-       LW = OW(805),
-       cW = OW(1172),
-       wW = OW(1532),
-       tW = OW(1605),
-       ZW = OW(4796),
-       xW = OW(1391),
-       lW = OW(4718),
-       AW = OW(3602),
- ... (10 more removed lines; see GitHub link above)
+   43319: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
+       c: () => PC
+     });
+     var oC = lC(2479),
+       aC = lC(1180);
+ 
+     function PC(CC, DC) {
+       return null !== CC.gameSource && (0, oC.n)(DC, CC.gameSource)
+     }
+ 
+     function AC(CC, DC) {
+       if (null === CC.gameSource || "" === CC.gameSource || null === DC) return !0;
+       const lC = (0, aC.l)(DC) ? (0, aC.n)(DC) : null;
+       return null !== lC && PC(CC, lC)
+ ... (279 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L35-L37` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L304-L306) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L35-L37)

```diff
-         game: iW,
-         disabled: OW,
-         showPlaceholder: mW
+         kind: DC,
+         index: lC,
+         word: oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L39-L49` → after: `L308-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L308-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L308-L326) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L39-L49)

```diff
-       return null !== iW ? (0, bW.jsx)(lW.d, {
-         source: UW(iW),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: OW,
-         entrySource: "customGamePlace"
-       }) : mW ? (0, bW.jsx)(lW.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return `${DC}:${lC}:${oC}`
+     }
+ 
+     function XC(CC, DC) {
+       if (null === CC) throw new PC.d("fetch", `no URL for image ${iC(DC)}`, {
+         cause: null
+       });
+       return CC
+     }
+ 
+     function RC(CC, DC, lC) {
+       var oC, aC, PC;
+       const AC = new Uint8Array(16),
+         KC = new DataView(AC.buffer);
+       return KC.setUint8(0, CC.kind), KC.setUint8(1, CC.index), KC.setUint8(2, DC), KC.setUint32(4, CC.word, !0), KC.setUint32(8, null !== (oC = null === lC || void 0 === lC ? void 0 : lC.id) && void 0 !== oC ? oC : 0, !0), KC.setUint16(12, Math.min(null !== (aC = null === lC ||  … [truncated]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L53-L95` → after: `L330-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L330-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L330-L541) · [Before (L53-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L53-L95)

```diff
-       let {
-         category: OW,
-         title: mW,
-         tintColour: EW,
-         layout: NW,
-         games: PW,
-         landscape: LW = !1
-       } = WW;
-       const {
-         followsLeader: cW
-       } = (0, AW.d)(), wW = null !== (iW = null === PW || void 0 === PW ? void 0 : PW.slice(0, NW.gameCount)) && void 0 !== iW ? iW : [], ZW = {
-         "--custom-game-place-tint": EW
-       };
-       return (0, bW.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: ZW,
- ... (27 more removed lines; see GitHub link above)
+       const lC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
+       if (CC.byteLength < 20 || lC.getUint32(0, !0) !== EC || lC.getUint32(16, !0) !== xC) return [];
+       let oC, aC = 20 + lC.getUint32(12, !0);
+       try {
+         oC = JSON.parse((new TextDecoder).decode(CC.subarray(20, aC)))
+       } catch {
+         return []
+       }
+       for (; aC + 8 <= CC.byteLength && lC.getUint32(aC + 4, !0) !== nC;) aC += 8 + lC.getUint32(aC, !0);
+       const PC = null !== (DC = oC.images) && void 0 !== DC ? DC : [];
+       if (0 === PC.length || aC + 8 > CC.byteLength) return PC.map((() => null));
+       const AC = CC.subarray(aC + 8, Math.min(CC.byteLength, aC + 8 + lC.getUint32(aC, !0)));
+       return PC.map((CC => {
+         var DC, lC, aC;
+         const PC = void 0 === CC.bufferView || null === (DC = oC.bufferViews) || void 0 === DC ? void 0 : DC[CC.bufferView];
+         if (!PC || 0 !== (null !== (lC = PC.buffer) && void 0 !== lC ? lC : 0) || void 0 === PC.byteLength) return null;
+ ... (196 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L98-L155` → after: `L544-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L544-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L544-L629) · [Before (L98-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L98-L155)

```diff
- 
-     function MW(WW) {
-       let {
-         categories: iW
-       } = WW;
- 
-       function OW(WW) {
-         const OW = iW[WW];
-         return (0, bW.jsx)(sW, {
-           ...OW,
-           landscape: !0
-         }, OW.id)
-       }
-       return (0, bW.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, bW.jsxs)("div", {
- ... (42 more removed lines; see GitHub link above)
+     async function vC() {
+       return await (0, PC.h)(void 0, !0), (0, oC.l)((0, KC.p)())
+     }
+   },
+   38036: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => yC,
+       e: () => bC,
+       h: () => kC,
+       l: () => cC,
+       m: () => iC,
+       q: () => QC,
+       s: () => rC,
+       w: () => hC
+     });
+     const oC = 30,
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L159-L182` → after: `L633-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L633-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L633-L774) · [Before (L159-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L159-L182)

```diff
-       const {
-         t: iW
-       } = (0, cW.B)(), OW = (0, NW.z)(), mW = (0, YW.h)(), xW = (0, ZW.e)({
-         refresh: !0
-       }), lW = OW.customGamePlace;
-       if (!(0, PW.k)(lW)) return (0, bW.jsx)(tW.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const AW = LW.d[lW],
-         jW = PW.d[lW],
-         UW = null !== (WW = null === xW || void 0 === xW ? void 0 : xW[lW]) && void 0 !== WW ? WW : null,
-         kW = [];
-       for (let EW = 0; EW < jW.length; EW++) {
-         var yW;
-         const WW = KW[EW];
-         if (!WW) continue;
- ... (8 more removed lines; see GitHub link above)
+       const DC = (0, AC.G)(),
+         lC = function(CC, DC) {
+           return {
+             sampleCount: CC.antiAliasing ? 4 : 1,
+             n: (0, AC.x)(CC.pixelScale, DC),
+             pixelated: (0, AC.w)(CC.pixelSmoothing)
+           }
+         }(aC.e.get("clientEscMenuOptions"), DC);
+       return lC.sampleCount > 1 && (0, LC.c)() && (lC.sampleCount = 1), lC.n = null !== (CC = (0, LC.k)()) && void 0 !== CC ? CC : lC.n, oC.k.includes((0, bC.getSoftwareRenderer)()) && (lC.sampleCount = 1, lC.n = Math.max(lC.n, (0, AC.x)(cC.s.pixelScale, DC))), lC
+     }
+     let kC = null,
+       QC = null;
+     const rC = new Set;
+     let yC = null;
+ 
+     function iC() {
+ ... (126 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L185-L213` → after: `L777-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L777-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/249.js#L777-L900) · [Before (L185-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/249.js#L185-L213)

```diff
-       return (0, bW.jsxs)("div", {
-         className: "CustomGamePlaceContainer AnimFadeIn",
-         children: [(0, bW.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${lW}/${AW.largePicture}.png)`
-           }
-         }), (0, bW.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: iW(AW.title)
-         }), (0, bW.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, bW.jsx)(wW.b, {
-             onClick: () => (0, tW.navigatePreserveSearch)("/"),
-             children: iW("homePage:backToGames")
-           })
- ... (13 more removed lines; see GitHub link above)
+     }
+     async function bC(CC, DC, lC) {
+       try {
+         const DC = new Blob([CC.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(DC, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: lC
+         })
+       } catch (oC) {
+         throw new KC("decode", null !== DC && void 0 !== DC ? DC : `${CC.byteLength} bytes`, {
+           cause: oC
+         })
+       }
+ ... (108 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L4)

```diff
-   37527: (WW, iW, OW) => {
+   38148: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L7` → after: `L7-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L7-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L7-L42) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L7)

```diff
-       g: () => LW,
+       e: () => AC
+     });
+     var oC = lC(4747);
+     let aC = null,
+       PC = null;
+ 
+     function AC() {
+       return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
+         let {
+           ITEM_SPRITES: DC,
+           ITEM_SPRITES_WITHOUT_FILE: lC,
+           ITEM_FILES_WITHOUT_SPRITE: PC
+         } = CC;
+         aC = function(CC, DC, lC) {
+           const aC = new Set,
+             PC = (0, oC.x)(DC);
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L9-L10` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L44) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L9-L10)

```diff
-       n: () => cW,
-       p: () => sW
+       n: () => vC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L12-L34` → after: `L46-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L46-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L46-L85) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L12-L34)

```diff
-     var mW = OW(649),
-       EW = OW(1876),
-       NW = OW(5551);
-     class PW {
-       constructor(WW, iW) {
-         this.width = WW, this.aZ = iW, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(WW * iW)
-       }
-       push(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const OW = this.data,
-           mW = this.next * this.width;
-         for (let EW = 0; EW < this.width; EW++) OW[mW + EW] = WW[iW + EW];
-         this.next = (this.next + 1) % this.aZ, this.size = Math.min(this.size + 1, this.aZ)
-       }
-       rows() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (7 more removed lines; see GitHub link above)
+     var oC = lC(2223);
+     let aC = null,
+       PC = 0;
+     const AC = new Set;
+ 
+     function KC() {
+       return aC
+     }
+ 
+     function LC() {
+       return PC
+     }
+ 
+     function vC(CC) {
+       aC = CC, PC++, (0, oC.d)();
+       for (const DC of AC) DC()
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L36-L39` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L87-L89) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L36-L39)

```diff
-       }
-       lines() {
-         return this.rows().map((WW => WW.join(",")))
-       }
+       }), (CC => {
+         throw PC = null, CC
+       })), PC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L43-L74` → after: `L118-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L118-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L118-L126) · [Before (L43-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L43-L74)

```diff
-         idle: 0,
-         EZ: 1,
-         mD: 2,
-         ZD: 3,
-         Yj: 4
-       },
-       wW = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       tW = {
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
- ... (16 more removed lines; see GitHub link above)
+         icon: AC.b,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "#f38ab6",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L77` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L129) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L77)

```diff
-       return "js" === WW ? tW.jsClient : tW.wasmClient
+       return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L79-L82` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L131-L134) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L79-L82)

```diff
-     class kW {
-       constructor() {
-         this.steps = new PW(LW, ZW), this.events = new PW(lW.length, ZW), this.frames = new PW(AW.length, ZW), this.cameraSets = new PW(NW.e, 256), this.changes = new PW(jW.length, 256)
-       }
+     const iC = new Set(oC.e);
+ 
+     function XC(CC, DC) {
+       return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L84-L128` → after: `L136-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L136-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L136-L181) · [Before (L84-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L84-L128)

```diff
-     const sW = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(lW.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(WW, iW) {
-         this.startedClient = WW, this.startedAtMs = performance.now(), null !== this.rings ? this.change(UW(WW)) : iW && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(tW.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new kW, null !== this.startedClient && this.changeAt(this.startedAtMs, UW(this.startedClient), 1))
-       }
- ... (29 more removed lines; see GitHub link above)
+ 
+     function RC(CC) {
+       return XC(CC.width, bC)
+     }
+ 
+     function EC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
+       return "both" === oC || oC === DC
+     }
+ 
+     function xC(CC) {
+       const DC = RC(CC);
+       return "glow" === CC.style ? DC * cC : Math.ceil(DC / 2) + 1
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L130-L133` → after: `L183-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L183-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L183-L214) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L130-L133)

```diff
-       dumpText() {
-         var WW, iW;
-         const OW = this.rings;
-         return [`look records (${this.startedClient}): ${xW.join(",")}`, ...null !== (WW = null === OW || void 0 === OW ? void 0 : OW.steps.lines()) && void 0 !== WW ? WW : [], `mousemove events: ${lW.join(",")}`, ...null !== (iW = null === OW || void 0 === OW ? void 0 : OW.event … [truncated]
+       ZC.push(...sC), UC && "" !== nC && lC.isFriend(nC) && ZC.push({
+         kind: "rank",
+         rank: rC
+       }), "number" === typeof CC.rL && ZC.push({
+         kind: "text",
+         text: ` ${CC.rL}m`,
+         size: LC.c.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
+       });
+       const dC = wC ? (0, LC.g)(wC, LC.c.DEFAULT_SUBTITLE_FONT_SIZE, lC) : null,
+         MC = "string" === typeof bC.backgroundColor ? bC.backgroundColor : "#22283b",
+         IC = "string" === typeof bC.subtitleBackgroundColor ? bC.subtitleBackgroundColor : "#1a1e2d",
+         eC = yC(bC.healthbar),
+         qC = yC(bC.border),
+         tC = Array.isArray(CC.effects) ? CC.effects.filter((CC => "string" === typeof CC && iC.has(CC))) : [],
+         FC = "number" === typeof CC.health ? Math.max(0, Math.min(1, CC.health)) : null,
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L135-L146` → after: `L216-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L216-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L216-L244) · [Before (L135-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L135-L146)

```diff
-       toJson(WW, iW) {
-         var OW;
-         const EW = WW - 6e4,
-           NW = this.rings,
-           PW = function(WW, iW) {
-             var OW;
-             let mW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const NW = null !== (OW = null === WW || void 0 === WW ? void 0 : WW.rows(mW, EW)) && void 0 !== OW ? OW : [];
-             return {
-               columns: iW,
-               fromMs: 0 === NW.length ? null : NW[0][mW],
-               rows: NW
+       const YC = JC.height + OC.height + GC + gC,
+         NC = JC.width + LC.c.HORIZONTAL_PADDING,
+         pC = OC.width + LC.c.HORIZONTAL_PADDING,
+         CD = Math.max(NC, pC),
+         DD = (zC - CD) / 2,
+         lD = Math.max(VC.height, HC);
+       return {
+         width: zC,
+         height: YC,
+         draw: CC => {
+           const DC = [];
+           if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
+             const oC = lD + JC.height;
+             CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
+           }
+           let oC = null;
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L148-L172` → after: `L246-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L246-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L246-L290) · [Before (L148-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L148-L172)

```diff
-           };
-         return {
-           version: mW.d,
-           client: null !== (OW = this.startedClient) && void 0 !== OW ? OW : "not started",
-           savedAt: (new Date).toISOString(),
-           savedAtMs: WW,
-           keptMs: 6e4,
-           page: window.location.href,
-           userAgent: navigator.userAgent,
-           devicePixelRatio: window.devicePixelRatio,
-           screen: {
-             width: window.screen.width,
-             height: window.screen.height
-           },
-           PU: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
- ... (9 more removed lines; see GitHub link above)
+           }
+           if (qC) {
+             const DC = [];
+             EC(qC, "nametag") && DC.push({
+               x: DD,
+               y: lD,
+               width: CD,
+               height: JC.height + (dC ? OC.height : 0)
+             }), oC && EC(qC, "healthbar") && DC.push(oC), DC.length > 0 && function(CC, DC, lC) {
+               const oC = RC(DC),
+                 aC = oC / 2,
+                 PC = CC => CC.width > 0 && CC.height > 0,
+                 AC = lC.map((CC => ({
+                   x: CC.x + aC,
+                   y: CC.y + aC,
+                   width: CC.width - oC,
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L183-L189` → after: `L295-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L295-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L295-L304) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L183-L189)

```diff
-   37518: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       LOOK_DEBUG_HEADER: () => tW,
-       endLookDebugTake: () => UW,
-       noteLookDroppedCopy: () => kW,
-       saveLookCapture: () => sW,
-       startLookDebug: () => jW
+   38064: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       e: () => XC,
+       g: () => kC,
+       i: () => xC,
+       j: () => EC,
+       k: () => RC,
+       l: () => vC,
+       p: () => cC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L191-L197` → after: `L306-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L306-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L306-L317) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L191-L197)

```diff
-     var mW = OW(5551),
-       EW = OW(3866),
-       NW = OW(2012);
-     const PW = new Map(Object.entries(mW.k).map((WW => {
-       let [iW, OW] = WW;
-       return [OW, iW]
-     })));
+     var oC = lC(682),
+       aC = lC(368);
+     const PC = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
+       },
+       AC = 41;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L200` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L320-L324) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L200)

```diff
-       return (0, NW.x)(WW).toFixed(1)
+       return `bolder ${CC}px 'Jetbrains Mono'`
+     }
+ 
+     function LC(CC) {
+       return "object" === typeof CC && null !== CC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L204` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L328-L329) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L204)

```diff
-       return `camera set by ${PW.get(WW[iW+1])}: heading ${`${LW(WW[iW+2])} -> ${LW(WW[iW+4])}`} deg, pitch ${`${LW(WW[iW+3])} -> ${LW(WW[iW+5])}`} deg, at ${WW[iW].toFixed(1)} ms`
+       const lC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
+       return Number.isFinite(lC) && lC > 0 ? lC : DC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L210` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L333) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L210)

```diff
-       return Number.isFinite(WW) ? String(Math.round(10 * WW) / 10) : String(WW)
+       return LC(CC) ? CC : void 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L214` → after: `L337-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L337-L342) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L214)

```diff
-       return Number.isFinite(WW) ? WW.toFixed(1) : String(WW)
+       const DC = "number" === typeof CC ? oC.p[CC] : CC;
+       return "string" === typeof DC && Object.hasOwn(oC.e, DC) ? oC.e[DC] : void 0
+     }
+ 
+     function hC(CC, DC) {
+       return "string" === typeof CC ? CC : LC(CC) ? "string" === typeof CC.translationKey ? DC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? DC.shownPlayerName(CC.entityName) : "" : void 0 … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L216-L218` → after: `L344-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L344-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L344-L400) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L216-L218)

```diff
-     class lW {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.mD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Yj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+ 
+     function kC(CC, DC, lC, oC) {
+       if (!Array.isArray(CC)) return [];
+       const AC = [];
+       for (const QC of CC) {
+         var KC, cC;
+         if (LC(QC) && "chatTag" in QC) {
+           AC.push({
+             kind: "rank",
+             rank: QC
+           });
+           continue
+         }
+         if (LC(QC) && "icon" in QC && !("mainRGB" in QC)) {
+           var kC;
+           AC.push({
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L220-L221` → after: `L402-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L402-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L402-L441) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mD > 0 || this.dropped > 0 || this.cameraSets > 0
+       return AC
+     }
+ 
+     function QC(CC) {
+       return void 0 !== CC && "rank" !== CC.kind
+     }
+ 
+     function rC(CC, DC) {
+       const lC = QC(CC),
+         oC = QC(DC);
+       return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
+     }
+ 
+     function yC(CC) {
+       return "rank" === CC.kind ? PC.DEFAULT_FONT_SIZE : CC.size
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L223-L224` → after: `L443-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L443-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L443-L446) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L223-L224)

```diff
-       hasEvent() {
-         return this.mD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       return {
+         width: AC,
+         height: oC + PC.VERTICAL_PADDING,
+         sizes: aC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L227-L285` → after: `L449-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L449-L454) · [Before (L227-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L227-L285)

```diff
-     class AW {
-       constructor() {
-         var WW = this;
-         this.topicOn = (0, EW.t)("look"), this.remote = (0, EW.x)(), this.tally = new lW, this.takes = null, this.started = !1, this.record = function(iW) {
-           let OW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (wW.p.step(iW, OW), !WW.topicOn) return;
-           const mW = iW[OW],
-             EW = iW[OW + 1],
-             NW = iW[OW + 2],
-             PW = iW[OW + 3],
-             LW = iW[OW + 4],
-             cW = iW[OW + 5],
-             tW = iW[OW + 6],
-             lW = iW[OW + 7],
-             AW = iW[OW + 8],
-             bW = iW[OW + 9],
- ... (43 more removed lines; see GitHub link above)
+ 
+     function RC(CC, DC, lC, oC, aC, PC, AC) {
+       DC += rC(void 0, CC[0]);
+       for (let KC = 0; KC < CC.length; KC++) {
+         const LC = EC(CC[KC], DC, lC, oC, aC, PC, AC);
+         DC += 0 === LC ? 0 : LC + rC(CC[KC], CC[KC + 1])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L287-L288` → after: `L456-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L456-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L456-L472) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L287-L288)

```diff
-       start(WW, iW) {
-         if (wW.p.start(WW, null !== document.pointerLockElement), this.takes = iW, this.topicOn) {
+     }
+ 
+     function EC(CC, DC, lC, oC, aC, LC, vC, bC) {
+       var cC;
+       if ("icon" === CC.kind) {
+         const oC = LC.iconImage(CC.icon);
+         return oC && vC.push({
+           image: oC,
+           x: DC,
+           y: lC + PC.VERTICAL_PADDING / 2,
+           size: CC.size
+         }), CC.size
+       }
+       if ("rank" === CC.kind) {
+         const KC = null !== bC && void 0 !== bC ? bC : iC(CC, aC, LC);
+         return function(CC, DC, lC, oC, aC, KC, LC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L290-L292` → after: `L474-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L474-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L474-L508) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L290-L292)

```diff
-             screen: iW
-           } = window;
-           (0, EW.m)("look", `start: ${WW} client, dpr ${window.devicePixelRatio}, screen ${iW.width}x${iW.height}, pointer lock ${document.pointerLockElement?"BL":"free"}`)
+             rank: cC
+           } = CC;
+           KC.fillStyle = cC.mainRGB, KC.fillRect(DC, lC, oC, aC);
+           const hC = LC.rankIcon(cC.icon);
+           if (!hC) return;
+           const kC = AC / hC.height,
+             QC = DC + (oC - hC.width * kC) / 2,
+             rC = lC + (aC - AC) / 2,
+             yC = new Path2D(hC.path),
+             iC = PC.TEXT_SHADOW_WIDTH,
+             XC = (null === (vC = cC.nameTag) || void 0 === vC ? void 0 : vC.iconShadowRGB) || "black";
+           for (const PC of [-1, 1])
+             for (const CC of [-1, 1]) nC(KC, yC, QC + iC * PC, rC + iC * CC, kC, XC);
+           nC(KC, yC, QC, rC, kC, (null === (bC = cC.nameTag) || void 0 === bC ? void 0 : bC.iconRGB) || "white")
+         }(CC, DC, lC, KC, oC, aC, LC), KC
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L294-L297` → after: `L510-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L510-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L510-L590) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L294-L297)

```diff
-         this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-           capture: !0,
-           passive: !0
-         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
+         of CC) DC.imageSmoothingEnabled = !1, DC.drawImage(lC, oC, aC, PC, PC)
+     }
+ 
+     function nC(CC, DC, lC, oC, aC, PC) {
+       CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
+     }
+   },
+   38131: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => gC,
+       f: () => DD,
+       i: () => HC,
+       k: () => mC,
+       o: () => fC,
+       p: () => GC,
+       s: () => aD,
+ ... (65 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L299-L301` → after: `L592-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L592-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L592-L613) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L299-L301)

```diff
-       outlier(WW) {
-         const iW = this.tally;
-         iW.outliers >= 20 ? iW.suppressed++ : (iW.outliers++, (0, EW.m)("look", WW))
+     }
+     const IC = 397,
+       eC = 1,
+       qC = {
+         translate: CC => [CC],
+         keyBindingText: CC => CC,
+         isFriend: () => !1,
+         hiddenNames: {},
+         loadsFontRest: !1
+       };
+     let tC = null,
+       FC = 0,
+       JC = "none";
+ 
+     function OC() {
+       return FC
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L303-L305` → after: `L615-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L615-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L615-L630) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L303-L305)

```diff
-       eventOutlier(WW) {
-         const iW = this.tally;
-         iW.eventLines >= 10 ? iW.suppressed++ : (iW.eventLines++, (0, EW.m)("look", WW))
+     }
+ 
+     function WC() {
+       FC++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? JC = "all" : "none" === JC && (JC = "notBoards");
+       for (const CC of VC) CC()
+     }(0, hC.j)((() => {
+       WC(!1)
+     })), (0, LC.t)((() => {
+       (function() {
+         const CC = uC;
+         return uC = !1, CC
+       })() && WC(!1)
+     }));
+     const mC = new class {
+       constructor(CC) {
+         this.loaded = CC, this.latin = null, this.rest = null, this.restWanted = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L307-L317` → after: `L632-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L632-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L632-L645) · [Before (L307-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L307-L317)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const WW = this.takes.look();
-         if (WW.length >= tW) {
-           this.counted(wW.c.stepsLost, WW[0]), this.counted(wW.c.droppedCopies, WW[1]);
-           for (let iW = tW; iW + wW.g <= WW.length; iW += wW.g) this.record(WW, iW)
-         }
-         const iW = this.takes.cameraSets();
-         if (iW.length >= mW.c) {
-           this.counted(wW.c.cameraSetsLost, iW[0]);
-           for (let WW = mW.c; WW + mW.e <= iW.length; WW += mW.e) wW.p.cameraSet(iW, WW), this.topicOn && (this.tally.cameraSets++, this.outlier(cW(iW, WW)))
+       load() {
+         if (null === this.latin) {
+           this.latin = new FontFace(BC, `url(${(0,SC.h)()}) format("woff2")`, {
+             unicodeRange: sC
+           }).load().then((CC => {
+             document.fonts.add(CC), this.loaded()
+           }), MC("Latin"));
+           const CC = new FontFace(BC, `url(${(0,SC.k)()}) format("woff2")`, {
+             unicodeRange: ZC,
+             display: "swap"
+           });
+           document.fonts.add(CC), CC.loaded.then((() => {
+             this.loaded()
+           }), MC("rest")), this.rest = CC, this.restWanted && CC.load()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L320-L321` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L649-L651) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L320-L321)

```diff
-       droppedCopy() {
-         this.counted(wW.c.droppedCopies, 1)
+       loadRest() {
+         var CC;
+         this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L323-L327` → after: `L653-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L653-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L653-L656) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L323-L327)

```diff
-       counted(WW, iW) {
-         if (0 === iW) return;
-         if (wW.p.change(WW, iW), !this.topicOn) return;
-         const OW = this.tally;
-         WW === wW.c.droppedCopies ? OW.dropped += iW : WW === wW.c.stepsLost ? OW.lost += iW : OW.cameraSetsLost += iW
+       async untilLoadedFor(CC) {
+         await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
+         }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L329-L330` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L658-L659) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L329-L330)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       loadFor(CC) {
+         !this.restWanted && dC.test(CC) && this.loadRest()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L336-L337` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L668) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L336-L337)

```diff
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return bW ??= new AW, bW.start(WW, iW), bW.record
+       CC !== tC && (tC = CC, WC())
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L340-L342` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L671-L673) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L340-L342)

```diff
-     function UW() {
-       var WW;
-       null === (WW = bW) || void 0 === WW || WW.endTake()
+     function gC(CC) {
+       if ("none" === JC || null === CC) return;
+       CC(IC, "all" === JC ? 0 : eC, new Uint8Array(0)) && (JC = "none")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L345` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L678) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L345)

```diff
-     function kW() {
+     function NC(CC, DC, lC) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L347` → after: `L680-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L680-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L680-L720) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L347)

```diff
-       null === (WW = bW) || void 0 === WW || WW.droppedCopy()
+       const aC = lC ? `${CC}#${lC.join(",")}` : CC,
+         PC = zC.get(aC);
+       if (PC) return PC.image;
+       const AC = {
+         image: null !== (oC = YC.get(aC)) && void 0 !== oC ? oC : null
+       };
+       return zC.set(aC, AC), DC().then((async CC => {
+         if (null === CC) return null;
+         const DC = new Image;
+         DC.crossOrigin = "anonymous", DC.src = CC, await DC.decode();
+         const oC = await createImageBitmap(DC);
+         if (!lC) return oC;
+         try {
+           return function(CC, DC) {
+             let [lC, oC, aC] = DC;
+             const PC = (0, vC.g)(CC.width, CC.height),
+ ... (25 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L349-L356` → after: `L722-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L722-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L722-L930) · [Before (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L349-L356)

```diff
-     async function sW(WW) {
-       var iW;
-       null === (iW = bW) || void 0 === iW || iW.takeRecords();
-       const {
-         clientHintsRead: mW,
-         debugDeviceLines: EW
-       } = await OW.e(35).then((() => OW(35106)));
-       await mW, wW.p.save({
+ 
+     function lD(CC) {
+       return pC.has(CC) ? NC(`icon:${CC}`, (async () => {
+         var DC, lC;
+         return null !== (DC = null === (lC = (0, kC.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : (await (0, QC.e)()).ingameIconUrl(CC)
+       })) : null
+     }
+     let oD = "unasked";
+     const aD = {
+       get canSeeRealPlayerNames() {
+         return bC.featureFlags.canSeeRealPlayerNames
+       },
+       get canSeePlayerWrittenText() {
+         return bC.featureFlags.canSeePlayerWrittenText
+       },
+       get localPlayerDbId() {
+ ... (193 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L358-L359` → after: `L932-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L932-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/250.js#L932-L1104) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/250.js#L358-L359)

```diff
-         device: EW()
-       })
+         info: {
+           content: [{
+             str: "Ag"
+           }],
+           subtitle: ["Ag"]
+         }
+       }), ZC(yC.MultilineText, {
+         box: {
+           content: ["Ag"]
+         },
+         shown: null
+       }), ...oC.e.map(((CC, DC) => ZC(yC.Board, {
+         shared: {
+           text: "Ag",
+           textSize: DC
+         },
+ ... (157 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [251, 610];
+ export const ids = [251];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L6)

```diff
-   44895: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       CharacterCustomisationUI: () => bi
+   38121: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L50` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L12) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L50)

```diff
-     var mW = OW(62),
-       EW = OW(2959),
-       NW = OW(4703),
-       PW = OW(4683),
-       LW = OW(1107),
-       cW = OW(1089),
-       wW = OW.n(cW),
-       tW = OW(1230),
-       ZW = OW(625),
-       xW = OW(614),
-       lW = OW(1172),
-       AW = OW(3083),
-       bW = OW(1659),
-       jW = OW(3540),
-       UW = OW(37879),
-       kW = OW(3090),
- ... (27 more removed lines; see GitHub link above)
+     var oC = lC(1355);
+ 
+     function aC(CC) {
+       const DC = /(\d*\.?\d+)px/.exec(CC);
+       return DC ? Number(DC[1]) : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L52-L81` → after: `L14-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L14-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L14-L66) · [Before (L52-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L52-L81)

```diff
-     class uW extends TW.b {
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new nW;
-         super("saved outfits", (async iW => {
-           const OW = WW.isFor(iW.whamm),
-             mW = new Map(WW.slots),
-             EW = await JW.e.getSavedOutfits(iW);
-           return OW ? WW.overlay(EW, mW) : EW
-         })), this.unsaved = WW, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (14 more removed lines; see GitHub link above)
+ 
+     function PC(CC) {
+       return CC.split(/[\s,]+/).pop()
+     }
+     let AC = !1;
+     const KC = {
+       debug: !1,
+       align: "center",
+       vAlign: "middle",
+       fontSize: 14,
+       fontWeight: "",
+       fontStyle: "",
+       fontVariant: "",
+       font: "Arial",
+       lineHeight: null,
+       justify: !1,
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L83-L86` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L68-L69) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L83-L86)

```diff
-             const WW = await hW.userContextManager.getCurrentUserContext();
-             if (mW = WW.whamm, this.unsaved.moveTo(WW.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
+             return CC.scale(lC, lC), {
+               height: this.drawLines(CC, DC, oC / lC, KC / lC, LC / lC, vC / lC, RC).height * lC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L88-L91` → after: `L71-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L71-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L71-L92) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L88-L91)

```diff
-             const {
-               accountId: iW,
-               data: EW
-             } = this.getState();
+           } finally {
+             CC.restore()
+           }
+         }
+         return this.drawLines(CC, DC, oC, KC, LC, vC, kC)
+       },
+       drawLines: function(CC, DC, lC, aC, PC, AC, KC) {
+         const LC = lC + PC,
+           vC = aC + AC;
+         let bC, cC = aC + AC / 2 + KC / 2;
+         "right" === this.align ? (bC = LC, CC.textAlign = "right") : "left" === this.align ? (bC = lC, CC.textAlign = "left") : (bC = lC + PC / 2, CC.textAlign = "center");
+         for (const oC of DC) {
+           CC.measureText(oC).width >= PC && (DC = DC.replace(oC, ""))
+         }
+         DC = (0, oC.K)(DC);
+         const hC = [],
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L93-L110` → after: `L94-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L94-L105) · [Before (L93-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L93-L110)

```diff
-             iW === WW.whamm && null !== NW || (NW = this.unsaved.overlay(await JW.e.getSavedOutfits(WW)), this.refresh()), await JW.e.setSavedOutfits(WW, NW), this.unsaved.isFor(WW.whamm) && NW.forEach(((WW, iW) => {
-               const mW = this.unsaved.slots.get(iW);
-               void 0 === mW || mW === OW.get(iW) ? this.unsaved.before.delete(iW) : this.unsaved.before.set(iW, WW)
-             }))
-           } catch (iW) {
-             if (console.error("Failed to save outfits", iW), this.getState().accountId === mW && [...this.unsaved.slots].every((WW => {
-                 let [iW, mW] = WW;
-                 return OW.get(iW) === mW
-               }))) {
-               const iW = [...OW.values()].every(UW.f);
-               HW.g.showMessage({
-                 translationKey: iW ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
-               });
-               const mW = new Map(this.unsaved.before);
-               this.unsaved.before.clear(), this.update((WW => WW.map(((WW, iW) => {
-                 var OW;
- ... (2 more removed lines; see GitHub link above)
+             const aC = PC;
+             let AC, KC, LC;
+             for (lC = CC.measureText(oC).width; lC > aC;) {
+               for (AC = 0, KC = 0, LC = ""; KC < aC;) AC++, LC = oC.substr(0, AC), KC = CC.measureText(LC).width;
+               AC--, LC = LC.substr(0, AC);
+               const DC = AC;
+               if (" " !== oC.substr(AC, 1)) {
+                 for (;
+                   " " !== oC.substr(AC, 1) && 0 !== AC;) AC--;
+                 0 === AC && (AC = DC), LC = oC.substr(0, AC)
+               }
+               LC = this.justify ? this.justifyLine(CC, LC, QC, "\u200a", PC) : LC, oC = oC.substr(AC), lC = CC.measureText(oC).width, hC.push(LC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L113` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L109-L118) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L113)

```diff
-           for (const [WW, iW] of OW) this.unsaved.slots.get(WW) === iW && this.unsaved.slots.delete(WW)
+         }));
+         const rC = this.lineHeight ? this.lineHeight : this.getTextHeight(CC, DC),
+           yC = rC * (hC.length - 1),
+           iC = yC / 2;
+         let XC = aC;
+         "top" === this.vAlign ? cC = aC + KC : "bottom" === this.vAlign ? (cC = vC - yC, XC = vC) : (XC = aC + AC / 2, cC -= iC), hC.forEach((DC => {
+           DC = DC.trim(), CC.fillText(DC, bC, cC), cC += rC
+         })), this.debug && (CC.lineWidth = 3, CC.strokeStyle = "#00909e", CC.strokeRect(lC, aC, PC, AC), CC.lineWidth = 2, CC.strokeStyle = "#f6d743", CC.beginPath(), CC.moveTo(bC, aC), CC.lineTo(bC, vC), CC.stroke(), CC.strokeStyle = "#ff6363", CC.beginPath(), CC.moveTo(lC, XC), … [truncated]
+         return {
+           height: yC + rC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L115` → after: `L120-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L120-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L120-L171) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L115)

```diff
-         this.sending = !1, WW && this.refresh()
+       },
+       getTextHeight: function(CC, DC) {
+         const lC = CC.textBaseline;
+         CC.textBaseline = "bottom";
+         const {
+           actualBoundingBoxAscent: oC
+         } = CC.measureText(DC);
+         return CC.textBaseline = lC, oC
+       },
+       justifyLine: function(CC, DC, lC, oC, aC) {
+         const PC = DC.trim(),
+           AC = CC.measureText(PC).width,
+           KC = PC.split(/\s+/).length - 1,
+           LC = Math.floor((aC - AC) / lC);
+         if (KC <= 0 || LC <= 0) return PC;
+         const vC = Math.floor(LC / KC);
+ ... (36 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L137-L163` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L176-L183) · [Before (L137-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L137-L163)

```diff
-       let {
-         wornOutfit: iW,
-         onApply: OW,
-         onOverwrite: EW,
-         onDelete: NW
-       } = WW;
-       const {
-         t: PW
-       } = (0, lW.B)(), {
-         accountId: cW,
-         data: tW
-       } = (0, TW.g)(oW, !1), {
-         userContext: ZW
-       } = (0, LW.e)();
-       async function xW(WW, iW) {
-         const OW = await RW.NotificationProvider.showPromptPopup({
- ... (11 more removed lines; see GitHub link above)
+       return bC(CC, null, "a leaderboard's rows")
+     }
+ 
+     function hC(CC, DC) {
+       var lC, oC;
+       return null !== DC && void 0 !== DC ? DC : {
+         status: null !== (lC = CC.status) && void 0 !== lC ? lC : "loading",
+         entries: null !== (oC = CC.entries) && void 0 !== oC ? oC : []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L234-L239` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L187-L188) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L234-L239)

```diff
-     function zW() {
-       (0, SW.o)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function kC(CC, DC) {
+       return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? CC : DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L242-L315` → after: `L191-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L191-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L191-L205) · [Before (L242-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L242-L315)

```diff
-     function FW(WW) {
-       let {
-         NE: iW,
-         PE: OW,
-         missingRanks: mW,
-         playerRanks: EW,
-         canBuy: NW,
-         closePopup: PW
-       } = WW;
-       const {
-         t: LW
-       } = (0, lW.B)(), cW = (0, YW.o)(Date.now()), wW = xW.p.find((WW => EW.includes(WW.rank))), tW = LW((void 0 === wW ? cW : (0, YW.l)(wW.id)).nameKey), {
-         title: AW,
-         subtitle: bW,
-         textOpts: jW,
-         soldRankUnlocks: UW
- ... (58 more removed lines; see GitHub link above)
+     function QC(CC, DC) {
+       const lC = kC(CC.size, 1);
+       let oC = kC(CC.width, kC(2.5 * lC, 2.5)),
+         aC = kC(CC.height, kC(3.75 * lC, 3.75));
+       Number.isFinite(PC * aC / oC) && Number.isFinite(AC * oC / aC) || (oC = 2.5, aC = 3.75);
+       const KC = aC / oC,
+         LC = Math.max(1, Math.min(PC, DC / KC));
+       return {
+         width: oC,
+         height: aC,
+         layoutWidth: Math.max(PC, AC / KC),
+         layoutHeight: Math.max(AC, PC * KC),
+         pixelWidth: Math.round(LC),
+         pixelHeight: Math.round(Math.max(1, Math.min(DC, LC * KC)))
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L319-L320` → after: `L208-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L208-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L208-L303) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L319-L320)

```diff
-     function Wi(WW, iW, OW) {
-       return !(0, vW.z)(WW, iW) && !(0, vW.I)(WW, iW, OW)
+     function rC(CC, DC, lC, AC, bC, cC) {
+       CC.setTransform(1, 0, 0, 1, 0, 0), CC.fillStyle = aC.I.defaultNameTagBackground, CC.fillRect(0, 0, DC, lC), CC.scale(DC / AC.layoutWidth, lC / AC.layoutHeight), CC.translate((AC.layoutWidth - PC) / 2, 0),
+         function(CC, DC, lC, PC) {
+           var AC, bC, cC, hC;
+           const {
+             top: kC,
+             around: QC,
+             showPlayerText: rC,
+             localPlayerDbId: XC
+           } = lC, {
+             whiteUiText: RC,
+             grayUiText: EC,
+             yellowUiText: xC
+           } = aC.I;
+           CC.textBaseline = "middle";
+           const nC = function(DC, lC, oC, aC, PC, AC) {
+ ... (80 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L324` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L307) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L324)

```diff
-       return !(0, vW.H)(WW, iW)
+       return Array.isArray(CC) ? CC.slice(0, DC).filter((CC => CC && Number.isFinite(CC.rank) && Number.isFinite(CC.value))) : []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L327-L328` → after: `L310-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L310-L317) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L327-L328)

```diff
-     function Oi(WW) {
-       return eW.m.find((iW => (0, eW.g)(iW) === WW))
+     function iC(CC, DC) {
+       const lC = [];
+       let oC = !1;
+       return CC.forEach(((aC, PC) => {
+         if (null !== DC && aC.value === DC.value) return void lC.push(DC.rank);
+         const AC = PC > 0 && aC.value === CC[PC - 1].value;
+         AC || (oC = 0 === PC && 1 !== aC.rank), lC.push(AC && !oC ? lC[PC - 1] : aC.rank)
+       })), lC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L331-L335` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L327-L328) · [Before (L331-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L331-L335)

```diff
-     function mi(WW, iW, OW) {
-       var mW;
-       if (!Wi(WW, iW, OW)) return null;
-       const EW = (0, AW.l)(WW, iW).cosmeticPack;
-       return eW.q.includes(EW) ? EW : null !== (mW = (0, vW.g)(WW, iW).find((WW => eW.q.includes(WW)))) && void 0 !== mW ? mW : null
+     function aC(CC) {
+       return Array.from(CC).length
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L338-L367` → after: `L331-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L331-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L331-L344) · [Before (L338-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L338-L367)

```diff
-     function Ei(WW, iW, OW) {
-       const mW = function(WW, iW) {
-           for (const [mW, EW] of Object.entries(bW.e)) {
-             var OW;
-             if (!(0, UW.b)(EW.cosmetics, WW) || !ii(EW.cosmetics, iW)) continue;
-             const NW = null !== (OW = Oi(mW)) && void 0 !== OW ? OW : EW.cosmeticPack;
-             if (Object.entries(EW.cosmetics).every((WW => {
-                 let [OW, mW] = WW;
-                 return !Wi(OW, mW, iW) || (0, vW.d)(NW, OW, mW)
-               })) && eW.q.includes(NW)) return NW
-           }
-           return null
-         }(iW, OW),
-         EW = null === mW ? [] : [{
-           kind: "characters",
-           pack: mW
- ... (14 more removed lines; see GitHub link above)
+     function PC(CC) {
+       const DC = [""];
+       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         aC = "";
+       const PC = () => {
+         DC.push(""), lC = 0, aC = ""
+       };
+       for (const AC of CC.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
+         if (/^\r?\n$/.test(AC)) PC();
+         else if (/^\s+$/.test(AC)) aC += AC;
+       else if (AC.length > 0) {
+         const CC = Array.from(AC);
+         lC > 0 && lC + aC.length + CC.length > oC && PC(), DC[DC.length - 1] += aC, lC += aC.length, aC = "";
+         for (const aC of CC) lC >= oC && PC(), DC[DC.length - 1] += aC, lC++
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L369` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L346) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L369)

```diff
-       return EW
+       return DC[DC.length - 1] += aC, DC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L371` → after: `L348-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L348-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L348-L373) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L371)

```diff
-     var Ni = OW(2985);
+   },
+   38076: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => nC,
+       e: () => BC,
+       i: () => sC,
+       j: () => ZC
+     });
+     var oC = lC(38082),
+       aC = lC(8179),
+       PC = lC(8267),
+       AC = lC(38084),
+       KC = lC(38088),
+       LC = lC(38095),
+       vC = lC(8593),
+       bC = lC(8700),
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L373-L388` → after: `L375-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L375-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L375-L393) · [Before (L373-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L373-L388)

```diff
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
-       emote: "homePage:getTriedOnEmote",
-       pet: "homePage:getTriedOnPet",
-       aura: "homePage:getTriedOnAura"
-     };
+         redTeam: PC.f,
+         blueTeam: yC.e,
+         greenTeam: RC.c,
+         yellowTeam: iC.g,
+         cyanTeam: LC.g,
+         whiteTeam: kC.faPlus,
+         pinkTeam: bC.h,
+         grayTeam: cC.h,
+         blackTeam: rC.f,
+         orangeTeam: XC.f,
+         lilacTeam: AC.f,
+         purpleTeam: hC.d,
+         magentaTeam: KC.e,
+         brownTeam: oC.g,
+         limeTeam: aC.faBolt,
+         lightGrayTeam: vC.i,
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L391-L416` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L396) · [Before (L391-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L391-L416)

```diff
-       let {
-         gets: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, lW.B)();
-       return (0, GW.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: iW.map((WW => {
-           let {
-             kind: iW,
-             pack: mW
-           } = WW;
-           return (0, GW.jsxs)(KW.n, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       return `team-${CC.iconName}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L418-L422` → after: `L398-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L398-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L398-L411) · [Before (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L418-L422)

```diff
-     var ci = OW(3531),
-       wi = OW(3538);
- 
-     function ti(WW, iW, OW) {
-       return null !== WW && !(0, ci.g)(wi.b, iW, OW, WW.collected, WW.ownedPacks)
+     const uC = new Map;
+     for (const [UC, TC] of Object.entries(xC)) {
+       const CC = wC(TC),
+         DC = EC.I[UC];
+       DC && uC.set(DC.toLowerCase(), {
+         icon: CC,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L426-L432` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L417-L420) · [Before (L426-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L426-L432)

```diff
-       let {
-         locked: iW,
-         children: OW
-       } = WW;
-       return iW ? (0, GW.jsx)(xi, {
-         children: OW
-       }) : OW
+       if (CC !== jC) {
+         jC = CC;
+         for (const CC of SC) CC()
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L437-L450` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L425) · [Before (L437-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L437-L450)

```diff
-       let {
-         children: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, lW.B)(), {
-         userContext: EW
-       } = (0, LW.e)(), NW = null !== (iW = EW.dailyDrop) && void 0 !== iW && iW.hidden ? mW("dailyDrop:lockedFromHidden") : mW("dailyDrop:lockedFrom");
-       return (0, GW.jsx)(BW.f, {
-         tooltipInner: (0, GW.jsx)(GW.Fragment, {
-           children: NW
-         }),
-         children: OW
-       })
+       return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L454-L484` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L429-L431) · [Before (L454-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L454-L484)

```diff
-       let {
-         pack: iW,
-         ownedPacks: OW,
-         showStoreLink: mW = !1,
-         children: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, lW.B)(), PW = eW.e[iW].purchasable && !OW.includes(iW) && eW.q.includes(iW), LW = gW.m[iW];
-       return (0, GW.jsxs)("div", {
-         className: wW()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: PW
-         }),
-         children: [LW && (0, GW.jsx)(LW, {}), (0, GW.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, GW.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       return SC.add(CC), () => {
+         SC.delete(CC)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L488-L495` → after: `L470-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L470-L473) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L488-L495)

```diff
-       let {
-         equippedEmoteIds: iW,
-         ownedPacks: OW,
-         canBuy: mW,
-         onUpdateLoadout: EW,
-         onEmoteSelected: NW,
-         onEquipPreviewSkin: PW
-       } = WW;
+       return (0, oC.A)(CC.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function AC(CC, DC) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L497-L595` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L475-L478) · [Before (L497-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L497-L595)

```diff
-         t: LW
-       } = (0, lW.B)(), cW = new Set(iW), ZW = new Map, xW = Object.keys(AW.e.emote).sort(((WW, iW) => {
-         var OW, mW, EW, NW;
-         return (null !== (OW = null === (mW = (0, AW.l)("emote", WW)) || void 0 === mW ? void 0 : mW.clientIdx) && void 0 !== OW ? OW : 0) - (null !== (EW = null === (NW = (0, AW.l)("emote", iW)) || void 0 === NW ? void 0 : NW.clientIdx) && void 0 !== EW ? EW : 0)
-       })).filter((WW => {
-         const iW = (0, AW.m)("emote", WW),
-           EW = (0, vW.I)("emote", WW, OW);
-         return !(iW.purchasable && !EW && !mW) && (iW.clientSelectable || EW)
-       }));
-       for (const wW of xW) {
-         const WW = (0, AW.l)("emote", wW).cosmeticPack;
-         ZW.has(WW) || ZW.set(WW, []), ZW.get(WW).push(wW)
-       }
-       const bW = Array.from(ZW.keys());
-       return (0, GW.jsxs)("div", {
-         className: "CharCustomisPartSelectorWrapper",
- ... (83 more removed lines; see GitHub link above)
+         numLines: lC,
+         charsPerLine: oC
+       } = aC[DC];
+       return xC(CC, lC, oC, !1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L597-L623` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L480-L482) · [Before (L597-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L597-L623)

```diff
-     const bi = (0, mW.memo)((function(WW) {
-       var iW, OW;
-       let {
-         selectedTab: cW
-       } = WW;
-       const kW = "characters" === cW ? "skin" : cW,
-         {
-           t: SW
-         } = (0, lW.B)(),
-         {
-           userContext: TW,
-           isUserContextUpdating: JW
-         } = (0, LW.e)(),
-         hW = (0, EW.b)(),
-         {
-           gameState: HW
- ... (11 more removed lines; see GitHub link above)
+     const KC = 7 / 8,
+       LC = .25,
+       vC = 8;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L625-L630` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L484-L487) · [Before (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L625-L630)

```diff
-       function Ui() {
-         null !== bi.current && (clearTimeout(bi.current), bi.current = null);
-         const WW = ji.current;
-         null !== WW && (ji.current = null, (0, QW.d)(TW, [
-           ["emote", WW]
-         ]))
+     function bC(CC, DC) {
+       return {
+         width: Math.min(CC, vC) - 2 * LC,
+         height: Math.min(DC, vC) - 2 * LC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L633-L649` → after: `L491-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L491-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L491-L499) · [Before (L633-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L633-L649)

```diff
-       function ki(WW, iW, OW) {
-         var mW, EW, NW;
-         Pi.current = {
-           ...Pi.current,
-           [WW]: iW
-         }, hW(), OW && ((0, QW.d)(TW, [
-           [WW, iW]
-         ]), rW(null));
-         const PW = (0, AW.l)(WW, iW);
-         if (null !== PW && void 0 !== PW && PW.colourGroup && null !== (mW = eW.e[PW.cosmeticPack].colourGroups) && void 0 !== mW && null !== (EW = mW[PW.colourGroup]) && void 0 !== EW && EW.showSwatchSelector) {
-           const OW = (0, AW.h)(iW);
-           OW && BW((iW => ({
-             ...iW,
-             [`${PW.cosmeticPack}_${WW}_${PW.colourGroup}`]: parseInt(OW[1])
-           })))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function cC(CC, DC, lC) {
+       const oC = bC(CC, DC),
+         {
+           numLines: PC,
+           charsPerLine: AC
+         } = aC[lC];
+       return {
+         numLines: Math.max(1, Math.floor(PC / KC * oC.height)),
+         charsPerLine: Math.max(1, Math.floor(AC * oC.width))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L652-L659` → after: `L503-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L503-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L503-L510) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L652-L659)

```diff
-       function si(WW) {
-         uW((iW => {
-           const OW = {
-             ...iW
-           };
-           return delete OW[WW], OW
-         }))
-       }
+     function hC(CC, DC, lC, oC) {
+       const {
+         numLines: aC,
+         charsPerLine: PC
+       } = cC(lC, oC, DC);
+       return xC(CC, aC, PC, !1)
+     }
+     const kC = 32e3;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L661-L1328` → after: `L512-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L512-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L512-L538) · [Before (L661-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L661-L1328)

```diff
-       function Mi(WW, iW) {
-         let {
-           undoable: OW
-         } = iW;
-         Object.keys(nW).length > 0 && uW({});
-         const mW = function(WW, iW, OW, mW) {
-           return Object.entries(WW).filter((WW => {
-             let [EW, NW] = WW;
-             return iW[EW] !== NW && !Wi(EW, NW, OW) && !mW(EW, NW)
-           }))
-         }(WW, Pi.current, Ki, ((WW, iW) => ti(Si, WW, iW)));
-         OW ? mW.length > 0 && rW({
-           kind: "worn",
-           outfit: (0, UW.i)(Pi.current)
-         }) : rW(null);
-         for (const [EW, NW] of mW) ki(EW, NW, !1);
- ... (652 more removed lines; see GitHub link above)
+     function QC(CC) {
+       return CC.slice(0, kC)
+     }
+     const rC = 512e3,
+       yC = 64,
+       iC = rC;
+ 
+     function XC(CC, DC) {
+       const lC = Math.max(0, iC - DC),
+         oC = Math.min(rC, lC);
+       return CC.slice(0, oC)
+     }
+     const RC = {
+       book: {
+         numLines: 13,
+         charsPerLine: 19,
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L1333-L1339` → after: `L543-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L543-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/251.js#L543-L558) · [Before (L1333-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/251.js#L1333-L1339)

```diff
-       for (const [OW, mW] of iW) WW.setPlayerCosmetics(OW, mW);
-       if (null === mW.gameBridge.latest("connectedGame").websocketUrl) NW.save(WW, iW);
-       else
-         for (const [OW, EW] of iW) mW.gameBridge.send("updateMyCosmetic", {
-           NE: OW,
-           PE: EW
-         })
+       const {
+         numLines: lC,
+         charsPerLine: oC
+       } = RC[DC];
+       return xC(CC, lC, oC, !1)
+     }
+ 
+     function xC(CC, DC, lC, oC, aC) {
+       (aC || oC) && (CC = CC.slice(0, null !== aC && void 0 !== aC ? aC : DC * lC));
+       const PC = CC.split("\n");
+       if (PC.length > DC && PC.splice(DC, PC.length - DC), !oC)
+         for (let AC = 0; AC < PC.length; AC++) {
+           const CC = PC[AC];
+           CC.length > lC && (PC[AC] = CC.substring(0, lC), PC.length < DC && PC.splice(AC + 1, 0, CC.substring(lC)))
+         }
+       return PC.join("\n")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   37559: (WW, iW, OW) => {
+   41939: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L6-L14` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L6-L7) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L6-L14)

```diff
-       e: () => Li,
-       h: () => ki,
-       k: () => xi,
-       n: () => wi,
-       r: () => li,
-       s: () => Zi,
-       t: () => si,
-       u: () => ti,
-       x: () => bi
+       b: () => oC,
+       c: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L16-L69` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L25) · [Before (L16-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L16-L69)

```diff
-     const mW = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       EW = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       NW = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       PW = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       LW = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       cW = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       wW = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       tW = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       ZW = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       xW = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       lW = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       AW = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       bW = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       jW = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       UW = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
-       kW = JSON.parse('{"sounds":{"catHiss1":{"src":["/sounds/generatedSounds/mobCat/catHiss1.33269da18a.ogg","/sounds/generatedSounds/mobCat/catHiss1.930fa86a61.m4a"],"ms":1252.0861678004535},"catHiss2":{"src":["/sounds/generatedSounds/mobCat/catHiss2.f2bda6f1b6.ogg","/sounds/ge … [truncated]
- ... (38 more removed lines; see GitHub link above)
+     const oC = "The world isn't loaded, so no blocks can be seen.",
+       aC = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41204: (CC, DC, lC) => {
+     function oC(CC) {
+       return !(!CC.lobbyLeaderboardInfo && !CC.lobbyManage)
+     }
+     lC.d(DC, {
+       d: () => oC
+     })
+   },
+   38862: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC,
+       e: () => oC
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L71-L138` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L27-L30) · [Before (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L71-L138)

```diff
-         ambient: mW,
-         cars: EW,
-         crowd: NW,
-         customGame_horror: PW,
-         dig: LW,
-         fire: cW,
-         fishing: wW,
-         gameStart: tW,
-         gunMisc: ZW,
-         gunPistol: xW,
-         gunRifle: lW,
-         gunSemiAutomatic: AW,
-         gunShotgun: bW,
-         gunSubmachineGun: jW,
-         mobBear: UW,
-         mobCat: kW,
- ... (52 more removed lines; see GitHub link above)
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L140-L143` → after: `L32-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L32-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L32-L67) · [Before (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L140-L143)

```diff
-     const Li = new Map([...Ei].map((WW => {
-       const iW = Object.keys(Ni).filter((iW => iW.startsWith(WW) && /^[A-Z]/.test(iW.slice(WW.length))));
-       return [WW, iW]
-     })));
+   },
+   38868: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC,
+       i: () => aC
+     });
+     let oC = () => null;
+ 
+     function aC(CC) {
+       oC = CC
+     }
+ 
+     function PC(CC, DC) {
+       return oC(CC, DC)
+     }
+   },
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L146-L147` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L70-L76) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L146-L147)

```diff
-       const iW = Pi.get(WW);
-       if (void 0 === iW) throw new Error(`Invalid sound name ${WW} (not in any sound group)`);
+       return `${CC[0]},${CC[1]},${CC[2]}`
+     }
+     const hC = new Map;
+     let kC = null,
+       QC = 0;
+ 
+     function rC() {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L152` → after: `L81-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L81-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L81-L98) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L152)

```diff
-       return ci(WW).group
+       const DC = null !== kC && kC.key === cC(CC.pos) ? kC.type : null;
+       if (null === DC) return CC;
+       let lC = null;
+       if ("Iron" === DC) {
+         const {
+           cachedPasskey: DC,
+           ...oC
+         } = iC(CC.pos);
+         lC = {
+           qA: null !== DC && void 0 !== DC ? DC : [0, 0, 0, 0],
+           ...oC
+         }
+       }
+       return {
+         ...CC,
+         type: DC,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L156` → after: `L102-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L102-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L102-L220) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L156)

```diff
-       return ci(WW).file
+       const DC = bC(CC),
+         lC = null === DC || void 0 === DC ? void 0 : DC.ownerDbId,
+         oC = function(CC) {
+           var DC;
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bC(CC);
+           const oC = cC(CC),
+             aC = hC.get(oC);
+           return aC ? aC.lastOpened < (null !== (DC = null === lC || void 0 === lC ? void 0 : lC.passkeyLastUpdated) && void 0 !== DC ? DC : 0) ? (hC.delete(oC), null) : [...aC.qA] : null
+         }(CC, DC);
+       return void 0 === lC ? {
+         cachedPasskey: oC
+       } : {
+         ownerDbId: lC,
+         cachedPasskey: oC
+       }
+     }(0, vC.m)(AC.b, (CC => {
+ ... (103 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L160` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L224-L234) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L160)

```diff
-       return Pi.has(WW)
+       const DC = (0, PC.h)();
+       if (null !== DC) return CC(DC);
+       let lC = null;
+       const oC = (0, aC.s)((() => {
+         const DC = (0, PC.h)();
+         null !== DC && null === lC && (oC(), lC = CC(DC))
+       }));
+       return () => {
+         var CC;
+         oC(), null === (CC = lC) || void 0 === CC || CC()
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L163-L164` → after: `L237-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L237-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L237-L264) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L163-L164)

```diff
-     function xi(WW, iW) {
-       return li(WW).includes(iW)
+     function LC(CC, DC, lC) {
+       return {
+         current: () => {
+           const lC = (0, PC.h)();
+           return null === lC ? DC : CC(lC)()
+         },
+         watch: DC => KC((oC => {
+           const aC = CC(oC);
+           let PC = aC();
+           return DC(PC), lC((() => {
+             const CC = aC();
+             CC !== PC && (PC = CC, DC(CC))
+           }))
+         }))
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L168-L169` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L268-L274) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L168-L169)

```diff
-       if (!(WW in Ni)) throw new Error(`Invalid sound group ${WW}`);
-       return Object.keys(Ni[WW].sounds)
+       return {
+         current: () => AC().states[CC].current(),
+         watch: DC => (0, aC.g)((lC => {
+           const oC = lC.itemBridgeSources.states[CC];
+           return DC(oC.current()), oC.watch(DC)
+         }))
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L174-L175` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L278-L280) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L174-L175)

```diff
-       let iW = Ai.get(WW);
-       return void 0 === iW && (iW = [...Pi.keys()].filter((iW => iW.startsWith(WW))), Ai.set(WW, iW)), iW
+       return {
+         watch: DC => (0, aC.g)((lC => lC.itemBridgeSources.events[CC].watch(DC)))
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L177-L178` → after: `L282-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L282-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L282-L321) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L177-L178)

```diff
-     const ji = new Map,
-       Ui = new Map;
+     const vC = {
+       states: {
+         inventory: KC("inventory"),
+         hotbar: KC("hotbar"),
+         crafting: KC("crafting"),
+         heldItemAim: KC("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: LC("hotbarSlotRequested"),
+         hotbarScrolled: LC("hotbarScrolled"),
+         numberKeyPressed: LC("numberKeyPressed"),
+         inventoryDropRequested: LC("inventoryDropRequested"),
+         chestToggled: LC("chestToggled"),
+         chestRefreshed: LC("chestRefreshed"),
+         inventorySynced: LC("inventorySynced"),
+         enchantingTableOpened: LC("enchantingTableOpened")
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L181-L185` → after: `L324-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L324-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L324-L588) · [Before (L181-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L181-L185)

```diff
-       const iW = bi(WW),
-         OW = iW[Math.floor(Math.random() * iW.length)];
-       if (iW.length > 1) {
-         const iW = function(WW, iW) {
-           const OW = `${iW}\n${WW}`;
+       return {
+         current: () => CC,
+         watch: () => () => {}
+       }
+     }
+ 
+     function AC() {}
+     const KC = Object.freeze([0, 0, 0]),
+       LC = {
+         states: {
+           health: PC({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+ ... (249 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L187-L189` → after: `L590-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L590-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L590-L756) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L187-L189)

```diff
-           return void 0 === mW && (mW = bi(WW).filter((WW => Pi.get(WW).group === iW)), Ui.set(OW, mW)), mW
-         }(WW, Pi.get(OW).group);
-         iW.length > 1 ? ji.set(OW, iW) : ji.delete(OW)
+           return void 0 === oC && (oC = CC(lC), void 0 !== oC && DC.set(lC, oC)), oC
+         };
+       return new Proxy({}, {
+         get: (CC, DC) => lC(DC),
+         has: (CC, DC) => void 0 !== lC(DC)
+       })
+     }
+ 
+     function XC(CC) {
+       const DC = (0, KC.c)(CC);
+       return void 0 !== DC && (0, KC.g)(DC) === CC
+     }
+ 
+     function RC(CC) {
+       var DC;
+       const lC = null === (DC = (0, bC.h)()) || void 0 === DC ? void 0 : DC.tables;
+ ... (151 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L195` → after: `L761-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L761-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L761-L784) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L195)

```diff
-       return ji.get(WW)
+       return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
+     }
+     const PC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function AC(CC) {
+       var DC;
+       return CC instanceof WebAssembly.RuntimeError || CC instanceof oC || aC(CC) && PC.test(null !== (DC = CC.stack) && void 0 !== DC ? DC : "")
+     }
+ 
+     function KC(CC, DC) {
+       if (AC(CC)) throw CC;
+       console.error(DC, CC)
+     }
+ 
+     function LC(CC, DC, lC, aC, PC) {
+       if (DC % aC !== 0 || DC + lC > CC.byteLength) throw new oC(`${PC}: ${lC} bytes at ${DC}, ${aC}-aligned, outside ${CC.byteLength} bytes of memory`)
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L198` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L787) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L198)

```diff
-   37563: (WW, iW, OW) => {
+   38313: (CC, DC, lC) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L201` → after: `L791-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L791-L797) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L201)

```diff
-       f: () => NW
+       h: () => rC,
+       k: () => yC,
+       m: () => hC,
+       p: () => kC,
+       q: () => bC,
+       s: () => cC,
+       u: () => QC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L203-L204` → after: `L799-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L799-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L799-L810) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L203-L204)

```diff
-     const mW = "__default",
-       EW = ["end", "stop", "playerror"];
+     class oC extends Error {
+       constructor(CC) {
+         super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
+           cause: CC
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
+       }
+     }
+     let aC = null,
+       PC = null,
+       AC = null;
+     const KC = [];
+     let LC = null;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L207-L216` → after: `L813-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L813-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/252.js#L813-L869) · [Before (L207-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/252.js#L207-L216)

```diff
-       const OW = () => {
-         if (function(WW) {
-             return "loaded" === WW.state() && !WW.playing() && !WW._playLock
-           }(WW)) {
-           for (const iW of EW) WW.off(iW, OW);
-           WW.unload(), null === iW || void 0 === iW || iW()
-         }
-       };
-       for (const mW of EW) WW.on(mW, OW);
-       OW()
+       try {
+         CC(DC)
+       } catch (lC) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", lC)
+       }
+     }
+ 
+     function bC() {
+       return LC
+     }
+ 
+     function cC(CC) {
+       KC.push(CC), null !== LC && vC(CC, LC)
+     }
+ 
+     function hC(CC) {
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L6)

```diff
-   42561: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       LobbyManageView: () => si
+   54445: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => yC,
+       d: () => KC,
+       h: () => AC,
+       k: () => vC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L14` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L11-L34) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L8-L14)

```diff
-     var mW = OW(62),
-       EW = OW(1556),
-       NW = OW(38169),
-       PW = OW(3348),
-       LW = OW(3353),
-       cW = OW(3332),
-       wW = OW(37824);
+     var oC = lC(39266),
+       aC = lC(40844),
+       PC = lC(40840);
+ 
+     function AC(CC, DC, lC, oC) {
+       const aC = PC.v;
+       DC.fill(0), CC.gravity.toArray(DC, aC.gravity), CC.colorDead.toArray(DC, aC.colorDead), lC[aC.ramp] = CC.useRampGradients ? 1 : 0;
+       const AC = CC.getColorGradients(),
+         KC = hC(CC, AC, "colour", oC);
+       lC[aC.colorCount] = KC;
+       for (let PC = 0; PC < KC; PC++) {
+         var LC;
+         const CC = AC[kC(AC, PC)];
+         DC[aC.colorPositions + PC] = CC.gradient, CC.color1.toArray(DC, aC.color1 + 4 * PC), (null !== (LC = CC.color2) && void 0 !== LC ? LC : CC.color1).toArray(DC, aC.color2 + 4 * PC)
+       }
+       const vC = CC.getVelocityGradients(),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L19-L45` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L38-L42) · [Before (L19-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L19-L45)

```diff
-         get: iW => WW.get(iW),
-         hold: (0, mW.useCallback)(((WW, OW, mW) => {
-           iW((iW => new Map(iW).set(WW, OW))), mW.then((() => {
-             iW((iW => {
-               const OW = new Map(iW);
-               return OW.delete(WW), OW
-             }))
-           }))
-         }), [])
-       }
-     }
-     var ZW = OW(1089),
-       xW = OW.n(ZW),
-       lW = OW(1172),
-       AW = OW(1391),
-       bW = OW(1383),
- ... (11 more removed lines; see GitHub link above)
+         key: [],
+         texels: new Uint8Array(4 * PC.k)
+       }
+     }
+     const LC = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L47-L52` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L44-L49) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L47-L52)

```diff
-     function hW(WW, iW, OW) {
-       return iW.map((iW => {
-         if ("string" === typeof iW) return iW;
-         const mW = "str" in iW ? iW.str : iW;
-         return "string" === typeof mW ? mW : "entityName" in mW ? mW.entityName : "translationKey" in mW ? WW(mW.translationKey, (0, lW.o)(mW.params, OW)) : ""
-       })).join("")
+     function vC(CC, DC) {
+       return bC(CC, LC), !iC(LC, DC.key) && (DC.key.length = 0, DC.key.push(...LC), DC.key.length > 0 && function(CC, DC) {
+         for (let lC = 0; lC < PC.k; lC++) aC.n.GetCurrentGradient(lC / PC.k, CC, ((CC, DC, lC) => {
+           oC.Color3.LerpToRef(CC.color, DC.color, lC, cC)
+         })), DC[4 * lC] = 255 * cC.r, DC[4 * lC + 1] = 255 * cC.g, DC[4 * lC + 2] = 255 * cC.b, DC[4 * lC + 3] = 255
+       }(CC.getRampGradients(), DC.texels), !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L55-L58` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L52-L58) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L55-L58)

```diff
-     function HW(WW, iW, OW, mW, EW) {
-       return EW - mW < 6e4 ? WW(`${OW}JustNow`) : WW(OW, {
-         time: (0, JW.$)((0, lW.k)(iW, OW), mW, EW)
-       })
+     function bC(CC, DC) {
+       DC.length = 0;
+       const lC = CC.useRampGradients ? CC.getRampGradients() : null;
+       if (null !== lC && void 0 !== lC && lC.length) {
+         DC.push(lC.length);
+         for (const CC of lC) DC.push(CC.gradient, CC.color.r, CC.color.g, CC.color.b)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L60-L62` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/253.js#L60) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/253.js#L60-L62)

```diff
-     var nW = OW(2021),
-       uW = OW(1782),
-       oW = OW(1283);
+     const cC = new oC.Color3;
```
