# Changed — Bundle Modifications Report (Part 024 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `24 / 93` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L132-L138` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L223-L232) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L132-L138)

```diff
-       HZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), fZ[2 * (QZ + 1) + 1] = 65535, aZ = 0; aZ <= QZ; aZ++) sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], ++yZ < rZ && sZ === pZ || (yZ < NZ ? ZZ.bl_tree[2 * sZ] += yZ : 0 !== sZ ? (sZ !== GZ && ZZ.bl_tree[2 * sZ]++, ZZ.bl_tree[32]++) : yZ <= 10 ? ZZ. … [truncated]
+       Ve = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L180` → after: `L234-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L234-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L234-L251) · [Before (L140-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L140-L180)

```diff
-       PZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), aZ = 0; aZ <= QZ; aZ++)
-           if (sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], !(++yZ < rZ && sZ === pZ)) {
-             if (yZ < NZ)
-               do {
-                 SZ(ZZ, sZ, ZZ.bl_tree)
-               } while (0 !== --yZ);
-             else 0 !== sZ ? (sZ !== GZ && (SZ(ZZ, sZ, ZZ.bl_tree), yZ--), SZ(ZZ, 16, ZZ.bl_tree), WZ(ZZ, yZ - 3, 2)) : yZ <= 10 ? (SZ(ZZ, 17, ZZ.bl_tree), WZ(ZZ, yZ - 3, 3)) : (SZ(ZZ, 18, ZZ.bl_tree), WZ(ZZ, yZ - 11, 7));
-             yZ = 0, GZ = sZ, 0 === pZ ? (rZ = 138, NZ = 3) : sZ === pZ ? (rZ = 6, NZ = 3) : (rZ = 7, NZ = 4)
-           }
-       };
- ... (25 more removed lines; see GitHub link above)
+       Ye = {
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L183-L200` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L254-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L254-L267) · [Before (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L183-L200)

```diff
-         _tr_init: ZZ => {
-           UZ || ((() => {
-             let ZZ, fZ, QZ, aZ, sZ;
-             const IZ = new Array(16);
-             for (QZ = 0, aZ = 0; aZ < 28; aZ++)
-               for (qZ[aZ] = QZ, ZZ = 0; ZZ < 1 << rZ[aZ]; ZZ++) uZ[QZ++] = aZ;
-             for (uZ[QZ - 1] = aZ, sZ = 0, aZ = 0; aZ < 16; aZ++)
-               for (zZ[aZ] = sZ, ZZ = 0; ZZ < 1 << NZ[aZ]; ZZ++) vZ[sZ++] = aZ;
-             for (sZ >>= 7; aZ < pZ; aZ++)
-               for (zZ[aZ] = sZ << 7, ZZ = 0; ZZ < 1 << NZ[aZ] - 7; ZZ++) vZ[256 + sZ++] = aZ;
-             for (fZ = 0; fZ <= yZ; fZ++) IZ[fZ] = 0;
-             for (ZZ = 0; ZZ <= 143;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (; ZZ <= 255;) CZ[2 * ZZ + 1] = 9, ZZ++, IZ[9]++;
-             for (; ZZ <= 279;) CZ[2 * ZZ + 1] = 7, ZZ++, IZ[7]++;
-             for (; ZZ <= 287;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (eZ(CZ, 287, IZ), ZZ = 0; ZZ < pZ; ZZ++) KZ[2 * ZZ + 1] = 5, KZ[2 * ZZ] = LZ(ZZ, 5);
- ... (2 more removed lines; see GitHub link above)
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L202-L238` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L269-L271) · [Before (L202-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L202-L238)

```diff
-         _tr_stored_block: kZ,
-         _tr_flush_block: VZ,
-         _tr_tally: (ZZ, fZ, QZ) => (ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit + 1] = 255 & fZ, ZZ.pending_buf[ZZ.l_buf + ZZ.last_lit] = 255 & QZ, ZZ.last_lit++, 0 === fZ ? ZZ.dyn_ltree[2 * QZ]++ : (ZZ.matches++, fZ--, Z … [truncated]
-         _tr_align: ZZ => {
-           WZ(ZZ, 2, 3), SZ(ZZ, 256, CZ), (ZZ => {
-             16 === ZZ.bi_valid ? (AZ(ZZ, ZZ.bi_buf), ZZ.bi_buf = 0, ZZ.bi_valid = 0) : ZZ.bi_valid >= 8 && (ZZ.pending_buf[ZZ.pending++] = 255 & ZZ.bi_buf, ZZ.bi_buf >>= 8, ZZ.bi_valid -= 8)
-           })(ZZ)
-         }
-       };
-     var YZ = (ZZ, fZ, QZ, aZ) => {
-       let sZ = 65535 & ZZ,
-         GZ = ZZ >>> 16 & 65535,
-         pZ = 0;
-       for (; 0 !== QZ;) {
-         pZ = QZ > 2e3 ? 2e3 : QZ, QZ -= pZ;
-         do {
- ... (21 more removed lines; see GitHub link above)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L241-L249` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L274-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L274-L285) · [Before (L241-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L241-L249)

```diff
-         2: "need dictionary",
-         1: "stream end",
-         0: "",
-         "-1": "file error",
-         "-2": "stream error",
-         "-3": "data error",
-         "-4": "insufficient memory",
-         "-5": "buffer error",
-         "-6": "incompatible version"
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L252-L314` → after: `L288-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L288-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L288-L296) · [Before (L252-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L252-L314)

```diff
-         Z_NO_FLUSH: 0,
-         Z_PARTIAL_FLUSH: 1,
-         Z_SYNC_FLUSH: 2,
-         Z_FULL_FLUSH: 3,
-         Z_FINISH: 4,
-         Z_BLOCK: 5,
-         Z_TREES: 6,
-         Z_OK: 0,
-         Z_STREAM_END: 1,
-         Z_NEED_DICT: 2,
-         Z_ERRNO: -1,
-         Z_STREAM_ERROR: -2,
-         Z_DATA_ERROR: -3,
-         Z_MEM_ERROR: -4,
-         Z_BUF_ERROR: -5,
-         Z_NO_COMPRESSION: 0,
- ... (47 more removed lines; see GitHub link above)
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L316-L317` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L298-L306) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L316-L317)

```diff
-       ef = (ZZ, fZ) => {
-         xZ(ZZ, ZZ.block_start >= 0 ? ZZ.block_start : -1, ZZ.strstart - ZZ.block_start, fZ), ZZ.block_start = ZZ.strstart, Lf(ZZ.strm)
+       Qe = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L319-L320` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L308-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L308-L325) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L319-L320)

```diff
-       Mf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ
+       Je = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L322-L323` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L327-L338) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L322-L323)

```diff
-       Xf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.pending++] = 255 & fZ
+       Pe = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L325-L327` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L340-L349) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L325-L327)

```diff
-       df = (ZZ, fZ, QZ, aZ) => {
-         let sZ = ZZ.avail_in;
-         return sZ > aZ && (sZ = aZ), 0 === sZ ? 0 : (ZZ.avail_in -= sZ, fZ.set(ZZ.input.subarray(ZZ.next_in, ZZ.next_in + sZ), QZ), 1 === ZZ.state.wrap ? ZZ.adler = YZ(ZZ.adler, fZ, sZ, QZ) : 2 === ZZ.state.wrap && (ZZ.adler = FZ(ZZ.adler, fZ, sZ, QZ)), ZZ.next_in += sZ, ZZ.total … [truncated]
+       xe = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L329-L352` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L351-L366) · [Before (L329-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L329-L352)

```diff
-       Ef = (ZZ, fZ) => {
-         let QZ, aZ, sZ = ZZ.max_chain_length,
-           GZ = ZZ.strstart,
-           pZ = ZZ.prev_length,
-           yZ = ZZ.nice_match;
-         const rZ = ZZ.strstart > ZZ.w_size - hf ? ZZ.strstart - (ZZ.w_size - hf) : 0,
-           NZ = ZZ.window,
-           gZ = ZZ.w_mask,
-           IZ = ZZ.prev,
-           CZ = ZZ.strstart + zf;
-         let KZ = NZ[GZ + pZ - 1],
-           vZ = NZ[GZ + pZ];
-         ZZ.prev_length >= ZZ.good_match && (sZ >>= 2), yZ > ZZ.lookahead && (yZ = ZZ.lookahead);
-         do {
-           if (QZ = fZ, NZ[QZ + pZ] === vZ && NZ[QZ + pZ - 1] === KZ && NZ[QZ] === NZ[GZ] && NZ[++QZ] === NZ[GZ + 1]) {
-             GZ += 2, QZ++;
- ... (8 more removed lines; see GitHub link above)
+       ce = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L354-L372` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L368-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L368-L377) · [Before (L354-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L354-L372)

```diff
-       tf = ZZ => {
-         const fZ = ZZ.w_size;
-         let QZ, aZ, sZ, GZ, pZ;
-         do {
-           if (GZ = ZZ.window_size - ZZ.lookahead - ZZ.strstart, ZZ.strstart >= fZ + (fZ - hf)) {
-             ZZ.window.set(ZZ.window.subarray(fZ, fZ + fZ), 0), ZZ.match_start -= fZ, ZZ.strstart -= fZ, ZZ.block_start -= fZ, aZ = ZZ.hash_size, QZ = aZ;
-             do {
-               sZ = ZZ.head[--QZ], ZZ.head[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             aZ = fZ, QZ = aZ;
-             do {
-               sZ = ZZ.prev[--QZ], ZZ.prev[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             GZ += fZ
-           }
-           if (0 === ZZ.strm.avail_in) break;
- ... (3 more removed lines; see GitHub link above)
+       Ae = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L374-L392` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L379-L390) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L374-L392)

```diff
-       Hf = (ZZ, fZ) => {
-         let QZ, aZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), 0 !== QZ && ZZ.strstart - QZ <= ZZ.w_size - hf && (ZZ.match_length = Ef(ZZ, QZ)),  … [truncated]
-             if (aZ = wZ(ZZ, ZZ.strstart - ZZ.match_start, ZZ.match_length - 3), ZZ.lookahead -= ZZ.match_length, ZZ.match_length <= ZZ.max_lazy_match && ZZ.lookahead >= 3) {
-               ZZ.match_length--;
-               do {
-                 ZZ.strstart++, ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart
-               } while (0 !== --ZZ.match_length);
-               ZZ.strstart++
-             } else ZZ.strstart += ZZ.match_length, ZZ.match_length = 0, ZZ.ins_h = ZZ.window[ZZ.strstart], ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 1]);
-           else aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart]), ZZ.lookahead--, ZZ.strstart++;
- ... (3 more removed lines; see GitHub link above)
+       ye = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L394-L411` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L392-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L392-L409) · [Before (L394-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L394-L411)

```diff
-       Pf = (ZZ, fZ) => {
-         let QZ, aZ, sZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), ZZ.prev_length = ZZ.match_length, ZZ.prev_match = ZZ.match_start, ZZ.match_length  … [truncated]
-             sZ = ZZ.strstart + ZZ.lookahead - 3, aZ = wZ(ZZ, ZZ.strstart - 1 - ZZ.prev_match, ZZ.prev_length - 3), ZZ.lookahead -= ZZ.prev_length - 1, ZZ.prev_length -= 2;
-             do {
-               ++ZZ.strstart <= sZ && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart)
-             } while (0 !== --ZZ.prev_length);
-             if (ZZ.match_available = 0, ZZ.match_length = 2, ZZ.strstart++, aZ && (ef(ZZ, !1), 0 === ZZ.strm.avail_out)) return 1
-           } else if (ZZ.match_available) {
-             if (aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart - 1]), aZ && ef(ZZ, !1), ZZ.strstart++, ZZ.lookahead--, 0 === ZZ.strm.avail_out) return 1
-           } else ZZ.match_available = 1, ZZ.strstart++, ZZ.lookahead--
- ... (2 more removed lines; see GitHub link above)
+       Ue = {
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L414-L415` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L420-L421) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L414-L415)

```diff
-     function Uf(ZZ, fZ, QZ, aZ, sZ) {
-       this.good_length = ZZ, this.max_lazy = fZ, this.nice_length = QZ, this.max_chain = aZ, this.func = sZ
+     function be(kk, ek, Ck) {
+       return `<${kk}><h2>${(0,ae.f)(ek)}</h2>${Ck}</${kk}>`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L432-L596` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L424-L425) · [Before (L432-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L432-L596)

```diff
-     function Vf() {
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = qf, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
-     }
-     const Df = ZZ => {
-         if (!ZZ || !ZZ.state) return bf(ZZ, pf);
-         ZZ.total_in = ZZ.total_out = 0, ZZ.data_type = uf;
-         const fZ = ZZ.state;
-         return fZ.pending = 0, fZ.pending_out = 0, fZ.wrap < 0 && (fZ.wrap = -fZ.wrap), fZ.status = fZ.wrap ? 42 : nf, ZZ.adler = 2 === fZ.wrap ? 0 : 1, fZ.last_flush = BZ, mZ(fZ), sf
-       },
-       Yf = ZZ => {
-         const fZ = Df(ZZ);
-         var QZ;
-         return fZ === sf && ((QZ = ZZ.state).window_size = 2 * QZ.w_size, Wf(QZ.head), QZ.max_lazy_match = kf[QZ.level].max_lazy, QZ.good_match = kf[QZ.level].good_length, QZ.nice_match = kf[QZ.level].nice_length, QZ.max_chain_length = kf[QZ.level].max_chain, QZ.strstart = 0, QZ. … [truncated]
-       },
-       Of = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
-         if (!ZZ) return pf;
- ... (149 more removed lines; see GitHub link above)
+     function re(kk) {
+       return kk.map((kk => `<p>${(0,ae.f)(kk)}</p>`)).join("")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L657-L673` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L429) · [Before (L657-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L657-L673)

```diff
-       this.options = Rf({
-         level: rQ,
-         method: gQ,
-         IC: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: NQ
-       }, ZZ || {});
-       let fZ = this.options;
-       fZ.raw && fZ.windowBits > 0 ? fZ.windowBits = -fZ.windowBits : fZ.gzip && fZ.windowBits > 0 && fZ.windowBits < 16 && (fZ.windowBits += 16), this.err = 0, this.hg = "", this.ended = !1, this.chunks = [], this.strm = new ZQ, this.strm.avail_out = 0;
-       let QZ = Ff.deflateInit2(this.strm, fZ.level, fZ.method, fZ.windowBits, fZ.memLevel, fZ.strategy);
-       if (QZ !== pQ) throw new Error(TZ[QZ]);
-       if (fZ.header && Ff.deflateSetHeader(this.strm, fZ.header), fZ.dictionary) {
-         let ZZ;
-         if (ZZ = "string" === typeof fZ.dictionary ? wf(fZ.dictionary) : "[object ArrayBuffer]" === fQ.call(fZ.dictionary) ? new Uint8Array(fZ.dictionary) : fZ.dictionary, QZ = Ff.deflateSetDictionary(this.strm, ZZ), QZ !== pQ) throw new Error(TZ[QZ]);
-         this._dict_set = !0
- ... (1 more removed lines; see GitHub link above)
+       return `<ul>${kk.map((kk=>`<li>${kk}</li>`)).join("")}</ul>`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L676-L679` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L432-L433) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L676-L679)

```diff
-     function CQ(ZZ, fZ) {
-       const QZ = new IQ(fZ);
-       if (QZ.push(ZZ, !0), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function je(kk) {
+       return Me(kk.map(ae.f))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L863-L864` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L436-L441) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L863-L864)

```diff
-     function HQ() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Le(kk, ek) {
+       return Me(kk.similarGames.map((kk => {
+         var Ck, Sk;
+         const Tk = null !== (Ck = null === (Sk = qe.c[kk]) || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Ck ? Ck : ek(Xk.b[kk].title);
+         return `<a href="${(0,ae.f)((0,ae.r)(kk))}">${(0,ae.f)(Tk)}</a>`
+       })))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L866-L1336` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L443-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L443-L455) · [Before (L866-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L866-L1336)

```diff
-     const PQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return ZZ.total_in = ZZ.total_out = fZ.total = 0, ZZ.hg = "", fZ.wrap && (ZZ.adler = 1 & fZ.wrap), fZ.mode = 1, fZ.last = 0, fZ.havedict = 0, fZ.dmax = 32768, fZ.head = null, fZ.hold = 0, fZ.bits = 0, fZ.lencode = fZ.lendyn = new Int32Array(852), fZ.distcode = fZ.distdyn  … [truncated]
-       },
-       UQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return fZ.wsize = 0, fZ.whave = 0, fZ.wnext = 0, PQ(ZZ)
-       },
-       kQ = (ZZ, fZ) => {
-         let QZ;
-         if (!ZZ || !ZZ.state) return LQ;
-         const aZ = ZZ.state;
-         return fZ < 0 ? (QZ = 0, fZ = -fZ) : (QZ = 1 + (fZ >> 4), fZ < 48 && (fZ &= 15)), fZ && (fZ < 8 || fZ > 15) ? LQ : (null !== aZ.window && aZ.wbits !== fZ && (aZ.window = null), aZ.wrap = QZ, aZ.wbits = fZ, UQ(ZZ))
-       },
- ... (455 more removed lines; see GitHub link above)
+     async function ze(kk, ek) {
+       const Ck = (0, ae.z)(kk);
+       if (!Ck) return null;
+       const Xk = await (0, qe.f)(Ck),
+         Sk = (0, qe.e)(Xk),
+         Tk = Xk.faq.map((kk => {
+           let {
+             question: ek,
+             answer: Ck
+           } = kk;
+           return `<h3>${(0,ae.f)(ek)}</h3><p>${(0,ae.f)(Ck)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,ae.f)(Xk.name)}</h1><p>${(0,ae.f)(Xk.description)}</p></header>`,be("section",Sk.whatIs,re(Xk.whatIs)),be("section",Sk.howToPlay,re(Xk.howToPlay)) … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1339-L1342` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L467-L469) · [Before (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L1339-L1342)

```diff
-     function Ga(ZZ, fZ) {
-       const QZ = new sa(fZ);
-       if (QZ.push(ZZ), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Sk(kk) {
+       var ek, Ck;
+       return null !== (ek = null === (Ck = (0, Xk.q)(kk)) || void 0 === Ck ? void 0 : Ck.defaultListedVariation) && void 0 !== ek ? ek : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L4)

```diff
-   43281: (ZZ, fZ, QZ) => {
+   43998: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L31` → after: `L8-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L81) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L31)

```diff
-     QZ(43275);
-     var aZ = QZ(74),
-       sZ = QZ(2006),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1506),
-       rZ = QZ(7682),
-       NZ = QZ(1970),
-       gZ = QZ(1581);
-     let IZ;
- 
-     function CZ() {
-       var ZZ;
-       void 0 === IZ && (IZ = null !== (ZZ = window.bloxdGiftCardCode) && void 0 !== ZZ ? ZZ : null, delete window.bloxdGiftCardCode);
-       return IZ
-     }
- ... (8 more removed lines; see GitHub link above)
+     Ck(10313);
+     var Xk = Ck(62),
+       Sk = Ck(44001),
+       Tk = Ck(44256),
+       wk = Ck(44363),
+       ik = Ck(44388),
+       Gk = Ck(44392),
+       Vk = Ck(44479),
+       Yk = Ck(44481),
+       dk = Ck(44483),
+       uk = Ck(44520),
+       Kk = (Ck(44528), Ck(745)),
+       Qk = Ck(900),
+       Jk = Ck(1510),
+       Pk = Ck(21),
+       xk = Ck(6367),
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L34-L47` → after: `L84-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L84-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L84-L442) · [Before (L34-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L34-L47)

```diff
-       } = (0, GZ.J)(), [fZ] = (0, aZ.useState)(CZ);
-       return (0, aZ.useEffect)((() => KZ), []), (0, uZ.jsxs)(rZ.e, {
-         children: [(0, uZ.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, uZ.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, uZ.jsx)("h1", {
-               className: "FullyFancyText",
-               children: ZZ("giftCard:heading")
-             })
-           }), (0, uZ.jsx)(gZ.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
+       } = (0, Jk.D)(), {
+         clientEscMenuOptions: Te
+       } = (0, Pk.r)(["clientEscMenuOptions"]), Ge = (0, Xk.useRef)(null), Ve = (0, Xk.useRef)(null), Ye = (0, Xk.useRef)(null), de = (0, xk.d)(Ge), [ue, Ke] = (0, Xk.useState)(!1), [Qe, Je] = (0, Xk.useState)(!1), [Pe, xe] = (0, Xk.useState)(!0), ce = (0, Xk.useRef)(!1), [Ae, ye] … [truncated]
+       qe[0] === ae[0] && qe[1] === ae[1] && qe[2] === ae[2] || (be(ae), null !== fe && Ze({
+         ...fe,
+         position: we(fe.position, we(qe, ie(ae, -1)))
+       }));
+       const re = (0, Xk.useMemo)((() => function(kk) {
+           return [kk.max[0] - kk.min[0] + 1, kk.max[1] - kk.min[1] + 1, kk.max[2] - kk.min[2] + 1]
+         }(Dk)), [Dk]),
+         Me = (0, Xk.useMemo)((() => function(kk, ek) {
+           const Ck = [],
+             Xk = [];
+           for (const [Sk, Tk] of Object.entries(kk.frequencies)) {
+             const kk = Number(Sk);
+             for (const [Sk, wk] of Object.entries(Tk)) {
+ ... (343 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L49-L52` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L444) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L49-L52)

```diff
-               initialCode: fZ,
-               onSpend: () => {
-                 (0, NZ.navigatePreserveSearch)(sZ.m)
-               }
+               name: "eye"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L55` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L447) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L55)

```diff
-         }), (0, uZ.jsx)(pZ.PopupHost, {}), yZ.b]
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L59` → after: `L700-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L700-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/330.js#L700-L774) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/330.js#L59)

```diff
-   43275: () => {}
+   43094: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       f: () => Sk,
+       g: () => uk,
+       h: () => dk,
+       j: () => ik,
+       k: () => Qk,
+       n: () => Jk,
+       o: () => Vk,
+       r: () => Gk,
+       u: () => Yk
+     });
+     const Xk = Math.PI / 2 - .001,
+       Sk = .0066 * Math.PI / 180,
+       Tk = 2 * Math.PI,
+ ... (59 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   43387: (ZZ, fZ, QZ) => {
+   44712: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L6)

```diff
-       d: () => NZ
+       d: () => Xk,
+       h: () => Sk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L19` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L9-L35) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L19)

```diff
-     var aZ = QZ(7736);
-     const sZ = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function GZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.onsuccess = () => {
-           fZ(ZZ.result)
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }
-       }))
-     }
+     const Xk = "The world isn't loaded, so no blocks can be seen.",
+       Sk = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43340: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Rk,
+       g: () => Uk
+     });
+     var Xk = Ck(4222),
+       Sk = Ck(1994),
+       Tk = Ck(62),
+       wk = Ck(43343),
+       ik = Ck(4167),
+       Gk = Ck(1627),
+       Vk = Ck(2756),
+       Yk = Ck(2721),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L21-L32` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L37-L42) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L21-L32)

```diff
-     function pZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.oncomplete = () => {
-           fZ()
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }, ZZ.onabort = () => {
-           var fZ;
-           QZ(null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
+     function Rk() {
+       const {
+         t: kk
+       } = (0, uk.D)(), {
+         hideAds: ek
+       } = (0, xk.r)(["hideAds"]), [Ck, Qk] = (0, Tk.useState)(!1), [Rk, pk] = (0, Tk.useState)(null), [nk, fk] = (0, Tk.useState)(1), [Zk, ak] = (0, Tk.useState)(!1), [qk, bk] = (0, Tk.useState)(!1), rk = qk || ek, Mk = (0, Tk.useRef)(0), jk = (0, Tk.useRef)(!1), Lk = (0, Tk.useR … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L34-L36` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L44-L47) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L34-L36)

```diff
-     function yZ(ZZ) {
-       return IDBKeyRange.bound([ZZ], [ZZ, []])
-     }
+       function Dk() {
+         const kk = qk ? "Rested Speed" : null;
+         Vk.gameBridge.send("wakeUp", rk ? null !== Rk && void 0 !== Rk ? Rk : kk : null), hk.current = null, Qk(!1), pk(null), fk(1), ak(!1), bk(!1)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L38-L39` → after: `L49-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L49-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L49-L155) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L38-L39)

```diff
-     function rZ(ZZ, fZ) {
-       return IDBKeyRange.bound([ZZ, fZ], [ZZ, fZ, []])
+       function Ek() {
+         return !Zk && (Dk(), !0)
+       }
+       return (0, Sk.h)("PlayerPhysicsTypeUpdate", (kk => {
+         kk !== hk.current && (hk.current = kk, kk === wk.p.SLEEPING ? (Lk.current || (Mk.current = Vk.gameBridge.lookup("cameraZoom", null), Lk.current = !0), jk.current = !0, Vk.gameBridge.send("setCameraZoom", 3), Qk(!0), fk(function() {
+           for (const kk of Vk.gameBridge.lookup("blocksStandingOn", null)) {
+             if (Kk.c.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
+             if (Kk.c.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
+             if (Kk.c.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
+           }
+           return 1
+         }())) : (Lk.current = !1, Qk(!1), pk(null), fk(1)))
+       })), (0, Tk.useEffect)((() => () => {
+         (0, Gk.n)(Uk)
+       }), []), (0, Tk.useEffect)((() => {
+         Ck ? (0, Gk.o)(Uk) : ((0, Gk.n)(Uk), jk.current && (Vk.gameBridge.send("setCameraZoom", Mk.current), jk.current = !1))
+ ... (91 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L43-L46` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L192) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L43-L46)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L48-L53` → after: `L194-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L194-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L194-L200) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       update(kk, ek, Ck) {
+         const Xk = (0, Yk.h)(kk, ek.lookDeadzone);
+         if (Math.hypot(Xk.x, Xk.y) < .9 || Math.abs(Xk.x) < Math.abs(Xk.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ck);
+         const Sk = (Tk = ek.lookSensitivityX, Math.min(1, 100 / Tk));
+         var Tk;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ck - this.fullTiltSinceMs - 250 * Sk) / (200 * Sk)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L58` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L202-L203) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L55-L58)

```diff
-       putRecording(ZZ) {
-         this.write(["recordings"], (fZ => {
-           fZ.objectStore("recordings").put(ZZ)
-         }))
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L60-L65` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L205-L225) · [Before (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L60-L65)

```diff
-       putVideoSequence(ZZ, fZ, QZ) {
-         this.write(["recordings", "videoSequences"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("videoSequences").put({
-             recordingId: ZZ.recordingId,
-             segmentId: fZ,
-             sequence: QZ
+     }
+     const uk = (kk, ek, Ck, Xk, Sk) => {
+         let Tk = 1;
+         return "boost" === Ck.lookCurve ? Tk = kk.update(ek, Ck, Sk) : kk.reset(),
+           function(kk, ek) {
+             let {
+               yawBoost: Ck = 1,
+               aiming: Xk = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const Sk = (0, Yk.d)((0, Yk.h)(kk, ek.lookDeadzone), ek.lookCurve),
+               Tk = 220 * Math.PI / 180,
+               wk = Xk ? ek.aimLookSensitivity / 100 : 1,
+               ik = ek.lookSensitivityX / 100 * wk,
+               Gk = ek.lookSensitivityY / 100 * wk;
+             return {
+               yawRadPerSec: Sk.x * Tk * ik * Ck * (ek.invertLookX ? -1 : 1),
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L67-L74` → after: `L227-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L227-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L227-L310) · [Before (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L67-L74)

```diff
-         }))
-       }
-       appendVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks"], (QZ => {
-           QZ.objectStore("videoHeaders").put(ZZ);
-           const aZ = QZ.objectStore("videoChunks");
-           for (const ZZ of fZ) aZ.put(ZZ)
-         }))
+       },
+       Kk = (kk, ek) => ek ? {
+         move: kk.rightStick,
+         look: kk.leftStick
+       } : {
+         move: kk.leftStick,
+         look: kk.rightStick
+       };
+     var Qk = Ck(1627),
+       Jk = Ck(7246),
+       Pk = Ck(43340),
+       xk = Ck(2458),
+       ck = Ck(1502),
+       Ak = Ck(13077),
+       yk = Ck(13597),
+       Uk = Ck(13739);
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L76-L85` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L312-L313) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L76-L85)

```diff
-       putVideoProgress(ZZ, fZ) {
-         this.write(["videoProgress", "videoChunks"], (QZ => {
-           if (QZ.objectStore("videoProgress").put(ZZ), fZ > 0) {
-             const {
-               recordingId: aZ,
-               segmentId: sZ
-             } = ZZ;
-             QZ.objectStore("videoChunks").delete(IDBKeyRange.bound([aZ, sZ, 0], [aZ, sZ, fZ], !1, !0))
-           }
-         }))
+       update(kk, ek) {
+         return kk ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ek, ek - this.lostAtMs >= 250)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L87-L90` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L315-L316) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L87-L90)

```diff
-       removeVideoChunks(ZZ, fZ) {
-         this.write(["videoChunks"], (QZ => {
-           QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ))
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L92-L95` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L318-L321) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L92-L95)

```diff
-       removeVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (QZ => {
-           QZ.objectStore("videoHeaders").delete([ZZ, fZ]), QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ)), QZ.objectStore("videoSequences").delete([ZZ, fZ]), QZ.objectStore("videoProgress").delete([ZZ, fZ])
-         }))
+     }
+     class vk {
+       constructor(kk, ek) {
+         this.press = kk, this.release = ek, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L97-L100` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L323-L325) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L97-L100)

```diff
-       putTelemetry(ZZ) {
-         this.write(["telemetry"], (fZ => {
-           fZ.objectStore("telemetry").put(ZZ)
-         }))
+       update(kk, ek, Ck, Xk) {
+         if (kk && null === this.downAtMs) return this.downAtMs = Ck, this.latched = Xk, void(this.token = this.press(Xk));
+         null !== this.downAtMs && (this.latched ? kk && this.end() : !ek && Ck - this.downAtMs >= 40 && this.end())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L102-L105` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L327-L328) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L102-L105)

```diff
-       removeTelemetry(ZZ, fZ) {
-         this.write(["telemetry"], (QZ => {
-           QZ.objectStore("telemetry").delete([ZZ, fZ])
-         }))
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L107-L110` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L330-L331) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L107-L110)

```diff
-       putDom(ZZ) {
-         this.write(["dom"], (fZ => {
-           fZ.objectStore("dom").put(ZZ)
-         }))
+       unlatch() {
+         this.latched = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L112-L119` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L333-L334) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L112-L119)

```diff
-       queueDom(ZZ, fZ, QZ) {
-         this.write(["recordings", "dom", "domTail"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("dom").put(fZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-         }), (aZ => {
-           console.warn(`Session replay couldn't journal page recording chunk ${fZ.sequence}; a closing tab may lose it.`, aZ), this.write(["recordings", "domTail"], (aZ => {
-             aZ.objectStore("recordings").put(ZZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-           }))
-         }))
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L121-L124` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L336-L338) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L121-L124)

```diff
-       putDomTail(ZZ) {
-         this.tailRecordings.add(ZZ.recordingId), this.write(["domTail"], (fZ => {
-           fZ.objectStore("domTail").put(ZZ)
-         }))
+       end() {
+         const kk = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(kk)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L126-L129` → after: `L340-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L340-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L340-L430) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L126-L129)

```diff
-       removeDomTail(ZZ, fZ) {
-         this.write(["domTail"], (QZ => {
-           QZ.objectStore("domTail").delete(rZ(ZZ, fZ))
-         }))
+     }
+     const mk = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       Ok = kk => {
+         let ek = null;
+         const Ck = new Wk.b,
+           Xk = () => {
+             ek && (((kk, ek, Ck) => {
+               switch (Ck.kind) {
+                 case "reload":
+                   return void ek.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void ek.specialActionUp(Ck.action);
+                 case "customButton":
+ ... (75 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L131-L134` → after: `L432-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L432-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L432-L439) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L131-L134)

```diff
-       removeDom(ZZ, fZ) {
-         this.write(["dom"], (QZ => {
-           QZ.objectStore("dom").delete([ZZ, fZ])
-         }))
+     }
+     var Xe = Ck(13786),
+       Se = Ck(13656),
+       oe = Ck(13662),
+       Te = Ck(13670);
+     class we {
+       constructor(kk) {
+         this.bodies = kk, this.gesture = new Wk.b, this.zoomBodies = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L136-L139` → after: `L441-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L441-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L441-L445) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L136-L139)

```diff
-       putTimeline(ZZ) {
-         this.write(["timeline"], (fZ => {
-           fZ.objectStore("timeline").put(ZZ)
-         }))
+       update(kk, ek, Ck, Xk, Sk) {
+         if (!Sk) return this.release(), kk.wasPressed(ek);
+         if (null !== this.zoomBodies) return kk.isHeld(ek) || this.endZoom(), !1;
+         const Tk = this.gesture.update(kk.wasPressed(ek), kk.isHeld(ek), Ck, Xk);
+         return "hold" === Tk && kk.isHeld(ek) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Tk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L141-L145` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L447-L448) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L141-L145)

```diff
-       removeTimeline(ZZ, fZ) {
-         0 !== fZ.length && this.write(["timeline"], (QZ => {
-           const aZ = QZ.objectStore("timeline");
-           for (const sZ of fZ) aZ.delete([ZZ, sZ])
-         }))
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L147-L149` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L450-L452) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L147-L149)

```diff
-       async listRecordings() {
-         const ZZ = await this.open();
-         return await GZ(ZZ.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       endZoom() {
+         var kk;
+         null === (kk = this.zoomBodies) || void 0 === kk || kk.zoom(!1), this.zoomBodies = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L151-L155` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L454-L460) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L155)

```diff
-       async read(ZZ) {
-         const fZ = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           QZ = yZ(ZZ.recordingId),
-           aZ = ZZ => GZ(fZ.objectStore(ZZ).getAll(QZ)),
-           [sZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ] = await Promise.all([aZ("videoHeaders"), aZ("videoChunks"), aZ("videoSequences"), aZ("videoProgress"), aZ("telemetry"), aZ("dom"), aZ("domTail"), aZ("timeline")]);
+     }
+     var ie = Ck(13549),
+       Ge = Ck(13615);
+     const Ve = () => ie.c[(0, Vk.j)().tapHoldTime].wheelMs,
+       Ye = () => ((0, jk.c)(), (0, Ge.c)("controllerMenuKey")),
+       de = (kk, ek, Ck) => new vk((Ck => {
+         const Xk = kk.bodies();
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L157-L168` → after: `L462-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L462-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L462-L692) · [Before (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L157-L168)

```diff
-           recording: ZZ,
-           telemetry: gZ,
-           dom: IZ,
-           domTails: CZ,
-           timeline: KZ,
-           video: sZ.map((ZZ => {
-             var fZ, QZ, aZ;
-             return {
-               header: ZZ,
-               sequence: null !== (fZ = null === (QZ = rZ.find((fZ => fZ.segmentId === ZZ.segmentId))) || void 0 === QZ ? void 0 : QZ.sequence) && void 0 !== fZ ? fZ : null,
-               progress: null !== (aZ = NZ.find((fZ => fZ.segmentId === ZZ.segmentId))) && void 0 !== aZ ? aZ : null,
-               chunks: pZ.filter((fZ => fZ.segmentId === ZZ.segmentId))
+           bodies: Xk,
+           press: ek(Xk, Ck)
+         }
+       }), (kk => {
+         let {
+           bodies: ek,
+           press: Xk
+         } = kk;
+         Ck(ek, Xk)
+       })),
+       ue = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Ke = kk => {
+         const ek = {
+ ... (215 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L170` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L694-L696) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L170)

```diff
-           }))
+           })();
+         return () => {
+           Ue(), kk.uninstall(), (0, Xe.i)(!1), (0, Te.h)(!1), Sk.k.unsubscribe(wk), Sk.k.unsubscribe(Ik), Ze(), ae(), qe(), ak.uninstall()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L172-L194` → after: `L698-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L698-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L698-L813) · [Before (L172-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L172-L194)

```diff
-       }
-       async deleteRecording(ZZ) {
-         const fZ = (await this.open()).transaction([...sZ], "readwrite");
-         fZ.objectStore("recordings").delete(ZZ);
-         for (const QZ of sZ.slice(1)) fZ.objectStore(QZ).delete(yZ(ZZ));
-         await pZ(fZ)
-       }
-       async forgetSent(ZZ, fZ) {
-         const QZ = (await this.open()).transaction([...sZ], "readwrite"),
-           {
-             recordingId: aZ
-           } = ZZ;
-         QZ.objectStore("recordings").put(ZZ);
-         for (const sZ of fZ.videoSegmentIds) QZ.objectStore("videoHeaders").delete([aZ, sZ]), QZ.objectStore("videoChunks").delete(rZ(aZ, sZ)), QZ.objectStore("videoSequences").delete([aZ, sZ]), QZ.objectStore("videoProgress").delete([aZ, sZ]);
-         for (const sZ of fZ.telemetrySequences) QZ.objectStore("telemetry").delete([aZ, sZ]);
-         for (const sZ of fZ.domSequences) QZ.objectStore("dom").delete([aZ, sZ]);
- ... (7 more removed lines; see GitHub link above)
+       };
+     var Qe = Ck(44726),
+       Je = Ck(2792),
+       Pe = Ck(44626),
+       xe = Ck(8612),
+       ce = Ck(8602),
+       Ae = Ck(44631),
+       ye = Ck(42602),
+       Ue = Ck(8623),
+       Re = Ck(44717),
+       le = Ck(4737),
+       pe = Ck(4814);
+     const ne = kk => {
+         const ek = Ue.e.indexOf(kk);
+         if (ek < 0) throw new Error(`No core action "${kk}"`);
+         return ek
+ ... (100 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L196-L198` → after: `L815-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L815-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L815-L852) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L196-L198)

```diff
-         if (this.failed) return;
-         const aZ = aZ => {
-           try {
+         return {
+           bodies: () => kk,
+           look: We(),
+           move: (kk, Ck) => {
+             var Sk;
+             Xk();
+             const {
+               bits: Tk,
+               flips: wk
+             } = (kk => {
+               if (null === kk) return {
+                 bits: Pe.Bd.Peek,
+                 flips: 0
+               };
+               const ek = kk.sneakHeld ? Pe.Bd.SneakHeld : 0;
+               return "hold" === kk.mode ? {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L200-L203` → after: `L854-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L854-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L854-L889) · [Before (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L200-L203)

```diff
-             const GZ = aZ.transaction(ZZ, "readwrite");
-             fZ(GZ), null === (sZ = GZ.commit) || void 0 === sZ || sZ.call(GZ), pZ(GZ).catch(QZ)
-           } catch (GZ) {
-             QZ(GZ)
+             return !1 === (null === (kk = se()) || void 0 === kk ? void 0 : kk.localPlayerAlive())
+           },
+           isReplayMode: () => {
+             const kk = se();
+             return null !== kk && 0 !== (Ie(kk) & Pe.Id.Replay)
+           },
+           isFreeCameraOn: () => {
+             const kk = se();
+             return null !== kk && 0 !== (Ie(kk) & Pe.Id.FreeCam)
+           },
+           targetsBlock: () => te(se()),
+           selectedSlotEmpty: () => {
+             var kk;
+             return !(null !== (kk = se()) && void 0 !== kk && kk.items.held())
+           },
+           pickBlockAllowed: () => (0, Qe.g)((kk => Je.c.get(kk))) && !!Je.c.get("canPickBlocks"),
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L225-L248` → after: `L892-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L892-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L892-L924) · [Before (L225-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L225-L248)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((ZZ, fZ) => {
-           const QZ = indexedDB.open(aZ.i, 5);
-           QZ.onupgradeneeded = ZZ => {
-             const fZ = QZ.result;
-             ZZ.oldVersion < 1 && (fZ.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), fZ.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), fZ.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (8 more removed lines; see GitHub link above)
+       },
+       me = () => {
+         const kk = Ke(ve()),
+           ek = (() => {
+             let kk = null,
+               ek = !1,
+               Ck = !1;
+             return Gk.d.register({
+               name: "wheel",
+               isActive: () => null !== Zk(),
+               peek: () => {
+                 const kk = Zk();
+                 return kk && ak(kk) ? null : {
+                   over: "gameplay",
+                   stick: (0, Vk.j)().swapSticks ? "right" : "left"
+                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L250-L262` → after: `L926-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L926-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L926-L930) · [Before (L250-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L250-L262)

```diff
-           };
-           let sZ = !1;
-           QZ.onblocked = () => {
-             sZ = !0, fZ(new Error("An older tab holds the upload journal at an earlier version"))
-           }, QZ.onsuccess = () => {
-             sZ ? QZ.result.close() : (this.db = QZ.result, this.db.onversionchange = () => {
-               var ZZ;
-               this.dropTails(), null === (ZZ = this.db) || void 0 === ZZ || ZZ.close(), this.db = null, this.opening = null
-             }, ZZ(QZ.result))
-           }, QZ.onerror = () => {
-             fZ(QZ.error)
-           }
-         })), this.opening
+           })(),
+           Ck = null;
+         return () => {
+           kk(), ek(), null === Ck || void 0 === Ck || Ck()
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L266` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L933) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L266)

```diff
-   43347: (ZZ, fZ, QZ) => {
+   44703: (kk, ek, Ck) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L268-L270` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L935) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L268-L270)

```diff
-       c: () => rZ,
-       d: () => GZ,
-       f: () => yZ
+       d: () => Gk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L272-L273` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L937-L938) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L272-L273)

```diff
-     var aZ = QZ(43336);
-     const sZ = new TextEncoder;
+     var Xk = Ck(44712),
+       Sk = Ck(43151);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L275-L283` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L940-L943) · [Before (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L275-L283)

```diff
-     function GZ(ZZ, fZ) {
-       return new Blob([sZ.encode(`${JSON.stringify(ZZ)}\n`), fZ], {
-         type: "text/plain"
-       })
-     }
-     class pZ {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ZZ, this.relay = fZ, this.nowMs = QZ, this.refused = !1, this.skipUntilMs = 0
+     function Tk(kk) {
+       return {
+         current: () => kk,
+         watch: () => () => {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L285-L307` → after: `L945-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L945-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L945-L1181) · [Before (L285-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L285-L307)

```diff
-       async send(ZZ, fZ, QZ, sZ, pZ) {
-         if (this.goesDirect(fZ, QZ)) return null;
-         const yZ = GZ({
-             token: this.token,
-             contentType: QZ,
-             target: ZZ
-           }, fZ),
-           rZ = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: yZ,
-             signal: sZ
-           };
-         let NZ;
- ... (7 more removed lines; see GitHub link above)
+     }
+ 
+     function wk() {}
+     const ik = Object.freeze([0, 0, 0]),
+       Gk = {
+         states: {
+           health: Tk({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: Tk({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+ ... (221 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L326` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1198) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L326)

```diff
-       return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.relay) ? null : new pZ(ZZ.token, ZZ.relay)
+       Xk === kk && (Xk = null)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L328-L335` → after: `L1200-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1200-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1200-L1203) · [Before (L328-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L328-L335)

```diff
-     class rZ {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ZZ) {
-         let fZ = this.relays.get(ZZ.recordingId);
-         return void 0 === fZ && (fZ = yZ(ZZ.partJoiner), this.relays.set(ZZ.recordingId, fZ)), fZ
-       }
+ 
+     function wk() {
+       var kk;
+       null === (kk = Xk) || void 0 === kk || kk()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L338` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1206) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L338)

```diff
-   43360: (ZZ, fZ, QZ) => {
+   44638: (kk, ek, Ck) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L340` → after: `L1208-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1208-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1208-L1223) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L340)

```diff
-       d: () => vZ,
+       A: () => nk,
+       C: () => lk,
+       E: () => qk,
+       G: () => yk,
+       H: () => Uk,
+       K: () => Pk,
+       M: () => fk,
+       P: () => rk,
+       Q: () => Qk,
+       S: () => hk,
+       U: () => ck,
+       X: () => xk,
+       Y: () => Ak,
+       Z: () => Rk,
+       c: () => Sk,
+       g: () => jk,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L342` → after: `L1225-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1225-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1225-L1232) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L342)

```diff
-       i: () => rZ
+       j: () => bk,
+       l: () => Kk,
+       n: () => Jk,
+       p: () => ak,
+       r: () => zk,
+       v: () => pk,
+       y: () => Lk,
+       z: () => Zk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L344-L347` → after: `L1234-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1234-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1234-L1265) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L344-L347)

```diff
-     var aZ = QZ(43336),
-       sZ = QZ(1532),
-       GZ = QZ(43354);
-     const pZ = 1024;
+     var Xk = Ck(4130);
+     const Sk = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L349-L350` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1267-L1268) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L349-L350)

```diff
-     function yZ(ZZ) {
-       return 6e4 + Math.ceil(ZZ / 16384 * 1e3)
+     function Tk(kk, ek) {
+       return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => ek(kk))) : kk : Array.from(kk, (kk => ek(kk)))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L353-L361` → after: `L1271-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1271-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1271-L1275) · [Before (L353-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L353-L361)

```diff
-     function rZ(ZZ, fZ, QZ) {
-       const sZ = new FormData;
-       let GZ = fZ.byteLength + pZ;
-       for (const [pZ, yZ] of Object.entries(ZZ.fields)) sZ.append(pZ, yZ), GZ += (0, aZ.f)(pZ) + (0, aZ.f)(yZ);
-       return sZ.append("file", new Blob([fZ], {
-         type: QZ
-       })), {
-         form: sZ,
-         byteLength: GZ
+     function wk(kk) {
+       if ("string" !== typeof kk) return kk;
+       for (let ek = 0; ek < kk.length; ek++) {
+         const Ck = kk.charCodeAt(ek);
+         if (Ck >= 55296 && Ck <= 57343) return Gk.decode(ik.encode(kk))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L365-L366` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1282-L1283) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L365-L366)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       return new GZ.c(`Segment ${ZZ} failed with ${fZ}${null===QZ?"":` (${QZ})`}`, fZ, QZ)
+     function Vk(kk) {
+       return kk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L370` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1288) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L370)

```diff
-       if (ZZ < 200 || ZZ > 299) throw NZ("POST", ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.zi)]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L373-L385` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1291-L1292) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L373-L385)

```diff
-     function IZ(ZZ, fZ) {
-       if ((ZZ < 200 || ZZ > 299) && (!fZ || 412 !== ZZ)) throw NZ("PUT", ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function CZ(ZZ) {
-       var fZ, QZ;
-       if (ZZ.ok) return null;
-       let aZ;
-       try {
-         aZ = await ZZ.text()
-       } catch (sZ) {
-         return console.warn("Session replay couldn't read storage's error answer", sZ), null
-       }
-       return null !== (fZ = null === (QZ = /<Code>([^<]+)<\/Code>/.exec(aZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
+     function uk(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [Tk(kk.CT, Vk), Tk(kk.bi, Vk)]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L387-L455` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1294-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1294-L1297) · [Before (L387-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L387-L455)

```diff
-     class KZ {
-       constructor(ZZ) {
-         var fZ;
-         let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ZZ, this.deadline = void 0, this.relay = void 0, this.deadline = QZ.deadline, this.relay = null !== (fZ = QZ.relay) && void 0 !== fZ ? fZ : null
-       }
-       requestPutUrl(ZZ) {
-         return this.presign(ZZ)
-       }
-       requestPostTargets(ZZ) {
-         return this.presign(ZZ)
-       }
-       async presign(ZZ) {
-         const fZ = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Kk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Qw), wk(ek.Jw)];
+       var ek
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L457-L480` → after: `L1299-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1299-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1299-L1302) · [Before (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L457-L480)

```diff
-     class vZ {
-       async requestPutUrl(ZZ) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(ZZ) {
-         return {
-           targets: Array.from({
-             length: ZZ.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Qk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.id, ek.accepted];
+       var ek
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L490-L491` → after: `L1305-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1305-L1307) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L490-L491)

```diff
-     function GZ() {
-       return sZ()('(()=>{var ZZ={16:(ZZ,fZ,QZ)=>{function aZ(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sZ(ZZ){return ZZ instanceof Uint8Array&&(!aZ()||!Buffer.isBuffer(ZZ))}function GZ(ZZ){return ZZ  … [truncated]
+     function Jk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.VX, wk(ek.YX), ek.dX, wk(ek.QX), ek.cX, ek.AX, ek.sG, wk(ek.IG), wk(ek.tG)];
+       var ek
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L493-L565` → after: `L1309-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1309-L1312) · [Before (L493-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L493-L565)

```diff
-     class pZ {
-       constructor() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ZZ, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(ZZ) {
-         return new Promise(((fZ, QZ) => {
-           var aZ;
-           const sZ = null !== (aZ = this.worker) && void 0 !== aZ ? aZ : this.start();
-           if (null === sZ) return void QZ(this.failure);
-           const GZ = this.nextId++;
-           this.waiting.set(GZ, {
-             resolve: fZ,
-             reject: QZ
-           });
-           const pZ = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function Pk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.Di, Vk), ek.Ei];
+       var ek
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L575-L579` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1316-L1317) · [Before (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L575-L579)

```diff
-       const fZ = (new TextEncoder).encode(ZZ);
-       return {
-         bytes: (0, aZ.c)(fZ),
-         inflatedBytes: fZ.byteLength
-       }
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.xw, (kk => wk(kk))), wk(ek.Aw), ek.yw];
+       var ek
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L589-L592` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1320-L1322) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L589-L592)

```diff
-     function GZ() {
-       const ZZ = performance.now(),
-         fZ = Date.now();
-       return Math.abs(fZ - (ZZ + sZ)) > aZ && (sZ = fZ - ZZ), ZZ + sZ
+     function ck(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.TG, Vk), wk(ek.wG), wk(ek.iG), ek.GG];
+       var ek
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L603-L612` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1325-L1327) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L603-L612)

```diff
-     function pZ() {
-       return {
-         segmentUploadUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.k}`,
-         manifestUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.i}`,
-         timeline: {
-           url: `${GZ.clientSideServerUrls.indexUrl}${sZ.m}`,
-           maxEvents: sZ.g,
-           maxBodyBytes: sZ.d
-         }
-       }
+     function Ak(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.CS), wk(ek.XS)];
+       var ek
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L625` → after: `L1331-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1331-L1332) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L625)

```diff
-       return (new TextEncoder).encode(ZZ).byteLength
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.QG)];
+       var ek
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L627-L671` → after: `L1334-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1334-L1336) · [Before (L627-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L627-L671)

```diff
-     const pZ = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ZZ, fZ, QZ, sZ, GZ) {
-         if (this.inFlightBytes + QZ > 49152) return await fetch(ZZ, fZ);
-         this.inFlightBytes += QZ, this.countLabel(sZ, 1), null === GZ || void 0 === GZ || GZ(!0);
-         const pZ = () => {
-           this.inFlightBytes -= QZ, this.countLabel(sZ, -1)
-         };
-         let yZ;
-         try {
-           yZ = await fetch(ZZ, {
-             ...fZ,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Uk(kk) {
+       return wk(kk)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L673-L699` → after: `L1338-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1338-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1338-L1406) · [Before (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L673-L699)

```diff
-   },
-   43338: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43336),
-       sZ = QZ(1532);
-     const GZ = 6e4;
-     async function pZ(ZZ, fZ) {
-       const QZ = JSON.stringify(fZ);
-       try {
-         const fZ = await aZ.e.fetch(ZZ, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Rk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Wi), wk(ek.Hi), wk(ek.policy), wk(ek.zi), Tk(ek.mi, (kk => wk(kk)))];
+       var ek
+     }
+ 
+     function lk(kk) {
+       return dk(kk)
+     }
+ 
+     function pk(kk) {
+       return dk(kk)
+     }
+ 
+     function nk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Pw)];
+ ... (53 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L702` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1409) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L702)

```diff
-   43344: (ZZ, fZ, QZ) => {
+   44726: (kk, ek, Ck) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L707-L710` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1414) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L707-L710)

```diff
-     var aZ = QZ(43336);
-     const sZ = 16384,
-       GZ = 100,
-       pZ = (0, aZ.f)(',"domSegments":[]');
+     const Xk = ["creative", "useCreativeInventory"];
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L712-L745` → after: `L1416-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1416-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1416-L1422) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L712-L745)

```diff
-     function yZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ;
-       const {
-         domSegments: yZ,
-         ...rZ
-       } = ZZ.manifest, NZ = () => ({
-         ...ZZ,
-         manifest: {
-           ...rZ,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), gZ = (0, aZ.f)(JSON.stringify(NZ())), IZ = [];
-       let CZ = {
- ... (18 more removed lines; see GitHub link above)
+     function Sk(kk) {
+       return Boolean(kk("creative")) || Boolean(kk("useCreativeInventory"))
+     }
+   },
+   43355: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return kk.includes("Leaf Bed")
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L749-L773` → after: `L1426-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1426-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1426-L1434) · [Before (L749-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L749-L773)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
-       return yZ(ZZ, function(ZZ) {
-         var fZ;
-         return [...ZZ.creatorGrants.map((ZZ => ({
-           list: "creatorGrants",
-           value: ZZ
-         }))), ...ZZ.manifest.games.map((ZZ => ({
-           list: "games",
-           value: ZZ
-         }))), ...ZZ.manifest.videoSegments.map((ZZ => ({
-           list: "videoSegments",
-           value: ZZ
-         }))), ...ZZ.manifest.telemetrySegments.map((ZZ => ({
-           list: "telemetrySegments",
-           value: ZZ
-         }))), ...(null !== (fZ = ZZ.manifest.domSegments) && void 0 !== fZ ? fZ : []).map((ZZ => ({
- ... (9 more removed lines; see GitHub link above)
+       return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
+     }
+ 
+     function Tk(kk) {
+       return kk.includes(" Strongbed")
+     }
+ 
+     function wk(kk) {
+       return Xk(kk) || Sk(kk) || Tk(kk)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L776` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1443) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L776)

```diff
-   43354: (ZZ, fZ, QZ) => {
+   43349: (kk, ek, Ck) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L780-L784` → after: `L1447-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1447-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1447-L1482) · [Before (L780-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L780-L784)

```diff
-     class aZ extends Error {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ZZ), this.status = fZ, this.storageCode = QZ
-       }
+     var Xk = Ck(43355),
+       Sk = Ck(10567);
+     let Tk = null;
+ 
+     function wk() {
+       if (null !== Tk) return Tk;
+       const kk = [],
+         ek = [],
+         Ck = [],
+         wk = [];
+       for (const Tk of Object.keys(Sk.n))(0, Xk.g)(Tk) ? kk.push(Tk) : (0, Xk.j)(Tk) && ek.push(Tk), (0, Xk.i)(Tk) && Ck.push(Tk), (Tk.includes(" Bed Head") || Tk.includes(" Strongbed Head")) && wk.push(Tk);
+       return Tk = {
+         leafBeds: kk,
+         woolBeds: ek,
+         strongBeds: Ck,
+         beds: [...kk, ...ek, ...Ck],
+ ... (20 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L787` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1485) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L787)

```diff
-   43329: (ZZ, fZ, QZ) => {
+   43343: (kk, ek, Ck) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L790-L791` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1488) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L790-L791)

```diff
-       g: () => GZ,
-       h: () => pZ,
+       f: () => Sk,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L793` → after: `L1490-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1490-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1490-L1493) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L793)

```diff
-       m: () => aZ
+       l: () => Tk,
+       m: () => Vk,
+       p: () => Xk,
+       t: () => ik
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L795-L821` → after: `L1495-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1495-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/331.js#L1495-L1516) · [Before (L795-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/331.js#L795-L821)

```diff
-     const aZ = "/index/replay/timeline",
-       sZ = 102400,
-       GZ = 100,
-       pZ = 64,
-       yZ = 32768
-   },
-   43323: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
-       g: () => rZ,
-       i: () => sZ,
-       j: () => GZ,
-       k: () => aZ,
-       l: () => pZ
-     });
-     const aZ = "/index/replay/segment-upload-url",
- ... (11 more removed lines; see GitHub link above)
+     let Xk = function(kk) {
+         return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
+       }({}),
+       Sk = function(kk) {
+         return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
+       }({}),
+       Tk = function(kk) {
+         return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
+       }({}),
+       wk = function(kk) {
+         return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", k … [truncated]
+       }({}),
+       ik = function(kk) {
+         return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
+       }({}),
+       Gk = function(kk) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L4)

```diff
-   44519: (ZZ, fZ, QZ) => {
+   43370: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L6-L7)

```diff
-       e: () => aZ,
-       g: () => sZ
+       d: () => QX,
+       ungzip: () => KX
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L83-L89` → after: `L11-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L11-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L11-L37) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L83-L89)

```diff
-       let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ZZ !== LZ) {
-         LZ = ZZ;
-         for (const ZZ of [...MZ]) ZZ(LZ);
-         fZ && Qf()
-       }
-     }
+       let ek = kk.length;
+       for (; --ek >= 0;) kk[ek] = 0
+     }
+     const Sk = 256,
+       Tk = 286,
+       wk = 30,
+       ik = 15,
+       Gk = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
+       Vk = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
+       Yk = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
+       dk = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       uk = new Array(576);
+     Xk(uk);
+     const Kk = new Array(60);
+     Xk(Kk);
+     const Qk = new Array(512);
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L91-L93` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L39-L220) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L91-L93)

```diff
-     function HZ(ZZ) {
-       return MZ.add(ZZ), () => {
-         MZ.delete(ZZ)
+     function Rk(kk, ek) {
+       this.dyn_tree = kk, this.max_code = 0, this.stat_desc = ek
+     }
+     Xk(xk);
+     const lk = kk => kk < 256 ? Qk[kk] : Qk[256 + (kk >>> 7)],
+       pk = (kk, ek) => {
+         kk.pending_buf[kk.pending++] = 255 & ek, kk.pending_buf[kk.pending++] = ek >>> 8 & 255
+       },
+       nk = (kk, ek, Ck) => {
+         kk.bi_valid > 16 - Ck ? (kk.bi_buf |= ek << kk.bi_valid & 65535, pk(kk, kk.bi_buf), kk.bi_buf = ek >> 16 - kk.bi_valid, kk.bi_valid += Ck - 16) : (kk.bi_buf |= ek << kk.bi_valid & 65535, kk.bi_valid += Ck)
+       },
+       fk = (kk, ek, Ck) => {
+         nk(kk, Ck[2 * ek], Ck[2 * ek + 1])
+       },
+       Zk = (kk, ek) => {
+         let Ck = 0;
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L95-L107` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L222-L229) · [Before (L95-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L95-L107)

```diff
-     }
- 
-     function PZ() {
-       (0, rZ.e)(yZ.B.Menu, (0, pZ.v)() ? 0 : yZ.B.Menu)
-     }
- 
-     function UZ() {
-       cZ = !1, bZ = 0, PZ(), Qf()
-     }
- 
-     function kZ(ZZ) {
-       return eZ.add(ZZ), () => {
-         eZ.delete(ZZ)
+       return Sk | Tk << 16
+     };
+     const Wk = new Uint32Array((() => {
+       let kk, ek = [];
+       for (var Ck = 0; Ck < 256; Ck++) {
+         kk = Ck;
+         for (var Xk = 0; Xk < 8; Xk++) kk = 1 & kk ? 3988292384 ^ kk >>> 1 : kk >>> 1;
+         ek[Ck] = kk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L122-L224` → after: `L232-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L232-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L232-L308) · [Before (L122-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L122-L224)

```diff
-     }
- 
-     function OZ() {
-       nZ = !0
-     }
- 
-     function FZ() {
-       nZ = !1, JZ.start()
-     }
- 
-     function TZ() {
-       document.fullscreenElement ? (cZ = !1, Qf()) : nZ = !1
-     }
- 
-     function RZ() {
-       nZ = !1, JZ.cancel()
- ... (87 more removed lines; see GitHub link above)
+     })());
+     var Hk = (kk, ek, Ck, Xk) => {
+         const Sk = Wk,
+           Tk = Xk + Ck;
+         kk ^= -1;
+         for (let wk = Xk; wk < Tk; wk++) kk = kk >>> 8 ^ Sk[255 & (kk ^ ek[wk])];
+         return ~kk
+       },
+       vk = {
+         2: "need dictionary",
+         1: "stream end",
+         0: "",
+         "-1": "file error",
+         "-2": "stream error",
+         "-3": "data error",
+         "-4": "insufficient memory",
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L226-L264` → after: `L310-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L310-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L310-L427) · [Before (L226-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L226-L264)

```diff
-     let GZ = null,
-       pZ = null,
-       yZ = null,
-       rZ = sZ;
- 
-     function NZ(ZZ) {
-       GZ = ZZ
-     }
- 
-     function gZ() {
-       return GZ
-     }
- 
-     function IZ(ZZ) {
-       pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
-     }
- ... (23 more removed lines; see GitHub link above)
+     let ne = (kk, ek, Ck) => (ek << kk.hash_shift ^ Ck) & kk.hash_mask;
+     const fe = kk => {
+         const ek = kk.state;
+         let Ck = ek.pending;
+         Ck > kk.avail_out && (Ck = kk.avail_out), 0 !== Ck && (kk.output.set(ek.pending_buf.subarray(ek.pending_out, ek.pending_out + Ck), kk.next_out), kk.next_out += Ck, ek.pending_out += Ck, kk.total_out += Ck, kk.avail_out -= Ck, ek.pending -= Ck, 0 === ek.pending && (ek.pend … [truncated]
+       },
+       Ze = (kk, ek) => {
+         Nk(kk, kk.block_start >= 0 ? kk.block_start : -1, kk.strstart - kk.block_start, ek), kk.block_start = kk.strstart, fe(kk.strm)
+       },
+       ae = (kk, ek) => {
+         kk.pending_buf[kk.pending++] = ek
+       },
+       qe = (kk, ek) => {
+         kk.pending_buf[kk.pending++] = ek >>> 8 & 255, kk.pending_buf[kk.pending++] = 255 & ek
+       },
+       be = (kk, ek, Ck, Xk) => {
+ ... (102 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L266` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L429-L430) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L266)

```diff
-     }
+       return kk.insert = 0, ek === Xe ? (Ze(kk, !0), 0 === kk.strm.avail_out ? 3 : 4) : (kk.strstart > kk.block_start && (Ze(kk, !1), kk.strm.avail_out), 1)
+     })), new ze(4, 4, 8, 4, je), new ze(4, 5, 16, 8, je), new ze(4, 6, 32, 32, je), new ze(4, 4, 16, 16, Le), new ze(8, 16, 32, 32, Le), new ze(8, 16, 128, 128, Le), new ze(8, 32, 128, 256, Le), new ze(32, 128, 258, 1024, Le), new ze(32, 258, 258, 4096, Le)];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L269-L278` → after: `L433-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L433-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L433-L654) · [Before (L269-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L269-L278)

```diff
-       var ZZ, fZ;
-       return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
-     }
-   },
-   44516: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => rZ
-     });
-     var aZ = QZ(44519),
-       sZ = QZ(42990);
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Pe, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
+     }
+     const Ee = kk => {
+         if (!kk || !kk.state) return Re(kk, we);
+         kk.total_in = kk.total_out = 0, kk.data_type = Je;
+         const ek = kk.state;
+         return ek.pending = 0, ek.pending_out = 0, ek.wrap < 0 && (ek.wrap = -ek.wrap), ek.status = ek.wrap ? 42 : ye, kk.adler = 2 === ek.wrap ? 0 : 1, ek.last_flush = ke, Ok(ek), oe
+       },
+       se = kk => {
+         const ek = Ee(kk);
+         var Ck;
+         return ek === oe && ((Ck = kk.state).window_size = 2 * Ck.w_size, pe(Ck.head), Ck.max_lazy_match = he[Ck.level].max_lazy, Ck.good_match = he[Ck.level].good_length, Ck.nice_match = he[Ck.level].nice_length, Ck.max_chain_length = he[Ck.level].max_chain, Ck.strstart = 0, Ck. … [truncated]
+       },
+       Ie = (kk, ek, Ck, Xk, Sk, Tk) => {
+         if (!kk) return we;
+         let wk = 1;
+ ... (206 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L281-L283` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L657-L672) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L281-L283)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
+       this.options = He({
+         level: wC,
+         method: GC,
+         Jd: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: iC
+       }, kk || {});
+       let ek = this.options;
+       ek.raw && ek.windowBits > 0 ? ek.windowBits = -ek.windowBits : ek.gzip && ek.windowBits > 0 && ek.windowBits < 16 && (ek.windowBits += 16), this.err = 0, this.Qw = "", this.ended = !1, this.chunks = [], this.strm = new Fe, this.strm.avail_out = 0;
+       let Ck = te.deflateInit2(this.strm, ek.level, ek.method, ek.windowBits, ek.memLevel, ek.strategy);
+       if (Ck !== oC) throw new Error(vk[Ck]);
+       if (ek.header && te.deflateSetHeader(this.strm, ek.header), ek.dictionary) {
+         let kk;
+         if (kk = "string" === typeof ek.dictionary ? ge(ek.dictionary) : "[object ArrayBuffer]" === kC.call(ek.dictionary) ? new Uint8Array(ek.dictionary) : ek.dictionary, Ck = te.deflateSetDictionary(this.strm, kk), Ck !== oC) throw new Error(vk[Ck]);
+         this._dict_set = !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L287-L418` → after: `L676-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L676-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L676-L790) · [Before (L287-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L287-L418)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (116 more removed lines; see GitHub link above)
+     function YC(kk, ek) {
+       const Ck = new VC(ek);
+       if (Ck.push(kk, !0), Ck.err) throw Ck.Qw || vk[Ck.err];
+       return Ck.result
+     }
+     VC.prototype.push = function(kk, ek) {
+       const Ck = this.strm,
+         Xk = this.options.Jd;
+       let Sk, Tk;
+       if (this.ended) return !1;
+       for (Tk = ek === ~~ek ? ek : !0 === ek ? SC : eC, "string" === typeof kk ? Ck.input = ge(kk) : "[object ArrayBuffer]" === kC.call(kk) ? Ck.input = new Uint8Array(kk) : Ck.input = kk, Ck.next_in = 0, Ck.avail_in = Ck.input.length;;)
+         if (0 === Ck.avail_out && (Ck.output = new Uint8Array(Xk), Ck.next_out = 0, Ck.avail_out = Xk), (Tk === CC || Tk === XC) && Ck.avail_out <= 6) this.onData(Ck.output.subarray(0, Ck.next_out)), Ck.avail_out = 0;
+         else {
+           if (Sk = te.deflate(Ck, Tk), Sk === TC) return Ck.next_out > 0 && this.onData(Ck.output.subarray(0, Ck.next_out)), Sk = te.deflateEnd(this.strm), this.onEnd(Sk), this.ended = !0, Sk === oC;
+           if (0 !== Ck.avail_out) {
+             if (Tk > 0 && Ck.next_out > 0) this.onData(Ck.output.subarray(0, Ck.next_out)), Ck.avail_out = 0;
+ ... (99 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L420-L521` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L792) · [Before (L420-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L420-L521)

```diff
-         },
-         commands: {
-           selectHotbarSlot: pZ,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: pZ,
-           setInventoryOpen: pZ,
-           changeIronChestPasskey: pZ,
-           dragReplayCamera: pZ,
-           applyTemporaryThirdPerson: pZ,
-           holdEmoteWheel: pZ,
-           recordFlyingMiddleText: pZ,
-           focusCrafting: pZ,
-           craftRecipe: () => ({
- ... (86 more removed lines; see GitHub link above)
+           break
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L523-L583` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L794-L795) · [Before (L523-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L523-L583)

```diff
-       }
-   },
-   44466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $: () => oZ,
-       C: () => LZ,
-       D: () => WZ,
-       H: () => bZ,
-       J: () => MZ,
-       K: () => nZ,
-       L: () => JZ,
-       N: () => qZ,
-       R: () => SZ,
-       U: () => dZ,
-       V: () => vZ,
-       X: () => PZ,
- ... (45 more removed lines; see GitHub link above)
+       } while (Ck < Xk && Sk < wk);
+       yk = Kk >> 3, Ck -= yk, Kk -= yk << 3, uk &= (1 << Kk) - 1, kk.next_in = Ck, kk.next_out = Sk, kk.avail_in = Ck < Xk ? Xk - Ck + 5 : 5 - (Ck - Xk), kk.avail_out = Sk < wk ? wk - Sk + 257 : 257 - (Sk - wk), fk.hold = uk, fk.bits = Kk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L585-L594` → after: `L797-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L797-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L797-L845) · [Before (L585-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L585-L594)

```diff
- 
-     function GZ(ZZ, fZ) {
-       return !ArrayBuffer.isView(ZZ) || ZZ instanceof DataView ? Array.isArray(ZZ) ? ZZ.map((ZZ => fZ(ZZ))) : ZZ : Array.from(ZZ, (ZZ => fZ(ZZ)))
-     }
- 
-     function pZ(ZZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       for (let fZ = 0; fZ < ZZ.length; fZ++) {
-         const QZ = ZZ.charCodeAt(fZ);
-         if (QZ >= 55296 && QZ <= 57343) return rZ.decode(yZ.encode(ZZ))
+     const KC = 15,
+       QC = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
+       JC = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
+       PC = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
+       xC = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
+     var cC = (kk, ek, Ck, Xk, Sk, Tk, wk, ik) => {
+       const Gk = ik.bits;
+       let Vk, Yk, dk, uk, Kk, Qk, Jk = 0,
+         Pk = 0,
+         xk = 0,
+         ck = 0,
+         Ak = 0,
+         yk = 0,
+         Uk = 0,
+         Rk = 0,
+         lk = 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L596-L711` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L847-L861) · [Before (L596-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L596-L711)

```diff
-       return ZZ
-     }
-     const yZ = new TextEncoder,
-       rZ = new TextDecoder;
- 
-     function NZ(ZZ) {
-       return ZZ
-     }
-     let gZ;
- 
-     function IZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [pZ(ZZ.policy), pZ(ZZ.Fp)]
-     }
- 
-     function CZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [GZ(ZZ.Ds, NZ), GZ(ZZ.ty, NZ)]
- ... (100 more removed lines; see GitHub link above)
+       return 0 !== pk && (Sk[Kk + pk] = Jk - Uk << 24 | 64 << 16), ik.bits = Ak, 0
+     };
+     const {
+       Z_FINISH: AC,
+       Z_BLOCK: yC,
+       Z_TREES: UC,
+       Z_OK: RC,
+       Z_STREAM_END: lC,
+       Z_NEED_DICT: pC,
+       Z_STREAM_ERROR: nC,
+       Z_DATA_ERROR: fC,
+       Z_MEM_ERROR: ZC,
+       Z_BUF_ERROR: aC,
+       Z_DEFLATED: qC
+     } = mk, bC = 12, rC = 30, MC = kk => (kk >>> 24 & 255) + (kk >>> 8 & 65280) + ((65280 & kk) << 8) + ((255 & kk) << 24);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L713-L716` → after: `L863-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L863-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L863-L1324) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L713-L716)

```diff
-     function iZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
-       var fZ
-     }
+     function jC() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     }
+     const LC = kk => {
+         if (!kk || !kk.state) return nC;
+         const ek = kk.state;
+         return kk.total_in = kk.total_out = ek.total = 0, kk.Qw = "", ek.wrap && (kk.adler = 1 & ek.wrap), ek.mode = 1, ek.last = 0, ek.havedict = 0, ek.dmax = 32768, ek.head = null, ek.hold = 0, ek.bits = 0, ek.lencode = ek.lendyn = new Int32Array(852), ek.distcode = ek.distdyn  … [truncated]
+       },
+       zC = kk => {
+         if (!kk || !kk.state) return nC;
+         const ek = kk.state;
+         return ek.wsize = 0, ek.whave = 0, ek.wnext = 0, LC(kk)
+       },
+       hC = (kk, ek) => {
+         let Ck;
+         if (!kk || !kk.state) return nC;
+ ... (446 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L719-L720` → after: `L1327-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1327-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L1327-L1336) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L719-L720)

```diff
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
-       var fZ
+       this.options = He({
+         Jd: 65536,
+         windowBits: 15,
+         to: ""
+       }, kk || {});
+       const ek = this.options;
+       ek.raw && ek.windowBits >= 0 && ek.windowBits < 16 && (ek.windowBits = -ek.windowBits, 0 === ek.windowBits && (ek.windowBits = -15)), !(ek.windowBits >= 0 && ek.windowBits < 16) || kk && kk.windowBits || (ek.windowBits += 32), ek.windowBits > 15 && ek.windowBits < 48 && 0 = … [truncated]
+       let Ck = HC.inflateInit2(this.strm, ek.windowBits);
+       if (Ck !== NC) throw new Error(vk[Ck]);
+       if (this.header = new vC, HC.inflateGetHeader(this.strm, this.header), ek.dictionary && ("string" === typeof ek.dictionary ? ek.dictionary = ge(ek.dictionary) : "[object ArrayBuffer]" === mC.call(ek.dictionary) && (ek.dictionary = new Uint8Array(ek.dictionary)), ek.raw && ( … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L723-L726` → after: `L1339-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1339-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/332.js#L1339-L1408) · [Before (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/332.js#L723-L726)

```diff
-     function PZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.fI, fZ.QI, fZ.aI];
-       var fZ
-     }
+     function SX(kk, ek) {
+       const Ck = new XX(ek);
+       if (Ck.push(kk), Ck.err) throw Ck.Qw || vk[Ck.err];
+       return Ck.result
+     }
+     XX.prototype.push = function(kk, ek) {
+       const Ck = this.strm,
+         Xk = this.options.Jd,
+         Sk = this.options.dictionary;
+       let Tk, wk, ik;
+       if (this.ended) return !1;
+       for (wk = ek === ~~ek ? ek : !0 === ek ? gC : OC, "[object ArrayBuffer]" === mC.call(kk) ? Ck.input = new Uint8Array(kk) : Ck.input = kk, Ck.next_in = 0, Ck.avail_in = Ck.input.length;;) {
+         for (0 === Ck.avail_out && (Ck.output = new Uint8Array(Xk), Ck.next_out = 0, Ck.avail_out = Xk), Tk = HC.inflate(Ck, wk), Tk === FC && Sk && (Tk = HC.inflateSetDictionary(Ck, Sk), Tk === NC ? Tk = HC.inflate(Ck, wk) : Tk === eX && (Tk = FC)); Ck.avail_in > 0 && Tk === BC  … [truncated]
+         switch (Tk) {
+           case kX:
+           case eX:
+ ... (54 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L7)

```diff
-   43398: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => JN,
-       g: () => mK
+   43435: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => Pk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L9-L1340` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L16) · [Before (L9-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L9-L1340)

```diff
-     const aZ = "0.9.4",
-       sZ = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: aZ
-       };
-     var GZ = sZ;
-     const pZ = "$early_access_features",
-       yZ = "$active_feature_flags",
-       rZ = "$feature_flag_details",
-       NZ = "$feature_flag_errors",
-       gZ = "$feature_flag_evaluated_at",
-       IZ = "$feature_flag_request_id",
-       CZ = "$minimal_flag_called_events",
-       KZ = "$enabled_feature_flags",
- ... (1316 more removed lines; see GitHub link above)
+     Ck(43431);
+     var Xk = Ck(62),
+       Sk = Ck(2112),
+       Tk = Ck(1510),
+       wk = Ck(1874),
+       ik = Ck(1502),
+       Gk = Ck(7951),
+       Vk = Ck(2079),
+       Yk = Ck(1579);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1549-L2391` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L21) · [Before (L1549-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L1549-L2391)

```diff
-       const vZ = null === CZ ? IZ.value : `${IZ.value}?${CZ.value}`;
-       vZ !== GZ.hash.slice(1) && (GZ.hash = vZ, NZ = !0);
-       const uZ = yZ ? null != CZ ? CZ : IZ : gZ;
-       return (NZ ? Kp(GZ.toString()) : aZ) + (uZ.lastFieldSensitive ? "" : sZ)
-     }
- 
-     function Cp(ZZ, fZ) {
-       return ZZ.replace(VG, (QZ => function(ZZ, fZ) {
-         const QZ = function(ZZ) {
-           if (!ZZ.includes("://")) return [];
-           const fZ = [...ZZ.matchAll(TG)].map((ZZ => ZZ.index)),
-             QZ = [],
-             aZ = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (827 more removed lines; see GitHub link above)
+       void 0 === dk && (dk = null !== (kk = window.bloxdGiftCardCode) && void 0 !== kk ? kk : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L3651-L3774` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L26) · [Before (L3651-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L3651-L3774)

```diff
-       try {
-         return Intl.DateTimeFormat().resolvedOptions().timeZone
-       } catch (aZ) {
-         return
-       }
-     }
-     const kr = () => {
-         try {
-           return "u" > typeof window && !1 !== window.navigator.onLine
-         } catch (aZ) {
-           return !1
-         }
-       },
-       Vr = (ZZ, fZ) => ZZ >= fZ && kr(),
-       Dr = (ZZ, fZ, QZ, aZ) => {
-         if (0 === ZZ) {
- ... (108 more removed lines; see GitHub link above)
+       dk = null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L3802-L5921` → after: `L33-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L33-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L33-L55) · [Before (L3802-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L3802-L5921)

```diff
-         r: aZ,
-         u: sZ
-       } = ZZ, GZ = fZ ? Cs(sZ) : sZ, pZ = {
-         $referrer: aZ,
-         $referring_domain: null == aZ ? void 0 : aZ == aN ? aN : null === (QZ = Or(aZ)) || void 0 === QZ ? void 0 : QZ.host
-       };
-       if (GZ) {
-         pZ.$current_url = GZ;
-         const ZZ = Or(GZ);
-         pZ.$host = null == ZZ ? void 0 : ZZ.host, pZ.$pathname = null == ZZ ? void 0 : ZZ.pathname;
-         const fZ = Br(GZ);
-         Rp(pZ, fZ)
-       }
-       if (aZ) {
-         const ZZ = ZN(aZ);
-         Rp(pZ, ZZ)
- ... (2104 more removed lines; see GitHub link above)
+         t: kk
+       } = (0, Tk.D)(), [ek] = (0, Xk.useState)(uk);
+       return (0, Xk.useEffect)((() => Kk), []), (0, Jk.jsxs)(Gk.f, {
+         children: [(0, Jk.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Jk.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Jk.jsx)("h1", {
+               className: "FullyFancyText",
+               children: kk("giftCard:heading")
+             })
+           }), (0, Jk.jsx)(Yk.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+             children: (0, Jk.jsx)(Qk.b, {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L5924-L12784` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/333.js#L58-L59) · [Before (L5924-L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/333.js#L5924-L12784)

```diff
-     const gI = "custom",
-       II = "i.posthog.com",
-       CI = /^\/static\//,
-       KI = ["/s/", "/e/", "/i/"];
-     var vI = class {
-       constructor(ZZ) {
-         this._regionCache = {}, this.instance = ZZ
-       }
-       get apiHost() {
-         const ZZ = this.instance.config.api_host.trim().replace(/\/$/, "");
-         return "https://app.posthog.com" === ZZ ? "https://us.i.posthog.com" : ZZ
-       }
-       get flagsApiHost() {
-         const ZZ = this.instance.config.flags_api_host;
-         return ZZ ? ZZ.trim().replace(/\/$/, "") : this.apiHost
-       }
- ... (6845 more removed lines; see GitHub link above)
+   },
+   43431: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L36` → after: `L4-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L723) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L36)

```diff
-   43529: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       playDocsSound: () => rZ
-     });
-     var aZ = QZ(8451),
-       sZ = QZ(13968),
-       GZ = QZ(1514),
-       pZ = QZ(13962);
-     const yZ = new Map;
- 
-     function rZ(ZZ, fZ, QZ, rZ, NZ) {
-       let gZ, IZ = 0;
-       if (fZ) gZ = new aZ.Howl({
-         src: [`${GZ.clientSideServerUrls.staticUrl}/sounds/music/${ZZ}.mp3`],
-         html5: !0,
-         volume: QZ
- ... (17 more removed lines; see GitHub link above)
+   43564: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Vk
+     });
+     var Xk = Ck(8004);
+     const Sk = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function Tk(kk) {
+       return new Promise(((ek, Ck) => {
+         kk.onsuccess = () => {
+           ek(kk.result)
+         }, kk.onerror = () => {
+           Ck(kk.error)
+         }
+       }))
+     }
+ ... (704 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L38-L39` → after: `L725-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L725-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/334.js#L725-L729) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/334.js#L38-L39)

```diff
-         qZ = () => {
-           NZ.onPlay(KZ())
+         creatorGrants: []
+       }), Yk = (0, Xk.i)(JSON.stringify(Vk())), dk = [];
+       let uk = {
+           request: Vk(),
+           items: []
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L42` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/334.js#L731-L734) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/334.js#L41-L42)

```diff
-         zZ = () => {
-           uZ(!1)
+         Kk = Yk;
+       const Qk = (kk, ek) => {
+           var Ck;
+           return "domSegments" === ek ? null !== (Ck = kk.manifest.domSegments) && void 0 !== Ck ? Ck : [] : "creatorGrants" === ek ? kk.creatorGrants : kk.manifest[ek]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L44-L74` → after: `L736-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L736-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/334.js#L736-L821) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/334.js#L44-L74)

```diff
-         hZ = (fZ, QZ) => {
-           console.error(`Could not play docs sound ${ZZ}`, QZ), uZ(!0)
-         },
-         oZ = (QZ, aZ) => {
-           fZ || yZ.get(ZZ) !== gZ || (yZ.delete(ZZ), gZ.unload()), hZ(QZ, aZ)
-         };
-       return gZ.on("play", qZ, CZ), gZ.once("end", zZ, CZ), gZ.once("loaderror", oZ), gZ.once("playerror", hZ, CZ), {
-         pause: () => {
-           gZ.pause(CZ)
-         },
-         resume: () => {
-           gZ.play(CZ)
-         },
-         seek: ZZ => {
-           const fZ = KZ(),
-             QZ = Math.max(ZZ, 0);
- ... (15 more removed lines; see GitHub link above)
+         Jk = (kk, ek, Ck) => Ck + (kk.length > 0 ? 1 : "domSegments" === ek.list ? wk : 0);
+       for (const Sk of ek) {
+         const kk = (0, Xk.i)(JSON.stringify(Sk.value));
+         let ek = Qk(uk.request, Sk.list);
+         uk.items.length > 0 && (Kk + Jk(ek, Sk, kk) > Ck || ek.length >= Tk) && (dk.push(uk), uk = {
+           request: Vk(),
+           items: []
+         }, Kk = Yk, ek = Qk(uk.request, Sk.list)), Kk += Jk(ek, Sk, kk), "domSegments" === Sk.list && (uk.request.manifest.domSegments = ek), ek.push(Sk.value), uk.items.push(Sk)
+       }
+       return dk.push(uk), dk
+     }
+ 
+     function Gk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk;
+       return ik(kk, function(kk) {
+         var ek;
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   44138: (ZZ, fZ, QZ) => {
+   44712: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L30-L37) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L8)

```diff
-       f: () => rZ
+       f: () => rk,
+       j: () => Te,
+       m: () => Wk,
+       o: () => Hk,
+       p: () => mk,
+       s: () => vk,
+       w: () => Mk,
+       x: () => tk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10-L70` → after: `L39-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L39-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L39-L67) · [Before (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L10-L70)

```diff
-     var aZ = QZ(43913),
-       sZ = QZ(43838),
-       GZ = QZ(44086),
-       pZ = QZ(43952);
-     class yZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       constructor(ZZ, fZ, QZ) {
-         let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           yZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           rZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           NZ = arguments.length > 7 ? arguments[7] : void 0,
-           gZ = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, pZ.e)(), ZZ && ZZ.WfZ ? this._engine = ZZ.WfZ().qJ() : this._engine = ZZ, this._updatable = QZ, this._instanced = yZ, this._divisor = NZ || 1, this._label = gZ, fZ instanceof aZ.d ? (this._data = null, this._buffer = f … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     var Xk = Ck(1935),
+       Sk = Ck(1175),
+       Tk = Ck(26),
+       wk = Ck(1627),
+       ik = Ck(4728),
+       Gk = Ck(8398),
+       Vk = Ck(8602),
+       Yk = Ck(981),
+       dk = Ck(7096);
+     let uk, Kk = !1,
+       Qk = !1,
+       Jk = !1,
+       Pk = !1;
+     const xk = 1300,
+       ck = 3e3;
+     let Ak = 0,
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L72-L172` → after: `L69-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L69-L87) · [Before (L72-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L72-L172)

```diff
-     class rZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(ZZ) {
-         const fZ = 0 != ZZ;
-         this._instanceDivisor = ZZ, fZ !== this._instanced && (this._instanced = fZ, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const ZZ = this.getData();
-         return ZZ ? Array.isArray(ZZ) ? ZZ.length / (this.byteStride / 4) - this.byteOffset / 4 : (ZZ.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, pZ, IZ, CZ, KZ, vZ) {
- ... (85 more removed lines; see GitHub link above)
+ 
+     function rk() {
+       return Rk
+     }
+ 
+     function Mk() {
+       return Zk
+     }
+ 
+     function jk() {
+       return (0, wk.q)() && !Zk
+     }
+ 
+     function Lk(kk) {
+       let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (kk !== Zk) {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L174-L177` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L89-L93) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L174-L177)

```diff
-       forEach(ZZ, fZ) {
-         (0, GZ.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ZZ, this.normalized, ((ZZ, QZ) => {
-           for (let aZ = 0; aZ < this._size; aZ++) fZ(ZZ[aZ], QZ + aZ)
-         }))
+     }
+ 
+     function zk(kk) {
+       return qk.add(kk), () => {
+         qk.delete(kk)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L179` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L95-L102) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L179)

```diff
-       _alignBuffer() {}
+     }
+ 
+     function hk() {
+       (0, Gk.h)(ik.x.Menu, (0, wk.q)() ? 0 : ik.x.Menu)
+     }
+ 
+     function Dk() {
+       Rk = !1, lk = 0, hk(), Xe()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L183-L203` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L106-L107) · [Before (L183-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L183-L203)

```diff
-       switch (ZZ) {
-         case rZ.UVKind:
-         case rZ.UV2Kind:
-         case rZ.UV3Kind:
-         case rZ.UV4Kind:
-         case rZ.UV5Kind:
-         case rZ.UV6Kind:
-           return 2;
-         case rZ.NormalKind:
-         case rZ.PositionKind:
-           return 3;
-         case rZ.ColorKind:
-         case rZ.ColorInstanceKind:
-         case rZ.MatricesIndicesKind:
-         case rZ.MatricesIndicesExtraKind:
-         case rZ.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return ak.add(kk), () => {
+         ak.delete(kk)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L208` → after: `L112-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L112-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L112-L206) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L208)

```diff
-       return ZZ instanceof Int8Array ? rZ.BYTE : ZZ instanceof Uint8Array ? rZ.UNSIGNED_BYTE : ZZ instanceof Int16Array ? rZ.SHORT : ZZ instanceof Uint16Array ? rZ.UNSIGNED_SHORT : ZZ instanceof Int32Array ? rZ.INT : ZZ instanceof Uint32Array ? rZ.UNSIGNED_INT : rZ.FLOAT
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       Qk = !1, kk !== Kk && (Kk = kk, Nk(), Jk = !Kk && nk, Kk ? (mk(), Rk = !1, lk = 0) : jk() && !nk && (Rk = !0), nk = !1, Kk && !jk() && ie(), Ve(ek), Jk && Xe())
+     }
+ 
+     function Ik(kk) {
+       fk = kk
+     }
+ 
+     function tk() {
+       return fk
+     }
+ 
+     function Wk() {
+       yk = !0
+     }
+ 
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L212` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L209) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L212)

```diff
-   44086: (ZZ, fZ, QZ) => {
+   43558: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L215-L216` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L213) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L215-L216)

```diff
-       h: () => rZ,
-       i: () => CZ,
+       g: () => xk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L218-L219` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L215-L219) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L218-L219)

```diff
-       m: () => yZ,
-       o: () => gZ
+       k: () => Qk,
+       l: () => uk,
+       o: () => Vk,
+       q: () => Kk,
+       r: () => dk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L222` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L229) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L222)

```diff
-     var aZ = QZ(43838),
-       sZ = QZ(44092);
+     var Xk = Ck(42255);
+     const Sk = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let Tk = null,
+       wk = null,
+       ik = null,
+       Gk = Sk;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L224-L252` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L231-L232) · [Before (L224-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L224-L252)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       switch (fZ) {
-         case 5120: {
-           let fZ = ZZ.getInt8(QZ);
-           return aZ && (fZ = Math.max(fZ / 127, -1)), fZ
-         }
-         case 5121: {
-           let fZ = ZZ.getUint8(QZ);
-           return aZ && (fZ /= 255), fZ
-         }
-         case 5122: {
-           let fZ = ZZ.getInt16(QZ, !0);
-           return aZ && (fZ = Math.max(fZ / 32767, -1)), fZ
-         }
-         case 5123: {
-           let fZ = ZZ.getUint16(QZ, !0);
- ... (13 more removed lines; see GitHub link above)
+     function Vk(kk) {
+       Tk = kk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L255-L283` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L235-L236) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L255-L283)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, GZ) {
-       switch (fZ) {
-         case 5120:
-           aZ && (GZ = Math.round(127 * GZ)), ZZ.setInt8(QZ, GZ);
-           break;
-         case 5121:
-           aZ && (GZ = Math.round(255 * GZ)), ZZ.setUint8(QZ, GZ);
-           break;
-         case 5122:
-           aZ && (GZ = Math.round(32767 * GZ)), ZZ.setInt16(QZ, GZ, !0);
-           break;
-         case 5123:
-           aZ && (GZ = Math.round(65535 * GZ)), ZZ.setUint16(QZ, GZ, !0);
-           break;
-         case 5131:
-           ZZ.setUint16(QZ, (0, sZ.f)(GZ), !0);
- ... (13 more removed lines; see GitHub link above)
+     function Yk() {
+       return Tk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L287-L301` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L240) · [Before (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L287-L301)

```diff
-       switch (ZZ) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${ZZ}'`)
-       }
+       wk = kk, Gk = null === kk ? Sk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L304-L325` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L243-L244) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L304-L325)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ, rZ, NZ, gZ) {
-       const IZ = new Array(aZ),
-         CZ = new Array(aZ);
-       if (ZZ instanceof Array) {
-         let sZ = fZ / 4;
-         const GZ = QZ / 4;
-         for (let fZ = 0; fZ < rZ; fZ += aZ) {
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] = CZ[fZ] = ZZ[sZ + fZ];
-           gZ(CZ, fZ);
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] !== CZ[fZ] && (ZZ[sZ + fZ] = CZ[fZ]);
-           sZ += GZ
-         }
-       } else {
-         const KZ = ArrayBuffer.isView(ZZ) ? new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength) : new DataView(ZZ),
-           vZ = yZ(sZ);
-         for (let ZZ = 0; ZZ < rZ; ZZ += aZ) {
- ... (6 more removed lines; see GitHub link above)
+     function uk() {
+       return wk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L328-L348` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L247-L248) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L328-L348)

```diff
-     function NZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (5126 !== QZ || GZ !== IZ) {
-         const aZ = new Float32Array(CZ);
-         return rZ(ZZ, sZ, GZ, fZ, QZ, CZ, pZ, ((ZZ, QZ) => {
-           for (let sZ = 0; sZ < fZ; sZ++) aZ[QZ + sZ] = ZZ[sZ]
-         })), aZ
-       }
-       if (!(ZZ instanceof Array || ZZ instanceof Float32Array) || 0 !== sZ || ZZ.length !== CZ) {
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           return ZZ.slice(fZ, fZ + CZ)
-         }
-         if (ArrayBuffer.isView(ZZ)) {
-           const fZ = ZZ.byteOffset + sZ;
- ... (5 more removed lines; see GitHub link above)
+     function Kk(kk) {
+       ik = kk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L351-L402` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L251-L252) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L351-L402)

```diff
-     function gZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ) {
-       const gZ = yZ(QZ),
-         IZ = function(ZZ) {
-           switch (ZZ) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function Qk() {
+       return ik
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L405-L423` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L255-L257) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L405-L423)

```diff
-     function IZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (gZ.length !== CZ) throw new Error("Output length is not valid");
-       if (5126 === QZ && GZ === IZ)
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           gZ.set(ZZ, fZ)
-         } else if (ArrayBuffer.isView(ZZ)) {
-         const fZ = ZZ.byteOffset + sZ;
-         if (0 !== (3 & fZ)) return aZ.b.Warn("Float array must be aligned to 4-bytes border"), void gZ.set(new Float32Array(ZZ.buffer.slice(fZ, fZ + CZ * Float32Array.BYTES_PER_ELEMENT)));
-         const QZ = new Float32Array(ZZ.buffer, fZ, CZ);
-         gZ.set(QZ)
-       } else {
-         const fZ = new Float32Array(ZZ, sZ, CZ);
-         gZ.set(fZ)
- ... (3 more removed lines; see GitHub link above)
+     function Jk() {
+       var kk, ek;
+       return !0 === (null === (kk = wk) || void 0 === kk || null === (ek = kk.currentViewer) || void 0 === ek ? void 0 : ek.inPlayback)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L426-L430` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L260-L270) · [Before (L426-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L426-L430)

```diff
-     function CZ(ZZ) {
-       const fZ = ZZ.buffer;
-       if (fZ instanceof ArrayBuffer) return ZZ;
-       const QZ = new ArrayBuffer(ZZ.byteLength);
-       return new Uint8Array(QZ).set(new Uint8Array(fZ, ZZ.byteOffset, ZZ.byteLength)), QZ
+     function Pk(kk, ek, Ck) {
+       let Sk = "off";
+       return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Sk = "rec" : ek ? Sk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Sk = "clip"), "off" === Sk && 0 === Ck ? null : {
+         recState: Sk,
+         recorderMiB: Math.round(Ck / Xk.g)
+       }
+     }
+ 
+     function xk() {
+       var kk, ek;
+       return Pk(null !== (kk = null === (ek = wk) || void 0 === ek ? void 0 : ek.recorder.current) && void 0 !== kk ? kk : null, Gk.busy(), Gk.memoryBytes())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L433` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L273) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L433)

```diff
-   43913: (ZZ, fZ, QZ) => {
+   44703: (kk, ek, Ck) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L437-L442` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L277-L283) · [Before (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L437-L442)

```diff
-     class aZ {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = aZ._Counter++
+     var Xk = Ck(44712),
+       Sk = Ck(43151);
+ 
+     function Tk(kk) {
+       return {
+         current: () => kk,
+         watch: () => () => {}
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L447` → after: `L286-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L286-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L286-L525) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L445-L447)

```diff
-     aZ._Counter = 0
-   },
-   44201: (ZZ, fZ, QZ) => {
+ 
+     function wk() {}
+     const ik = Object.freeze([0, 0, 0]),
+       Gk = {
+         states: {
+           health: Tk({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: Tk({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+ ... (224 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L449` → after: `L527-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L527-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L527-L551) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L449)

```diff
-       c: () => uZ
+       A: () => nk,
+       C: () => lk,
+       E: () => qk,
+       G: () => yk,
+       H: () => Uk,
+       K: () => Pk,
+       M: () => fk,
+       P: () => rk,
+       Q: () => Qk,
+       S: () => hk,
+       U: () => ck,
+       X: () => xk,
+       Y: () => Ak,
+       Z: () => Rk,
+       c: () => Sk,
+       g: () => jk,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L31760` → after: `L553-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L553-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L553-L587) · [Before (L451-L31760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L451-L31760)

```diff
-     var aZ = QZ(44015),
-       sZ = QZ(44024),
-       GZ = QZ(44115),
-       pZ = QZ(43819),
-       yZ = QZ(43968),
-       rZ = QZ(44209),
-       NZ = QZ(43838),
-       gZ = QZ(43862),
-       IZ = QZ(44215),
-       CZ = QZ(44180),
-       KZ = QZ(43946),
-       vZ = QZ(44045);
-     let uZ = (() => {
-       var ZZ;
-       let fZ, QZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ = rZ.e,
-         EZ = [],
- ... (31294 more removed lines; see GitHub link above)
+     var Xk = Ck(4130);
+     const Sk = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31765-L31795` → after: `L590-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L590-L594) · [Before (L31765-L31795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31765-L31795)

```diff
-     function NQ() {
-       rQ || (rQ = !0, (0, aQ.h)("BABYLON.Scene", yQ))
-     }(BZ = yQ.prototype).sortActiveAnimatables ?? (BZ.sortActiveAnimatables = (0, JZ.g)("Scene", "sortActiveAnimatables")), (Zf = yQ.prototype).beginWeightedAnimation ?? (Zf.beginWeightedAnimation = (0, JZ.g)("Scene", "beginWeightedAnimation")), (ff = yQ.prototype).beginAnimation … [truncated]
-   },
-   44161: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ,
-       c: () => sZ
-     });
-     class aZ {}
-     aZ.NAME_EFFECTLAYER = "EffectLayer", aZ.NAME_LAYER = "Layer", aZ.NAME_LENSFLARESYSTEM = "LensFlareSystem", aZ.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", aZ.NAME_PARTICLESYSTEM = "ParticleSystem", aZ.NAME_GAMEPAD = "Gamepad", aZ.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class sZ extends Array {
-       constructor(ZZ) {
-         super(...ZZ)
-       }
-       static Create() {
- ... (15 more removed lines; see GitHub link above)
+     function wk(kk) {
+       if ("string" !== typeof kk) return kk;
+       for (let ek = 0; ek < kk.length; ek++) {
+         const Ck = kk.charCodeAt(ek);
+         if (Ck >= 55296 && Ck <= 57343) return Gk.decode(ik.encode(kk))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31798-L31805` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L598-L599) · [Before (L31798-L31805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31798-L31805)

```diff
-   },
-   44015: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       f: () => pZ,
-       h: () => aZ,
-       i: () => sZ
-     });
+     const ik = new TextEncoder,
+       Gk = new TextDecoder;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31807-L31830` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L601-L602) · [Before (L31807-L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31807-L31830)

```diff
-     function aZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       function pZ(ZZ) {
-         if (void 0 !== ZZ && "function" !== typeof ZZ) throw new TypeError("Function expected");
-         return ZZ
-       }
-       for (var yZ, rZ = aZ.kind, NZ = "getter" === rZ ? "get" : "setter" === rZ ? "set" : "value", gZ = !fZ && ZZ ? aZ.static ? ZZ : ZZ.prototype : null, IZ = fZ || (gZ ? Object.getOwnPropertyDescriptor(gZ, aZ.name) : {}), CZ = !1, KZ = QZ.length - 1; KZ >= 0; KZ--) {
-         var vZ = {};
-         for (var uZ in aZ) vZ[uZ] = "access" === uZ ? {} : aZ[uZ];
-         for (var uZ in aZ.access) vZ.access[uZ] = aZ.access[uZ];
-         vZ.addInitializer = function(ZZ) {
-           if (CZ) throw new TypeError("Cannot add initializers after decoration has completed");
-           GZ.push(pZ(ZZ || null))
-         };
-         var qZ = (0, QZ[KZ])("accessor" === rZ ? {
-           get: IZ.get,
-           set: IZ.set
- ... (8 more removed lines; see GitHub link above)
+     function Vk(kk) {
+       return kk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31833-L31835` → after: `L606-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L606-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L606-L621) · [Before (L31833-L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31833-L31835)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       for (var aZ = arguments.length > 2, sZ = 0; sZ < fZ.length; sZ++) QZ = aZ ? fZ[sZ].call(ZZ, QZ) : fZ[sZ].call(ZZ);
-       return aZ ? QZ : void 0
+     function dk(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.zi)]
+     }
+ 
+     function uk(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [Tk(kk.CT, Vk), Tk(kk.bi, Vk)]
+     }
+ 
+     function Kk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Qw), wk(ek.Jw)];
+       var ek
+     }
+ 
+     function Qk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.id, ek.accepted];
+       var ek
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31840-L31843` → after: `L624-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L624-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L624-L715) · [Before (L31840-L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31840-L31843)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       if ("a" === QZ && !aZ) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !aZ : !fZ.has(ZZ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === QZ ? aZ : "a" === QZ ? aZ.call(ZZ) : aZ ? aZ.value : fZ.get(ZZ)
+     function Jk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.VX, wk(ek.YX), ek.dX, wk(ek.QX), ek.cX, ek.AX, ek.sG, wk(ek.IG), wk(ek.tG)];
+       var ek
+     }
+ 
+     function Pk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.Di, Vk), ek.Ei];
+       var ek
+     }
+ 
+     function xk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.xw, (kk => wk(kk))), wk(ek.Aw), ek.yw];
+       var ek
+     }
+ 
+     function ck(kk) {
+ ... (76 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31846-L31850` → after: `L718-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L718-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/335.js#L718-L725) · [Before (L31846-L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/335.js#L31846-L31850)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       if ("m" === aZ) throw new TypeError("Private method is not writable");
-       if ("a" === aZ && !sZ) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !sZ : !fZ.has(ZZ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === aZ ? sZ.call(ZZ, QZ) : sZ ? sZ.value = QZ : fZ.set(ZZ, QZ), QZ
+     function zk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Ww), ek.accepted, ek.Hw];
+       var ek
+     }
+ 
+     function hk(kk) {
+       return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.lw, ek.pw, ek.nw];
+       var ek
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   44376: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => VQ
+   43594: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => yG,
+       h: () => gu
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L12` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L131) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ);
-     const pZ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       yZ = 3e3;
+     const Xk = "0.9.4",
+       Sk = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Xk
+       };
+     var Tk = Sk;
+     const wk = "$early_access_features",
+       ik = "$active_feature_flags",
+       Gk = "$feature_flag_details",
+       Vk = "$feature_flag_errors",
+       Yk = "$feature_flag_evaluated_at",
+       dk = "$feature_flag_request_id",
+       uk = "$minimal_flag_called_events",
+       Kk = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L14-L15` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L133-L134) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L14-L15)

```diff
-     function rZ(ZZ) {
-       return ZZ.down && ZZ.inPlay && !ZZ.bound
+     function uC(kk, ek) {
+       return -1 !== kk.indexOf(ek)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L18-L25` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L143-L161) · [Before (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L18-L25)

```diff
-     function NZ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length;
-       for (; QZ < aZ;) {
-         const sZ = QZ + aZ >> 1;
-         ZZ[sZ].atMs <= fZ ? QZ = sZ + 1 : aZ = sZ
-       }
-       return QZ - 1
+     function JC(kk) {
+       var ek;
+       const Ck = [];
+       return null !== (ek = JSON.stringify(kk, (function(kk, ek) {
+         if ("bigint" == typeof ek) return ek.toString();
+         if ("function" != typeof ek && "symbol" != typeof ek) {
+           if (ek instanceof Error) return {
+             name: ek.name,
+             message: ek.message,
+             stack: ek.stack
+           };
+           if (ek && "object" == typeof ek) {
+             for (; Ck.length > 0 && Ck[Ck.length - 1] !== this;) Ck.pop();
+             if (Ck.includes(ek)) return "[Circular]";
+             Ck.push(ek)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L29-L33` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L191) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L29-L33)

```diff
-       let {
-         code: fZ,
-         unbound: QZ
-       } = ZZ;
-       return `${fZ}:${QZ}`
+       return null === kk || "object" != typeof kk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L195) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L37)

```diff
-       return fZ[1] - ZZ[1] || (ZZ[0] < fZ[0] ? -1 : 1)
+       return {}.toString.call(kk) === `[object ${ek}]`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L75-L79` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L199-L208) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L75-L79)

```diff
-       var fZ;
-       const QZ = CZ[ZZ];
-       if (void 0 !== QZ) return QZ;
-       const aZ = null !== (fZ = /^(?:Key|Digit)(.)$/.exec(ZZ)) && void 0 !== fZ ? fZ : /^Numpad(.+)$/.exec(ZZ);
-       return null !== aZ ? ZZ.startsWith("Numpad") ? `Num ${aZ[1]}` : aZ[1] : ZZ
+       switch ({}.toString.call(kk)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return DC(kk, Error)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L87-L91` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L212) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L87-L91)

```diff
-       const fZ = Math.max(0, Math.floor(ZZ / 1e3)),
-         QZ = Math.floor(fZ / 3600),
-         aZ = Math.floor(fZ % 3600 / 60),
-         sZ = String(fZ % 60).padStart(2, "0");
-       return QZ > 0 ? `${QZ}:${String(aZ).padStart(2,"0")}:${sZ}` : `${aZ}:${sZ}`
+       return "u" > typeof Event && DC(kk, Event)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L95` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L216-L220) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L95)

```diff
-       return getComputedStyle(ZZ).getPropertyValue(fZ).trim()
+       try {
+         return kk instanceof ek
+       } catch (kk) {
+         return !1
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L98-L105` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L226-L231) · [Before (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L98-L105)

```diff
-     function nZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "note":
-           return ZZ.label;
-         case "hidden":
-           return fZ.tabHidden;
-         default:
-           return fZ[ZZ.kind]
+     function tC(kk, ek, Ck, Xk, Sk, Tk, wk) {
+       try {
+         var ik = kk[Tk](wk),
+           Gk = ik.value
+       } catch (kk) {
+         return void Ck(kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L110-L128` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L237-L241) · [Before (L110-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L110-L128)

```diff
-       let {
-         draw: fZ,
-         className: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = sZ.current,
-           QZ = ZZ.getContext("2d");
-         if (null === fZ || null === QZ) return;
-         const {
-           clientWidth: aZ,
-           clientHeight: GZ
-         } = ZZ, pZ = window.devicePixelRatio;
-         ZZ.width = Math.round(aZ * pZ), ZZ.height = Math.round(GZ * pZ), QZ.setTransform(pZ, 0, 0, pZ, 0, 0), fZ(QZ, aZ, GZ, ZZ)
-       }), [fZ]), (0, qZ.jsx)("canvas", {
-         ref: sZ,
- ... (3 more removed lines; see GitHub link above)
+       return function() {
+         var ek = this,
+           Ck = arguments;
+         return new Promise((function(Xk, Sk) {
+           var Tk = kk.apply(ek, Ck);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L130-L232` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L243-L244) · [Before (L130-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L130-L232)

```diff
-     function cZ(ZZ) {
-       let {
-         controller: fZ,
-         frames: QZ,
-         input: sZ,
-         markers: GZ,
-         inactiveRanges: pZ,
-         videoGaps: NZ,
-         labels: gZ
-       } = ZZ;
-       const {
-         timeline: CZ
-       } = fZ, cZ = (0, aZ.useRef)(null), [bZ, AZ] = (0, aZ.useState)(0), [WZ, SZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(null), eZ = Math.max(1, CZ.durationMs);
-       ! function(ZZ, fZ, QZ) {
-         (0, aZ.useEffect)((() => {
-           let aZ = 0,
- ... (87 more removed lines; see GitHub link above)
+           function wk(kk) {
+             tC(Tk, Xk, Sk, wk, ik, "next", kk)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L234-L253` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L246-L248) · [Before (L234-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L234-L253)

```diff
-           return fZ.map((ZZ => {
-             let {
-               startMs: fZ,
-               endMs: QZ,
-               counts: aZ
-             } = ZZ;
-             return {
-               startMs: fZ,
-               endMs: QZ,
-               keys: [...aZ].sort(IZ)
-             }
-           }))
-         }(sZ.keys.filter((ZZ => CZ.contains(ZZ.atMs))))), [sZ.keys, CZ]),
-         iZ = ZZ => CZ.toPosition(ZZ) / eZ * 100,
-         HZ = ZZ => iZ(ZZ) / 100 * bZ,
-         PZ = ZZ => {
- ... (4 more removed lines; see GitHub link above)
+ 
+           function ik(kk) {
+             tC(Tk, Xk, Sk, wk, ik, "throw", kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L250-L252) · [Before (L255-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L255-L350)

```diff
-         },
-         UZ = null === WZ || 0 === bZ ? null : {
-           px: WZ,
-           positionMs: Math.max(0, Math.min(bZ, WZ)) / bZ * eZ
-         },
-         kZ = null === UZ || null === MZ ? null : function(ZZ, fZ) {
-           const QZ = Math.max(0, Math.min(ZZ.fps.length - 1, Math.floor(fZ / ZZ.bucketMs))),
-             aZ = ZZ.fps[QZ];
-           return null === aZ ? null : Math.round(aZ)
-         }(MZ, UZ.positionMs),
-         VZ = null !== UZ && NZ.some((ZZ => UZ.px >= HZ(ZZ.startMs) && UZ.px < HZ(ZZ.endMs))),
-         DZ = null === UZ ? void 0 : GZ.find((ZZ => {
-           var fZ;
-           return UZ.px >= HZ(ZZ.atMs) - zZ && UZ.px <= HZ(null !== (fZ = ZZ.endMs) && void 0 !== fZ ? fZ : ZZ.atMs) + zZ
-         })),
-         YZ = null === UZ ? void 0 : tZ.find((ZZ => UZ.px >= HZ(ZZ.startMs) - zZ && UZ.px <= HZ(ZZ.endMs) + zZ));
- ... (80 more removed lines; see GitHub link above)
+           wk(void 0)
+         }))
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L254-L272) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L352-L362)

```diff
-     var bZ = QZ(7708),
-       AZ = QZ(1509),
-       WZ = QZ(7489),
-       SZ = QZ(1923),
-       LZ = QZ(1909),
-       eZ = QZ(1829),
-       MZ = QZ(10152),
-       XZ = QZ(8655),
-       dZ = QZ(8646);
-     const EZ = [.5, 1, 2, 4, 8, 16];
-     var tZ = QZ(44380);
+     const HC = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       vC = new Map,
+       mC = function(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!kk) return !1;
+         const Ck = function(kk, ek) {
+             let Ck = "";
+             for (let Xk = 0; ek.length > Xk; Xk++) {
+               const kk = ek[Xk];
+               Ck += kk.length + ":" + kk
+             }
+             return kk.length + ":" + kk + "|" + ek.length + ":" + Ck
+           }(kk, ek),
+           Xk = vC.get(Ck);
+         if (void 0 !== Xk) return Xk;
+         const Sk = kk.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L274-L275) · [Before (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L364-L373)

```diff
-     function iZ(ZZ) {
-       const fZ = ZZ.filter((ZZ => ZZ.endMs > ZZ.startMs)).sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)),
-         QZ = [];
-       for (const aZ of fZ) {
-         const ZZ = QZ.at(-1);
-         void 0 !== ZZ && aZ.startMs <= ZZ.endMs ? ZZ.endMs = Math.max(ZZ.endMs, aZ.endMs) : QZ.push({
-           ...aZ
-         })
-       }
-       return QZ
+     function OC(kk, ek, Ck, Xk, Sk) {
+       return ek > Ck && (Xk.warn("min cannot be greater than max."), ek = Ck), aC(kk) ? kk > Ck ? (Xk.warn(" cannot be  greater than max: " + Ck + ". Using max value instead."), Ck) : ek > kk ? (Xk.warn(" cannot be less than min: " + ek + ". Using min value instead."), ek) : kk : … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L277) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L375)

```diff
-     class HZ {
+     var gC = class {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L279) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L377-L388)

```diff
-         this.PC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.PC = iZ(ZZ), this.positionStarts = [];
-         let fZ = 0;
-         for (const QZ of this.PC) this.positionStarts.push(fZ), fZ += QZ.endMs - QZ.startMs;
-         this.durationMs = fZ
-       }
-       get startMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC[0]) || void 0 === fZ ? void 0 : fZ.startMs) && void 0 !== ZZ ? ZZ : 0
-       }
-       get endMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC.at(-1)) || void 0 === fZ ? void 0 : fZ.endMs) && void 0 !== ZZ ? ZZ : 0
+         this._buckets = {}, this._onBucketRateLimited = kk._onBucketRateLimited, this._bucketSize = OC(kk.bucketSize, 0, 100, kk._logger), this._refillRate = OC(kk.refillRate, 0, this._bucketSize, kk._logger), this._refillInterval = OC(kk.refillInterval, 0, 864e5, kk._logger)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L281-L283) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L390-L395)

```diff
-       toPosition(ZZ) {
-         for (let fZ = 0; fZ < this.PC.length; fZ++) {
-           const QZ = this.PC[fZ];
-           if (ZZ < QZ.endMs) return this.positionStarts[fZ] + Math.max(0, ZZ - QZ.startMs)
-         }
-         return this.durationMs
+       _applyRefill(kk, ek) {
+         const Ck = Math.floor((ek - kk.lastAccess) / this._refillInterval);
+         Ck > 0 && (kk.tokens = Math.min(kk.tokens + Ck * this._refillRate, this._bucketSize), kk.lastAccess = kk.lastAccess + Ck * this._refillInterval)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L285-L293) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L397-L401)

```diff
-       toTime(ZZ) {
-         const fZ = Math.max(0, Math.min(this.durationMs, ZZ));
-         for (let QZ = this.PC.length - 1; QZ >= 0; QZ--)
-           if (fZ >= this.positionStarts[QZ]) return this.PC[QZ].startMs + (fZ - this.positionStarts[QZ]);
-         return this.startMs
+       consumeRateLimit(kk) {
+         var ek;
+         const Ck = Date.now(),
+           Xk = String(kk);
+         let Sk = this._buckets[Xk];
+         return Sk ? this._applyRefill(Sk, Ck) : (Sk = {
+           tokens: this._bucketSize,
+           lastAccess: Ck
+         }, this._buckets[Xk] = Sk), 0 === Sk.tokens || (Sk.tokens--, 0 === Sk.tokens && (null === (ek = this._onBucketRateLimited) || void 0 === ek || ek.call(this, kk)), 0 === Sk.tokens)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L295-L296) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L403-L404)

```diff
-       contains(ZZ) {
-         return this.PC.some((fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L298-L404) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L406-L409)

```diff
-       nextPlayableTime(ZZ) {
-         for (const fZ of this.PC) {
-           if (ZZ < fZ.startMs) return fZ.startMs;
-           if (ZZ < fZ.endMs) return ZZ
+     };
+     const NC = "Mobile",
+       BC = "Android",
+       FC = "Tablet",
+       kX = "Android Tablet",
+       eX = "iPad",
+       CX = "Apple Watch",
+       XX = "Safari",
+       SX = "BlackBerry",
+       oX = "Samsung Internet",
+       TX = "Chrome",
+       wX = "Chrome iOS",
+       iX = "Internet Explorer",
+       GX = "Internet Explorer Mobile",
+       VX = "Opera",
+       YX = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L407-L474) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L412-L413)

```diff
-       }
-     }
+       },
+       gX = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), kk => [JX, kk && kk[1] || ""]],
+         [new RegExp(KX, "i"), [KX, ""]],
+         [new RegExp(QX, "i"), [QX, ""]],
+         [WX, [SX, ""]],
+         [new RegExp(cX, "i"), (kk, ek) => {
+           if (/Phone/.test(ek) || /WPDesktop/.test(ek)) return [AX, ""];
+           if (new RegExp(NC).test(ek) && !/IEMobile\b/.test(ek)) return ["Windows Mobile", ""];
+           const Ck = /Windows NT ([0-9.]+)/i.exec(ek);
+           if (Ck && Ck[1]) {
+             let kk = HX[Ck[1]] || "";
+             return /arm/i.test(ek) && (kk = "RT"), [cX, kk]
+           }
+           return [cX, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L477-L486) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L416)

```diff
-       return [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs))
+       let ek = "";
+       for (let Ck = 0; kk.length > Ck; Ck++) {
+         const Xk = kk.charCodeAt(Ck);
+         if (55296 > Xk || Xk > 56319) ek += 56320 > Xk || Xk > 57343 ? kk[Ck] : "\ufffd";
+         else {
+           const Xk = kk.charCodeAt(Ck + 1);
+           56320 > Xk || Xk > 57343 ? ek += "\ufffd" : (ek += kk[Ck] + kk[Ck + 1], Ck++)
+         }
+       }
+       return ek
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L490-L495) · [Before (L420-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L420-L465)

```diff
-       let QZ = 1 / 0,
-         aZ = -1 / 0;
-       const sZ = ZZ => {
-         QZ = Math.min(QZ, ZZ), aZ = Math.max(aZ, ZZ)
-       };
-       for (const GZ of [...ZZ.videoSegments, ...ZZ.telemetryChunks]) sZ(GZ.startMs), sZ(GZ.endMs);
-       for (const GZ of ZZ.domEvents) sZ(fZ.toEpoch(GZ.timestamp));
-       return QZ < aZ ? {
-         startMs: QZ,
-         endMs: aZ
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class kZ {
- ... (30 more removed lines; see GitHub link above)
+       if (!ek) return kk;
+       let Ck = [];
+       try {
+         Ck = Object.keys(ek)
+       } catch (kk) {
+         Ck = []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L497-L502) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L467-L478)

```diff
-     }
-     const VZ = "bloxd-clock";
-     class DZ {
-       constructor(ZZ) {
-         this.samples = void 0, this.samples = [];
-         for (const QZ of ZZ) {
-           var fZ;
-           const ZZ = QZ.data;
-           QZ.type === tZ.b.Custom && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.tag) === VZ && "number" === typeof(null === (fZ = ZZ.payload) || void 0 === fZ ? void 0 : fZ.epochMs) && this.samples.push({
-             domMs: QZ.timestamp,
-             offsetMs: ZZ.payload.epochMs - QZ.timestamp
-           })
+       for (const Xk of Ck) {
+         let Ck;
+         try {
+           Ck = ek[Xk]
+         } catch (kk) {
+           Ck = XS
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L504-L509) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L480-L483)

```diff
-         this.samples.sort(((ZZ, fZ) => ZZ.domMs - fZ.domMs))
-       }
-       toEpoch(ZZ) {
-         return ZZ + this.offsetAtDom(ZZ)
+         Object.defineProperty(kk, Xk, {
+           value: Ck,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L511-L536) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L485-L486)

```diff
-       toDom(ZZ) {
-         return ZZ - this.offsetAtDom(ZZ)
+       return kk
+     }
+     Date, Date;
+     const TS = 3e5;
+     var wS = class {
+       record(kk) {
+         if ("too-large" === kk.kind) return;
+         if ("retry-later" !== kk.kind) return void this.reset();
+         if (!kk.retryAfterMs) return;
+         const ek = this.isOpen(),
+           Ck = Date.now(),
+           Xk = Math.min(kk.retryAfterMs, TS);
+         if (!ek) return this._installedAt = Ck, void(this._until = Ck + Xk);
+         this._until = Math.max(this._until, Math.min(Ck + Xk, this._installedAt + TS))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L538-L539) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L488-L496)

```diff
-       offsetAtDom(ZZ) {
-         var fZ, QZ;
-         let aZ = 0,
-           sZ = this.samples.length - 1;
-         for (; aZ < sZ;) {
-           const fZ = Math.ceil((aZ + sZ) / 2);
-           this.samples[fZ].domMs <= ZZ ? aZ = fZ : sZ = fZ - 1
-         }
-         return null !== (fZ = null === (QZ = this.samples[aZ]) || void 0 === QZ ? void 0 : QZ.offsetMs) && void 0 !== fZ ? fZ : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L549-L559) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L510-L535)

```diff
-     function mZ(ZZ, fZ, QZ) {
-       return function(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) {
-           let ZZ = aZ.startMs;
-           for (const sZ of fZ) sZ.endMs <= ZZ || sZ.startMs >= aZ.endMs || (sZ.startMs > ZZ && QZ.push({
-             startMs: ZZ,
-             endMs: sZ.startMs
-           }), ZZ = Math.max(ZZ, sZ.endMs));
-           ZZ < aZ.endMs && QZ.push({
-             startMs: ZZ,
-             endMs: aZ.endMs
-           })
-         }
-         return QZ
-       }(function(ZZ) {
- ... (10 more removed lines; see GitHub link above)
+     function VS(kk, ek) {
+       const Ck = new Error(ek);
+       try {
+         Object.defineProperty(Ck, "name", {
+           value: kk,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (kk) {}
+       return Ck
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L563) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L539-L540)

```diff
-       var fZ, QZ, aZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot ? YZ.has(null !== (QZ = null === (aZ = ZZ.data) || void 0 === aZ ? void 0 : aZ.source) && void 0 !== QZ ? QZ : -1) : ZZ.type === tZ.b.Custom && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.tag) === OZ
+       return kk ? kk.split("#")[0] : kk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L567-L570) · [Before (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L553-L560)

```diff
-       var fZ, QZ;
-       const aZ = ZZ.data;
-       if (ZZ.type !== tZ.b.IncrementalSnapshot || (null === aZ || void 0 === aZ ? void 0 : aZ.source) !== tZ.e.MouseInteraction) return null;
-       const sZ = xZ[null !== (fZ = aZ.type) && void 0 !== fZ ? fZ : -1],
-         GZ = null !== sZ && void 0 !== sZ ? sZ : wZ[null !== (QZ = aZ.type) && void 0 !== QZ ? QZ : -1];
-       return void 0 === GZ ? null : {
-         kind: 1 === aZ.pointerType ? "touch" : GZ,
-         change: void 0 === sZ ? -1 : 1
+       try {
+         return kk()
+       } catch (kk) {
+         return
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L603-L607) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L565-L566)

```diff
-       var fZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source) === tZ.e.Scroll
+       return JS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, JS(kk)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L611-L628) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L570-L601)

```diff
-       const aZ = [],
-         sZ = {},
-         GZ = (ZZ, fZ) => {
-           const QZ = sZ[ZZ];
-           void 0 !== QZ && (aZ.push({
-             startMs: QZ.sinceMs,
-             endMs: Math.min(fZ, QZ.sinceMs + 6e4)
-           }), delete sZ[ZZ])
-         };
-       let pZ = 0;
-       const yZ = ZZ => {
-         for (; pZ < QZ.length && QZ[pZ].startMs <= ZZ; pZ++) GZ("mouse", QZ[pZ].startMs), GZ("touch", QZ[pZ].startMs)
-       };
-       for (const rZ of ZZ) {
-         const ZZ = fZ.toEpoch(rZ.timestamp);
-         yZ(ZZ);
- ... (16 more removed lines; see GitHub link above)
+       return (ek = function(kk) {
+         var ek = function(kk) {
+           if ("object" != JS(kk) || !kk) return kk;
+           var ek = kk[Symbol.toPrimitive];
+           if (void 0 !== ek) {
+             var Ck = ek.call(kk, "string");
+             if ("object" != JS(Ck)) return Ck;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(kk)
+         }(kk);
+         return "symbol" == JS(ek) ? ek : ek + ""
+       }(ek)) in kk ? Object.defineProperty(kk, ek, {
+         value: Ck,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L632-L637) · [Before (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L605-L621)

```diff
-       const QZ = [];
-       for (const pZ of ZZ)
-         if (pZ.type === tZ.b.Custom) {
-           var aZ;
-           const ZZ = null === (aZ = pZ.data) || void 0 === aZ ? void 0 : aZ.tag,
-             sZ = void 0 === ZZ ? void 0 : RZ[ZZ];
-           void 0 !== sZ && QZ.push({
-             kind: sZ,
-             atMs: fZ.toEpoch(pZ.timestamp)
-           })
-         } else if (pZ.type === tZ.b.Plugin) {
-         var sZ, GZ;
-         const ZZ = pZ.data;
-         "rrweb/console@1" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.plugin) || "error" !== (null === (sZ = ZZ.payload) || void 0 === sZ ? void 0 : sZ.level) && "assert" !== (null === (GZ = ZZ.payload) || void 0 === GZ ? void 0 : GZ.level) || QZ.push({
-           kind: "error",
-           atMs: fZ.toEpoch(pZ.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var Ck = Object.keys(kk);
+       if (Object.getOwnPropertySymbols) {
+         var Xk = Object.getOwnPropertySymbols(kk);
+         ek && (Xk = Xk.filter((function(ek) {
+           return Object.getOwnPropertyDescriptor(kk, ek).enumerable
+         }))), Ck.push.apply(Ck, Xk)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L641-L648) · [Before (L625-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L625-L708)

```diff
-     const Qf = 3e6;
-     class af {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qf;
-         this.fetchUrls = ZZ, this.onUrls = fZ, this.wallNowMs = QZ, this.refreshableAfterMs = aZ, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = QZ()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ZZ = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         ZZ > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function cS(kk) {
+       for (var ek = 1; arguments.length > ek; ek++) {
+         var Ck = null != arguments[ek] ? arguments[ek] : {};
+         ek % 2 ? xS(Object(Ck), !0).forEach((function(ek) {
+           PS(kk, ek, Ck[ek])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : xS(Object(Ck)).forEach((function(ek) {
+           Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L653-L664) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L712-L746)

```diff
-     class Gf {
-       constructor(ZZ, fZ, QZ, aZ) {
-         let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qf;
-         this.load = fZ, this.onLoaded = QZ, this.onFailed = aZ, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pf([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)).map((ZZ => ({
-           chunk: ZZ,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new sf(sZ, "telemetry URLs", GZ, pZ), this.urls.reset(Nf(ZZ))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let AS, yS, US, RS;
+ 
+     function lS(kk) {
+       var ek;
+       const Ck = globalThis._posthogChunkIds,
+         Xk = globalThis._debugIds;
+       if (!Ck && !Xk) return;
+       const Sk = Ck ? Object.keys(Ck) : [],
+         Tk = Xk ? Object.keys(Xk) : [];
+       if (RS && pS(Ck, Sk, yS) && pS(Xk, Tk, US)) return RS;
+       yS = Ck ? cS({}, Ck) : void 0, US = Xk ? cS({}, Xk) : void 0, RS = {}, null !== (ek = AS) && void 0 !== ek || (AS = {});
+       const wk = (ek, Ck) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L666-L681) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const ZZ = rZ.chunk.startMs <= GZ ? this.getUrl(rZ.chunk) : null;
-           null !== ZZ && this.startLoad(rZ, ZZ, this.load)
+           const ek = Ck[Sk];
+           if (!ek) continue;
+           const Tk = null == AS ? void 0 : AS[Sk];
+           if (Tk) {
+             RS[Tk] = ek;
+             continue
+           }
+           const wk = kk(Sk);
+           for (let kk = wk.length - 1; kk >= 0; kk--) {
+             var Xk;
+             const Ck = null === (Xk = wk[kk]) || void 0 === Xk ? void 0 : Xk.filename;
+             if (Ck) {
+               RS[Ck] = ek, AS[Sk] = Ck;
+               break
+             }
+           }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L683-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L752-L757)

```diff
-       }
-       replaceUrls(ZZ) {
-         this.urls.reset(Nf(ZZ));
-         for (const fZ of this.chunks) {
-           const QZ = ZZ.find((ZZ => ZZ.startMs === fZ.chunk.startMs && ZZ.endMs === fZ.chunk.endMs));
-           void 0 !== QZ && (fZ.chunk = QZ, "failed" === fZ.status && (fZ.status = "idle"))
+       };
+       return Xk && wk(Tk, Xk), Ck && wk(Sk, Ck), RS
+     }
+ 
+     function pS(kk, ek, Ck) {
+       return kk && Ck ? ek.length === Object.keys(Ck).length && ek.every((ek => kk[ek] === Ck[ek])) : kk === Ck
+     }
+     var nS = class {
+       constructor(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = kk, this.stackParser = ek, this.modifiers = Ck
+       }
+       buildFromUnknown(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ck = ek && ek.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L709-L714) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(kk) {
+         var ek = this;
+         return WC((function*() {
+           for (const Ck of kk) Ck.stacktrace && Ck.stacktrace.frames && AC(Ck.stacktrace.frames) && (Ck.stacktrace.frames = yield ek.applyModifiers(Ck.stacktrace.frames));
+           return kk
+         }))()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L716) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L763)

```diff
-       getUrl(ZZ) {
+       coerceFallback(kk) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L718-L723) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L765-L767)

```diff
-         if (void 0 === ZZ.sequence) return null !== (fZ = ZZ.url) && void 0 !== fZ ? fZ : null;
-         const QZ = this.urls.get(ZZ.sequence);
-         return "string" === typeof QZ ? null : QZ.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (ek = kk.syntheticException) || void 0 === ek ? void 0 : ek.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L725-L735) · [Before (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L769-L776)

```diff
-       startLoad(ZZ, fZ, QZ) {
-         ZZ.status = "loading", ZZ.attempts++, this.loading++, QZ(fZ).then((fZ => {
-           this.destroyed || (ZZ.status = "loaded", ZZ.telemetry = fZ, this.merge(), this.onLoaded())
-         })).catch((fZ => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ZZ.chunk.startMs}-${ZZ.chunk.endMs}.`, fZ), ZZ.status = ZZ.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(kk, ek) {
+         var Ck;
+         let Xk, Sk;
+         if (null != kk.cause && (Xk = this.parseStacktrace(kk.cause, ek)), "" != kk.stack && null != kk.stack) try {
+           Sk = this.applyChunkIds(this.stackParser(kk.stack, kk.synthetic ? ek.skipFirstLines : 0), ek.chunkIdMap)
+         } catch (kk) {}
+         return cS(cS({}, kk), {}, {
+           cause: Xk,
+           stack: Sk,
+           errors: null === (Ck = kk.errors) || void 0 === Ck ? void 0 : Ck.map((kk => this.parseStacktrace(kk, ek)))
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L737-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L737-L860) · [Before (L778-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L778-L804)

```diff
-       merge() {
-         const ZZ = function(ZZ) {
-           const fZ = [];
-           let QZ = !1;
-           for (const aZ of ZZ) {
-             const ZZ = fZ.at(-1);
-             if (null === aZ.telemetry) {
-               QZ = !1;
-               continue
-             }
-             const sZ = yf(aZ.telemetry, aZ.chunk);
-             void 0 !== ZZ && QZ && aZ.chunk.startMs <= ZZ.endMs + 1e3 ? (ZZ.telemetry.push(sZ), ZZ.endMs = aZ.chunk.endMs) : (fZ.push({
-               telemetry: [sZ],
-               endMs: aZ.chunk.endMs
-             }), QZ = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(kk, ek) {
+         return kk.map((kk => (kk.filename && ek && (kk.chunk_id = ek[kk.filename]), kk)))
+       }
+       applyCoercers(kk, ek) {
+         for (const Ck of this.coercers)
+           if (Ck.match(kk)) return Ck.coerce(kk, ek);
+         return this.coerceFallback(ek)
+       }
+       applyModifiers(kk) {
+         var ek = this;
+         return WC((function*() {
+           let Ck = kk;
+           for (const kk of ek.modifiers) Ck = yield kk(Ck);
+           return Ck
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L862-L885) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L806-L814)

```diff
-             of ZZ.events) "hidden" === GZ && null === aZ ? aZ = sZ : "visible" === GZ && null !== aZ && (QZ.push({
-             startMs: aZ,
-             endMs: sZ
-           }), aZ = null);
-           return null !== aZ && QZ.push({
-             startMs: aZ,
-             endMs: fZ
-           }), iZ(QZ)
-         }(ZZ.telemetry, ZZ.endMs)))
+             return cS(cS({}, Jk), {}, {
+               errors: xk
+             })
+           },
+           dk = function(Ck) {
+             let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return cS(cS({}, ek), {}, {
+               syntheticException: 0 == Ck ? ek.syntheticException : void 0,
+               mechanism: 0 == Ck ? kk : {},
+               apply(kk) {
+                 const ek = Yk(kk, Ck, Xk + 1);
+                 if (!ek) throw Vk;
+                 return ek
+               },
+               next: kk => Yk(kk, Ck + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L951-L965) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L819-L825)

```diff
-       return {
-         inputRecorded: ZZ.some((ZZ => ZZ.keys.length > 0)),
-         frames: ZZ.flatMap((ZZ => ZZ.frames)),
-         states: ZZ.flatMap((ZZ => ZZ.states)),
-         events: ZZ.flatMap((ZZ => ZZ.events)),
-         actions: ZZ.flatMap((ZZ => ZZ.actions)),
-         keys: ZZ.flatMap((ZZ => ZZ.keys))
+       for (let ek = 1; 10 >= ek; ek++) {
+         const Ck = kk.length - 2 * ek;
+         if (0 > Ck) break;
+         let Xk = !0;
+         for (let Sk = 0; ek > Sk; Sk++)
+           if (!sS(kk[Ck + Sk], kk[Ck + ek + Sk])) {
+             Xk = !1;
+             break
+           } if (Xk) {
+           for (let Xk = 0; ek > Xk; Xk++) kk[Ck + Xk] = kk[Ck + ek + Xk];
+           return kk.length = Ck + ek, {
+             start: Ck,
+             length: ek
+           }
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L970-L972) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L830-L839)

```diff
-       const {
-         actions: QZ
-       } = ZZ;
-       return !ZZ.inputRecorded || QZ.length > 0 && QZ[0].atMs <= fZ.startMs + 1 ? ZZ : {
-         ...ZZ,
-         actions: [{
-           atMs: fZ.startMs,
-           bits: 0
-         }, ...QZ]
-       }
+       const Ck = ek.start + ek.length,
+         Xk = HS(kk, ek);
+       Xk && kk.splice(Ck + Xk === kk.length ? Ck : ek.start, Xk)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L976-L978) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L843-L850)

```diff
-       const QZ = ZZ.actions.at(-1);
-       return void 0 === QZ || 0 === QZ.bits ? ZZ : {
-         ...ZZ,
-         actions: [...ZZ.actions, {
-           atMs: fZ,
-           bits: 0
-         }]
-       }
+       let Ck = ek.start;
+       for (; Ck > 0 && sS(kk[Ck - 1], kk[Ck - 1 + ek.length]);) Ck--;
+       return ek.start - Ck
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L981-L985) · [Before (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L853-L863)

```diff
-     function Nf(ZZ) {
-       return ZZ.flatMap((ZZ => {
-         let {
-           sequence: fZ,
-           url: QZ
-         } = ZZ;
-         return void 0 === fZ || void 0 === QZ ? [] : [{
-           sequence: fZ,
-           url: QZ
-         }]
-       }))
+     function HS(kk, ek) {
+       const Ck = ek.start + ek.length;
+       let Xk = Ck;
+       for (; kk.length > Xk && sS(kk[Xk], kk[Xk - ek.length]);) Xk++;
+       return Xk - Ck
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L989-L992) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L867)

```diff
-       return ZZ < fZ.startMs ? fZ.startMs - ZZ : ZZ > fZ.endMs ? 2 * (ZZ - fZ.endMs) : 0
+       const Ck = ek[0];
+       let Xk = kk.length - (Ck ? WS(kk, Ck) : 0);
+       for (const Sk of ek) Xk -= HS(kk, Sk);
+       return Xk
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L994-L999) · [Before (L869-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L869-L900)

```diff
-     class If {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.data = ZZ, this.domClock = fZ, this.timeline = QZ, this.options = aZ, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gf(ZZ.telemetryChunks, aZ.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), aZ.onTelemetryFailed, aZ.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function mS(kk, ek, Ck) {
+       for (let Xk = 0; kk.length > Xk; Xk++) {
+         const Sk = kk[(ek + Xk) % kk.length],
+           Tk = kk[(Ck + Xk) % kk.length];
+         if (Sk !== Tk) return Tk > Sk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1001-L1093) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L902-L903)

```diff
-       isHiddenAt(ZZ) {
-         return this.telemetry.hiddenRanges.some(Cf(ZZ))
+       return !1
+     }
+     var OS = class {
+         match(kk) {
+           return this.isDOMException(kk) || this.isDOMError(kk)
+         }
+         coerce(kk, ek) {
+           const Ck = pC(kk.stack);
+           return {
+             type: this.getType(kk),
+             value: this.getValue(kk),
+             stack: Ck ? kk.stack : void 0,
+             cause: kk.cause ? ek.next(kk.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1103) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L905-L906)

```diff
-       isVideoGapAt(ZZ) {
-         return this.videoGapRanges.some(Cf(ZZ))
+       coerce(kk, ek) {
+         var Ck;
+         const [Xk, Sk] = this.getInfos(kk);
+         return {
+           type: null != Xk ? Xk : "Error",
+           value: null != Sk ? Sk : kk,
+           stack: null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1105-L1109) · [Before (L908-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L908-L960)

```diff
-       rebuild() {
-         const ZZ = this.telemetry.telemetry,
-           fZ = this.telemetry.hiddenRanges;
-         var QZ, aZ;
-         this.videoGapRanges = mZ(ZZ.frames, this.data.videoSegments, fZ), null !== this.activity && (QZ = this.activity.hidden, aZ = fZ, QZ.length === aZ.length && QZ.every(((ZZ, fZ) => ZZ.startMs === aZ[fZ].startMs && ZZ.endMs === aZ[fZ].endMs))) || (this.activity = {
-           hidden: fZ,
-           PC: Zf(this.data.domEvents, this.domClock, fZ)
-         }), this.inactiveRangeList = function(ZZ, fZ, QZ, aZ) {
-           const sZ = [...fZ];
-           if (ZZ.length > 0) {
-             let fZ = QZ.startMs;
-             for (const GZ of [...ZZ, {
-                 startMs: QZ.endMs,
-                 endMs: QZ.endMs
-               }]) {
-               const ZZ = GZ.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(kk) {
+         let ek = "Error",
+           Ck = kk;
+         const Xk = kk.match(BS);
+         return Xk && (ek = Xk[1], Ck = Xk[2]), [ek, Ck]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1111-L1112) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L962)

```diff
-     }
+     };
+     const ko = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1115-L1122) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L965)

```diff
-       return fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Ck = Object.keys(kk);
+       if (Ck.sort(), !Ck.length) return "[object has no keys]";
+       for (let Xk = Ck.length; Xk > 0; Xk--) {
+         const kk = Ck.slice(0, Xk).join(", ");
+         if (ek >= kk.length) return Xk === Ck.length ? kk : kk.length > ek ? `${kk.slice(0,ek)}...` : kk
+       }
+       return ""
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1124-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1124-L1136) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L967-L976)

```diff
-     class Kf {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ZZ, fZ, QZ) => {
-             let {
-               replayer: aZ
-             } = QZ;
-             this.record(ZZ), fZ && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(aZ)
-             })))
+     var Co = class {
+         match(kk) {
+           return "object" == typeof kk && null !== kk
+         }
+         coerce(kk, ek) {
+           var Ck, Xk;
+           const Sk = this.getErrorPropertyFromObject(kk);
+           return Sk ? ek.apply(Sk) : {
+             type: this.getType(kk),
+             value: this.getValue(kk),
+             stack: null !== (Ck = this.getStack(kk)) && void 0 !== Ck ? Ck : null === (Xk = ek.syntheticException) || void 0 === Xk ? void 0 : Xk.stack,
+             level: this.isSeverityLevel(kk.level) ? kk.level : "error",
+             synthetic: !0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1139-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1139-L1147) · [Before (L979-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L979-L990)

```diff
-       }
-       settle(ZZ) {
-         const fZ = ZZ.iframe.contentDocument;
-         if (null === fZ || void 0 === fZ || !fZ.documentElement.classList.contains("rrweb-paused")) return;
-         const QZ = ZZ.getMetaData().startTime + ZZ.getCurrentTime();
-         ! function(ZZ, fZ, QZ, aZ) {
-           for (const sZ of ZZ) {
-             const ZZ = sZ.effect,
-               GZ = QZ.get(fZ.getId(ZZ.target)),
-               pZ = void 0 === GZ ? 1 / 0 : aZ - GZ,
-               yZ = Math.min(Math.max(pZ, Number(sZ.currentTime)), Number(ZZ.getComputedTiming().endTime));
-             Number.isFinite(yZ) && (sZ.currentTime = yZ)
+         getType(kk) {
+           if (hC(kk)) return kk.constructor.name;
+           const ek = "name" in kk ? kk.name : void 0;
+           return pC(ek) && !nC(ek) ? ek : "Error"
+         }
+         getValue(kk) {
+           if ("name" in kk && "string" == typeof kk.name) {
+             let ek = `'${kk.name}' captured as exception`;
+             return "message" in kk && "string" == typeof kk.message && (ek += ` with message: '${kk.message}'`), ek
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1149-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1149-L1167) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L992-L998)

```diff
-         }(fZ.getAnimations(), ZZ.getMirror(), this.addedAt, QZ)
-       }
-       record(ZZ) {
-         if (ZZ.type === tZ.b.FullSnapshot) this.addedAt.clear();
-         else if (ZZ.type === tZ.b.IncrementalSnapshot && ZZ.data.source === tZ.e.Mutation) {
-           for (const {
-               id: fZ
+           if ("message" in kk && "string" == typeof kk.message) return kk.message;
+           const ek = this.getObjectClassName(kk);
+           return `${ek&&"Object"!==ek?`'${ek}'`:"Object"} captured as exception with keys: ${eo(kk)}`
+         }
+         isSeverityLevel(kk) {
+           return pC(kk) && !nC(kk) && ko.indexOf(kk) >= 0
+         }
+         getStack(kk) {
+           try {
+             return pC(kk.stacktrace) && kk.stacktrace.length > 0 ? kk.stacktrace : pC(kk.stack) && kk.stack.length > 0 ? kk.stack : void 0
+           } catch (kk) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(kk) {
+           for (const ek in kk)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1000-L1002)

```diff
-             of ZZ.data.removes) this.addedAt.delete(fZ);
-           for (const {
-               node: fZ
+         }
+         getObjectClassName(kk) {
+           try {
+             const ek = Object.getPrototypeOf(kk);
+             return ek ? ek.constructor.name : void 0
+           } catch (kk) {
+             return
+           }
+         }
+       },
+       Xo = class {
+         match(kk) {
+           return hC(kk)
+         }
+         coerce(kk, ek) {
+           var Ck;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1281-L1310) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1004)

```diff
-             of ZZ.data.adds) this.addedAt.set(fZ.id, ZZ.timestamp)
+           } catch (kk) {
+             return
+           }
+         }(kk);
+         if (!ek) return;
+         const Ck = function(kk) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(kk).length;
+           const ek = encodeURIComponent(kk);
+           let Ck = 0;
+           for (let Xk = 0; ek.length > Xk; Xk++) "%" === ek[Xk] ? (Ck += 1, Xk += 2) : Ck += 1;
+           return Ck
+         }(ek.json);
+         Ck > this._config.max_bytes || (this._entries.push({
+           step: ek.step,
+           bytes: Ck
+         }), this._totalBytes += Ck, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1313) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1007-L1018)

```diff
-     }
-     const vf = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       uf = new Set(["srcset", "imagesrcset"]),
-       qf = new Set(["to", "from", "by", "values"]),
-       zf = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       hf = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       of = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       nf = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       Jf = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       bf = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       Af = /^data:image\/(?!svg)/i,
-       Wf = "about:invalid";
+     };
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1316-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1021-L1027)

```diff
-       let {
-         hosts: QZ
-       } = fZ, aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const sZ = ZZ.trim();
-       if (/[\\\u0000-\u001f]/.test(sZ)) return !1;
-       if (!bf.test(sZ)) return !0;
-       let GZ;
+       if (!aC(kk) || 1 / 0 === kk || -1 / 0 === kk) return ek;
+       const Ck = Math.floor(kk);
+       return 0 > Ck ? ek : Ck
+     }
+     const Ko = kk => {
+       if ("string" != typeof kk) return kk;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1029-L1031)

```diff
-         GZ = new URL(sZ.startsWith("//") ? `https:${sZ}` : sZ)
-       } catch {
-         return !1
+         return JSON.parse(kk)
+       } catch (Sk) {
+         return kk
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1327) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1033-L1034)

```diff
-       return "data:" === GZ.protocol ? aZ ? "text/css" !== sZ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Af.test(sZ) : "blob:" === GZ.protocol || ("http:" === GZ.protocol || "https:" === GZ.protocol) && QZ.some((ZZ => GZ.hostname === ZZ || GZ.hostname.endsWith(`.${ZZ}`)))
-     }
+     };
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1036-L1042)

```diff
-     function Lf(ZZ, fZ) {
-       return ZZ.replace(hf, (function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         if (Sf(aZ.slice(0, 7).find((ZZ => "string" === typeof ZZ)), fZ, !0)) return ZZ;
-         const GZ = ZZ.slice(0, 4).toLowerCase();
-         return "url(" === GZ ? `url("${Wf}")` : "@imp" === GZ ? `@import "${Wf}"` : `"${Wf}"`
-       }))
+     function Qo(kk) {
+       return "string" == typeof kk || kk
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1334) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1046)

```diff
-       return Jf.test(ZZ.replace(hf, '""'))
+       return "string" == typeof kk ? kk : void 0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1372-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1049-L1060)

```diff
-     function Mf(ZZ) {
-       let fZ = "between";
-       for (let QZ = 0; QZ < ZZ.length; QZ++) {
-         const aZ = ZZ[QZ];
-         if ("/" === aZ && "*" === ZZ[QZ + 1]) {
-           if (QZ = ZZ.indexOf("*/", QZ + 2), -1 === QZ) return "open";
-           QZ++, fZ = "between"
-         } else if ('"' === aZ || "'" === aZ) {
-           for (QZ++; QZ < ZZ.length && ZZ[QZ] !== aZ && !/[\n\r\f]/.test(ZZ[QZ]); QZ++) "\\" === ZZ[QZ] && QZ++;
-           if (QZ >= ZZ.length) return "open";
-           fZ = "token"
-         } else "\\" === aZ ? (QZ++, fZ = "token") : ";" === aZ || "{" === aZ || "}" === aZ ? fZ = "between" : /\s/.test(aZ) || (fZ = "token")
+     function fo() {
+       return fo = WC((function*(kk) {
+         let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ck = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const ek = (new TextEncoder).encode(kk),
+             Ck = new globalThis.CompressionStream("gzip"),
+             Sk = Ck.writable.getWriter(),
+             Tk = Sk.write(ek).then((() => Sk.close())).catch((Xk = WC((function*(kk) {
+               try {
+                 yield Sk.abort(kk)
+               } catch (kk) {}
+               throw kk
+             })), function(kk) {
+               return Xk.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1065-L1072)

```diff
-     function Xf(ZZ, fZ) {
-       const QZ = Lf(ZZ, fZ);
-       if (ef(QZ) || "open" === Mf(QZ)) return "";
-       if (!QZ.includes("\\")) return QZ;
-       const aZ = function(ZZ) {
-         return ZZ.replace(nf, ((ZZ, fZ, QZ) => void 0 !== fZ ? String.fromCodePoint(Math.min(parseInt(fZ, 16), 1114111)) : null !== QZ && void 0 !== QZ ? QZ : ""))
-       }(QZ);
-       return Lf(aZ, fZ) !== aZ || ef(aZ) ? "" : QZ
+     function CT(kk) {
+       return function(kk) {
+         return zo.test(kk)
+       }(kk) || Wo.test(kk) || Ho.test(kk)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1075-L1077)

```diff
-     function df(ZZ, fZ) {
-       const QZ = of.test(ZZ) ? Xf(ZZ, fZ) : ZZ;
-       return QZ.split("/* rr_split */").every((ZZ => "between" === Mf(ZZ))) ? QZ : ""
+     function XT(kk) {
+       return kk.split("&", 129).length > 128
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1081-L1093)

```diff
-       if ("string" === typeof fZ) {
-         const aZ = ZZ.toLowerCase();
-         if (zf.has(aZ)) return null;
-         if (uf.has(aZ)) return function(ZZ, fZ) {
-           return ZZ.split(",").every((ZZ => {
-             const QZ = ZZ.trim().split(/\s+/)[0];
-             return void 0 === QZ || "" === QZ || Sf(QZ, fZ)
-           }))
-         }(fZ, QZ) ? fZ : null;
-         if (qf.has(aZ)) {
-           return fZ.split(";").every((ZZ => Sf(ZZ, QZ))) ? Ef("", fZ, QZ) : null
-         }
-         return vf.has(aZ) ? Sf(fZ, QZ) ? fZ : null : "_csstext" === aZ ? df(fZ, QZ) : of.test(fZ) ? Xf(fZ, QZ) : fZ
+       return CT(kk) || ek.includes(";") && function(kk) {
+         return kk.split(";").some((kk => CT(kk.split("=", 1)[0])))
+       }(ek) ? ao : Eo.test(ek) ? Ck ? VT(ek, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : ao : ek
+     }
+ 
+     function oT(kk, ek) {
+       const Ck = new URLSearchParams;
+       let Xk = !1,
+         Sk = !1;
+       for (const [Tk, wk] of new URLSearchParams(kk)) {
+         const kk = YT(Tk),
+           ik = YT(wk);
+         Xk || (Xk = kk !== Tk || ik !== wk);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1108)

```diff
-       if (Array.isArray(fZ)) return fZ.map((ZZ => Ef("", ZZ, QZ)));
-       if (null !== fZ && "object" === typeof fZ) {
-         const aZ = "style" === ZZ.toLowerCase(),
-           sZ = {};
-         for (const [ZZ, pZ] of Object.entries(fZ)) sZ[ZZ] = Ef(aZ ? "" : ZZ, pZ, QZ);
-         const {
-           id: GZ
-         } = sZ;
-         if ("number" === typeof GZ && QZ.styleTextIds.has(GZ))
-           for (const ZZ of ["textContent", "value"]) {
-             const fZ = sZ[ZZ];
-             "string" === typeof fZ && (sZ[ZZ] = df(fZ, QZ))
-           }
-         return sZ
+       return {
+         changed: Xk,
+         lastFieldSensitive: Sk,
+         serialized: Ck.toString()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1114-L1118)

```diff
-       const QZ = (ZZ, aZ) => {
-         if (null === ZZ || "object" !== typeof ZZ) return;
-         const sZ = ZZ;
-         if (fZ(sZ, aZ), Array.isArray(sZ.childNodes))
-           for (const fZ of sZ.childNodes) QZ(fZ, sZ.id)
+       if (!kk.includes("=")) return {
+         value: wT(kk, ek),
+         lastFieldSensitive: !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1120-L1124)

```diff
-       for (const aZ of ZZ) {
-         const ZZ = aZ.data;
-         if (aZ.type === tZ.b.FullSnapshot) QZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.node, null);
-         else if (aZ.type === tZ.b.IncrementalSnapshot && Array.isArray(null === ZZ || void 0 === ZZ ? void 0 : ZZ.adds))
-           for (const fZ of ZZ.adds) QZ(null === fZ || void 0 === fZ ? void 0 : fZ.node, null === fZ || void 0 === fZ ? void 0 : fZ.parentId)
+       const Ck = oT(kk, ek);
+       return {
+         value: Ck.changed ? Ck.serialized : kk,
+         lastFieldSensitive: Ck.lastFieldSensitive
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1128-L1147)

```diff
-     function Hf(ZZ) {
-       const fZ = new Set,
-         QZ = [];
-       tf(ZZ, ((ZZ, aZ) => {
-         let {
-           id: sZ,
-           tagName: GZ
-         } = ZZ;
-         "number" === typeof sZ && ("string" === typeof GZ && "style" === GZ.toLowerCase() && fZ.add(sZ), QZ.push({
-           id: sZ,
-           parentId: aZ
-         }))
-       }));
-       const aZ = new Set;
-       for (const {
-           id: sZ,
- ... (4 more removed lines; see GitHub link above)
+     function wT(kk, ek) {
+       return ek ? VT(kk, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Eo.test(kk) ? ao : kk
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1176-L1180)

```diff
-     function Tf(ZZ) {
-       const fZ = ZZ.attributes,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.rel,
-         aZ = null === fZ || void 0 === fZ ? void 0 : fZ.href;
-       return "link" === ZZ.tagName && "string" === typeof QZ && QZ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof aZ ? aZ : null
+     function iT(kk, ek, Ck) {
+       return "#" === kk ? !ek.fragment && (ek.fragment = !0) : "?" === kk && (ek.fragment ? "=" !== Ck && !ek.fragmentQuery && (ek.fragmentQuery = !0) : !ek.query && (ek.query = !0))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1502-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1183-L1197)

```diff
-     function Rf(ZZ) {
-       const fZ = new Map;
-       tf(ZZ, (ZZ => {
-         const QZ = Tf(ZZ);
-         null !== QZ && fZ.set(ZZ.id, QZ)
-       }));
-       const QZ = new Map;
-       for (const sZ of ZZ) {
-         const ZZ = sZ.data;
-         if (sZ.type === tZ.b.IncrementalSnapshot && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.source) === tZ.e.Mutation)
-           for (const sZ of null !== (aZ = ZZ.attributes) && void 0 !== aZ ? aZ : []) {
-             var aZ;
-             const ZZ = sZ.attributes._cssText,
-               GZ = fZ.get(sZ.id);
-             "string" !== typeof ZZ || void 0 === GZ || QZ.has(GZ) || QZ.set(GZ, ZZ)
+     function GT(kk, ek) {
+       var Ck;
+       if (kk.length > 8192 && Io.test(kk)) return ao;
+       const {
+         address: Xk,
+         suffix: Sk
+       } = ek.stripPunctuation ? function(kk) {
+         let ek = kk.length;
+         for (; ek > 0 && ".,;:!?)]}'".includes(kk[ek - 1]);) ek--;
+         return {
+           address: kk.slice(0, ek),
+           suffix: kk.slice(ek)
+         }
+       }(kk) : {
+         address: kk,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1199-L1200)

```diff
-       }
-       return QZ
+         }(Tk.hash);
+       if (XT(wk) || XT(Gk.head) || XT(null !== (Ck = Gk.tail) && void 0 !== Ck ? Ck : "")) return ao + Sk;
+       let Vk = !1;
+       (Tk.username || Tk.password) && (Tk.username = ao, Tk.password = "", Vk = !0);
+       const Yk = oT(wk, ek.allowNestedUrls);
+       Yk.changed && (Tk.search = Yk.serialized, Vk = !0);
+       const dk = TT(Gk.head, ek.allowNestedUrls),
+         uk = null === Gk.tail ? null : (Kk = Gk.tail, dk.lastFieldSensitive ? {
+           value: "" === Kk ? "" : ao,
+           lastFieldSensitive: !0
+         } : TT(Kk, ek.allowNestedUrls));
+       var Kk;
+       const Qk = null === uk ? dk.value : `${dk.value}?${uk.value}`;
+       Qk !== Tk.hash.slice(1) && (Tk.hash = Qk, Vk = !0);
+       const Jk = ik ? null != uk ? uk : dk : Yk;
+       return (Vk ? YT(Tk.toString()) : Xk) + (Jk.lastFieldSensitive ? "" : Sk)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1203-L1206)

```diff
-     function mf(ZZ, fZ, QZ) {
-       var aZ;
-       if ("string" === typeof ZZ) {
-         if (!fZ) return ZZ;
+     function VT(kk, ek) {
+       return kk.replace(ho, (Ck => function(kk, ek) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1558-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1558-L1574) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1208)

```diff
-           return ZZ.replace(Of, "$1-webkit-mask-clip: $3; $2")
+           if (!kk.includes("://")) return [];
+           const ek = [...kk.matchAll(to)].map((kk => kk.index)),
+             Ck = [],
+             Xk = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Sk = 0,
+             Tk = !1,
+             wk = "";
+           for (let ik = 0; kk.length > ik && ek.length > Sk; ik++) {
+             ek[Sk] === ik && (ik > 0 && "=" !== wk && Ck.push(ik), Sk++);
+             const Gk = kk[ik];
+             iT(Gk, Xk, wk) ? (wk = Gk, Tk = !0) : Tk && "=&".includes(Gk) && (wk = Gk)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1576-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1210-L1218)

```diff
-         return null === QZ.pointer ? aZ : function(ZZ, fZ) {
-           return ZZ.replace(Df, (ZZ => ZZ.replace(Yf, ((ZZ, QZ, aZ) => {
-             const sZ = QZ.toLowerCase(),
-               GZ = Pf[fZ][sZ];
-             if (void 0 === aZ) return "none" === GZ ? Vf : kf;
-             const pZ = aZ.toLowerCase();
-             return Uf[sZ].includes(pZ) ? pZ === GZ ? kf : Vf : ZZ
-           }))))
-         }(aZ, QZ.pointer)
+         if (0 === Ck.length) return GT(kk, ek);
+         let Xk = "",
+           Sk = 0;
+         for (const Tk of Ck) Xk += GT(kk.slice(Sk, Tk), cS(cS({}, ek), {}, {
+           stripPunctuation: !1
+         })), Sk = Tk;
+         return Xk + GT(kk.slice(Sk), ek)
+       }(Ck, cS(cS({}, ek), {}, {
+         stripPunctuation: ek.stripPunctuation && Ck.length !== kk.length
+       }))))
+     }
+ 
+     function YT(kk) {
+       return kk.replace(Lo, ao)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1220-L1226)

```diff
-       if (Array.isArray(ZZ)) {
-         let fZ = !1;
-         const aZ = ZZ.map((ZZ => {
-           const aZ = mf(ZZ, !1, QZ);
-           return fZ ||= aZ !== ZZ, aZ
-         }));
-         return fZ ? aZ : ZZ
+       return ek % 10 == 0
+     }
+ 
+     function uT(kk) {
+       const ek = [];
+       for (let Tk = Fo.exec(kk); null !== Tk; Tk = Fo.exec(kk)) ek.push({
+         digits: Tk[0],
+         start: Tk.index,
+         end: Tk.index + Tk[0].length
+       });
+       let Ck = "",
+         Xk = 0,
+         Sk = 0;
+       for (; ek.length > Sk;) {
+         let Tk = "",
+           wk = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1619-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1228-L1264)

```diff
-       if (null === ZZ || "object" !== typeof ZZ) return ZZ;
-       const sZ = function(ZZ, fZ) {
-           const QZ = ZZ.attributes,
-             aZ = Tf(ZZ),
-             sZ = null !== aZ && void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ._cssText) ? fZ.sheets.get(aZ) : void 0;
-           return void 0 === sZ ? ZZ : {
-             ...ZZ,
-             attributes: {
-               ...QZ,
-               _cssText: sZ
-             }
-           }
-         }(ZZ, QZ),
-         {
-           id: GZ
-         } = sZ,
- ... (21 more removed lines; see GitHub link above)
+       return Ck + kk.slice(Xk)
+     }
+     const KT = {}.propertyIsEnumerable;
+ 
+     function QT(kk, ek) {
+       try {
+         return xT(kk, ek, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (kk) {
+         return []
+       }
+     }
+ 
+     function JT(kk, ek, Ck, Xk) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1266-L1277)

```diff
-           return ZZ.map((ZZ => {
-             if (ZZ.type !== tZ.b.FullSnapshot && ZZ.type !== tZ.b.IncrementalSnapshot) return ZZ;
-             const fZ = mf(ZZ.data, !1, QZ);
-             return fZ === ZZ.data ? ZZ : {
-               ...ZZ,
-               data: fZ
-             }
-           }))
-         }(function(ZZ, fZ) {
-           const QZ = {
-             hosts: fZ,
-             styleTextIds: Hf(ZZ)
+           if (typeof BigInt > "u") return {
+             stringValue: String(kk)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1279-L1334)

```diff
-           return ZZ.map((ZZ => ZZ.type === tZ.b.Meta ? ZZ : {
-             ...ZZ,
-             data: Ef("data", ZZ.data, QZ)
-           }))
-         }(fZ, GZ), QZ);
-         return new jf(ZZ, rZ, aZ, sZ, pZ, yZ)
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         var pZ, yZ, rZ, NZ;
-         this.domClock = QZ, this.canvasSelectors = aZ, this.videoLayer = sZ, this.replayer = void 0, this.pausedAnimations = new Kf, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pZ = n … [truncated]
-           root: ZZ,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const Ck = BigInt(kk).toString();
+           return kk >= 0x8000000000000000 || -0x8000000000000000 > kk ? (null == ek || ek.debug(`Attribute ${Ck} is outside the int64 range; encoding it as a string`), {
+             stringValue: Ck
+           }) : {
+             intValue: Ck
+           }
+         }
+         return {
+           doubleValue: kk
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const ZZ = this.replayer.iframe.contentDocument,
-           fZ = null === ZZ ? null : function(ZZ, fZ) {
-             for (const QZ of fZ) {
-               const fZ = ZZ.querySelector(QZ);
-               if (null !== fZ) return fZ
+       if ("string" == typeof kk) return {
+         stringValue: SS(kk)
+       };
+       if ("function" == typeof kk) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof kk) return {
+         stringValue: String(kk)
+       };
+       if ("object" == typeof kk && null !== kk) {
+         if (Ck.ancestors.has(kk)) return {
+           stringValue: "[Circular]"
+         };
+         if (Xk >= 20) return {
+           stringValue: CS
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1705-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1343-L1364)

```diff
-             return null
-           }(ZZ, this.canvasSelectors),
-           QZ = this.videoLayer.element;
-         null !== fZ ? (QZ.previousSibling !== fZ && fZ.after(QZ), QZ.style.display = "", QZ.style.left = `${fZ.offsetLeft}px`, QZ.style.top = `${fZ.offsetTop}px`, QZ.style.width = `${fZ.offsetWidth}px`, QZ.style.height = `${fZ.offsetHeight}px`) : QZ.style.display = "none"
-       }
-     }
-     const Bf = {
-       width: 1280,
-       height: 720
-     };
-     class ZQ {
-       constructor(ZZ, fZ) {
-         this.root = ZZ, this.onViewportChanged = fZ, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ZZ.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ZZ)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: xT(kk, ek, Ck, Xk + 1)
+             }
+           }
+         } finally {
+           Ck.ancestors.delete(kk)
+         }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1366-L1373)

```diff
-       fit() {
-         var ZZ;
-         const fZ = null !== (ZZ = this.viewport) && void 0 !== ZZ ? ZZ : Bf,
-           QZ = this.root.getBoundingClientRect(),
-           aZ = Math.min(QZ.width / fZ.width, QZ.height / fZ.height),
-           sZ = (QZ.width - fZ.width * aZ) / 2,
-           GZ = (QZ.height - fZ.height * aZ) / 2;
-         this.element.style.transform = `translate(${sZ}px, ${GZ}px) scale(${aZ})`
+       return {
+         stringValue: SS(String(kk))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1376-L1405)

```diff
-     class fQ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qf;
-         this.urls = void 0, this.urls = new sf(ZZ, "video URLs", fZ, QZ)
-       }
-       reset(ZZ) {
-         this.urls.reset(ZZ.flatMap((ZZ => {
-           var fZ;
-           return null !== (fZ = function(ZZ) {
-             return "url" in ZZ ? null === ZZ.url ? null : {
-               sequence: ZZ.sequence,
-               url: ZZ.url
-             } : void 0 === ZZ.partUrls ? null : {
-               sequence: ZZ.sequence,
-               partUrls: ZZ.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function PT(kk, ek, Ck, Xk) {
+       const Sk = [],
+         Tk = Math.min(kk.length, 1e3);
+       let wk = 0;
+       for (; Tk > wk && Ck.remainingNodes > 0; wk++) try {
+         const Tk = wk in kk ? kk[wk] : void 0;
+         if (ZC(Tk)) continue;
+         Sk.push(JT(Tk, ek, Ck, Xk))
+       } catch (kk) {
+         Sk.push({
+           stringValue: XS
+         })
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1408)

```diff
-     async function QQ(ZZ, fZ, QZ) {
+ 
+     function xT(kk, ek, Ck, Xk) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1410-L1416)

```diff
-       let sZ = ZZ.length,
-         GZ = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ZZ.length)
-       }, (() => (async () => {
-         for (; GZ < sZ;) {
-           const yZ = GZ++;
+       for (const Tk in kk)
+         if (KT.call(kk, Tk)) {
+           if (!Tk) {
+             null == ek || ek.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (Sk.length >= 1e3 || 0 >= Ck.remainingNodes) {
+             null == ek || ek.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1418)

```diff
-             aZ[yZ] = await fZ(ZZ[yZ], QZ)
+             const wk = kk[Tk];
+             if (fC(wk) || lC(wk)) continue;
+             Sk.push({
+               key: SS(Tk),
+               value: JT(wk, ek, Ck, Xk)
+             })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1420-L1421)

```diff
-             if (QZ.aborted) throw pZ;
-             console.warn(`Replay video part ${yZ} failed to load; playing the parts before it.`, pZ), sZ = Math.min(sZ, yZ)
+             Sk.push({
+               key: SS(Tk),
+               value: {
+                 stringValue: XS
+               }
+             })
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1423-L1424)

```diff
-         }
-       })()))), aZ.slice(0, sZ)
+         } return Sk
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1427-L1493)

```diff
-     function aQ(ZZ) {
-       const fZ = [];
-       let QZ = 0;
-       for (const gZ of ZZ) fZ.push(QZ), QZ += gZ.byteLength;
-       let aZ = 0;
-       const sZ = QZ => {
-           for (; fZ[aZ] > QZ;) aZ--;
-           for (; aZ + 1 < fZ.length && fZ[aZ + 1] <= QZ;) aZ++;
-           return ZZ[aZ][QZ - fZ[aZ]]
-         },
-         GZ = ZZ => sZ(ZZ) * 2 ** 24 + 65536 * sZ(ZZ + 1) + 256 * sZ(ZZ + 2) + sZ(ZZ + 3);
-       let pZ = 0,
-         yZ = !1,
-         rZ = !1,
-         NZ = 0;
-       for (; pZ + 8 <= QZ;) {
- ... (51 more removed lines; see GitHub link above)
+     function cT(kk, ek, Ck) {
+       return cS(cS(cS(cS({}, oS({}, kk.resourceAttributes)), {}, {
+         "service.name": kk.serviceName || "unknown_service"
+       }, kk.environment && {
+         "deployment.environment": kk.environment
+       }), kk.serviceVersion && {
+         "service.version": kk.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": ek,
+         "telemetry.sdk.version": Ck
+       })
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1497)

```diff
-       return `${ZZ}/${fZ}`
+       const Ck = oS({}, kk),
+         Xk = {};
+       for (const Sk of AT)({}).hasOwnProperty.call(Ck, Sk) && (Xk[Sk] = Ck[Sk], delete Ck[Sk]);
+       return [...QT(Ck, ek), ...QT(Xk, ek)]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1501-L1510)

```diff
-       const fZ = function(ZZ) {
-         return ZZ.map(((fZ, QZ) => {
-           const aZ = ZZ[QZ + 1];
-           return void 0 === aZ ? fZ.endMs : Math.min(fZ.endMs, aZ.startMs)
-         }))
-       }(ZZ);
-       return ZZ.map(((ZZ, QZ) => ({
-         ...ZZ,
-         endMs: fZ[QZ]
-       }))).filter((ZZ => ZZ.endMs > ZZ.startMs))
+       try {
+         return SS(String(kk))
+       } catch (kk) {
+         return XS
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1513-L1522)

```diff
-     function rQ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length - 1;
-       for (; QZ <= aZ;) {
-         const sZ = QZ + aZ >> 1,
-           GZ = ZZ[sZ];
-         if (fZ < GZ.startMs) aZ = sZ - 1;
-         else {
-           if (!(fZ >= GZ.endMs)) return GZ;
-           QZ = sZ + 1
+     function nT(kk, ek, Ck, Xk) {
+       const Sk = kk.level || "info",
+         {
+           text: Tk,
+           number: wk
+         } = RT[Sk] || lT,
+         ik = function() {
+           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(kk) + "000000"
+         }(aC(Xk) ? Xk : void 0),
+         Gk = {};
+       ek.distinctId && (Gk.posthogDistinctId = ek.distinctId), ek.sessionId && (Gk.sessionId = ek.sessionId), ek.windowId && (Gk["window.id"] = ek.windowId), ZC(ek.sessionStartTimestamp) || (Gk.sessionStartTimestamp = String(ek.sessionStartTimestamp)), ZC(ek.lastActivityTimestamp … [truncated]
+       const Vk = cS({}, Gk),
+         Yk = kk.attributes;
+       if (Yk) {
+         let kk = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1525)

```diff
-       return null
+       const dk = {
+         timeUnixNano: ik,
+         observedTimeUnixNano: ik,
+         severityNumber: wk,
+         severityText: Tk,
+         body: {
+           stringValue: pT(kk.body)
+         },
+         attributes: QT(Vk, Ck)
+       };
+       return kk.trace_id && (dk.traceId = kk.trace_id), kk.span_id && (dk.spanId = kk.span_id), lC(kk.trace_flags) || (dk.flags = kk.trace_flags), dk
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1528-L1529)

```diff
-     function NQ(ZZ, fZ) {
-       return (fZ - ZZ.startMs) / 1e3
+     function fT(kk, ek, Ck) {
+       return cT(kk, ek, Ck)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1532-L1533)

```diff
-     function gQ(ZZ) {
-       return Math.max(.4, .1 * ZZ)
+     function ZT(kk, ek, Ck, Xk) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: yT(ek)
+           },
+           scopeLogs: [{
+             scope: {
+               name: Ck,
+               version: Xk
+             },
+             logRecords: kk
+           }]
+         }]
+       }
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1535-L1560)

```diff
- 
-     function IQ(ZZ) {
-       return Math.max(.0625, Math.min(16, ZZ))
-     }
-     class CQ {
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         this.still = fZ, this.clock = QZ, this.frameDurationS = aZ, this.wallNowMs = sZ, this.onLoadFailed = pZ, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new GQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = yQ(ZZ), this.segmentUrls = new fQ(GZ), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var aT = class {
+       constructor(kk) {
+         this._onFire = kk, this._firesAt = 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1562-L1564)

```diff
-       failedAt(ZZ) {
-         const fZ = rQ(this.segments, ZZ);
-         return null !== fZ && this.failed.has(fZ.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1566-L1568)

```diff
-       replaceSegments(ZZ, fZ) {
-         for (const QZ of this.slots.values()) this.release(QZ);
-         this.slots.clear(), this.failed.clear(), this.segments = yQ(ZZ), this.segmentUrls.reset(this.segments), this.still = fZ
+       arm(kk) {
+         this.clear(), this._firesAt = Date.now() + kk, this._timer = uS((() => {
+           this._timer = void 0, this._onFire()
+         }), kk)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1570-L1590)

```diff
-       update(ZZ) {
-         var fZ, QZ;
-         this.segmentUrls.update(this.segments, ZZ, this.clock.speed);
-         const aZ = rQ(this.segments, ZZ),
-           sZ = function(ZZ, fZ) {
-             const QZ = ZZ.find((ZZ => ZZ.startMs > fZ));
-             return void 0 === QZ ? null : QZ.startMs - fZ <= ("parts" in QZ ? 15e3 : 8e3) ? QZ : null
-           }(this.segments, ZZ);
-         this.evictExcept([aZ, sZ, null !== (fZ = null === (QZ = this.shown) || void 0 === QZ ? void 0 : QZ.segment) && void 0 !== fZ ? fZ : null]), null !== sZ && this.getSlot(sZ), this.showStill(null === aZ ? function(ZZ, fZ, QZ) {
-           if (null === fZ) return null;
-           const aZ = ZZ.at(-1);
-           return void 0 === aZ ? QZ >= fZ.atMs - 1e4 ? fZ : null : QZ >= aZ.endMs && Math.abs(fZ.atMs - aZ.endMs) <= 1e4 ? fZ : null
-         }(this.segments, this.still, ZZ) : null);
-         const GZ = null === aZ ? null : this.getSlot(aZ);
-         if (null !== GZ) {
-           this.sync(GZ, NQ(GZ.segment, ZZ)), GZ.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !GZ.video.seeking && this.show(GZ);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(kk) {
+         this._timer && Date.now() + kk <= this._firesAt || this.arm(kk)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: ZZ,
-           sumAbsDriftMs: fZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: aZ,
-           seeks: sZ
-         } = this.stats;
-         return {
-           frames: ZZ,
-           meanAbsDriftMs: 0 === ZZ ? 0 : fZ / ZZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: 0 === ZZ ? 1 : aZ / ZZ,
-           seeks: sZ
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function qT() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function bT(kk, ek, Ck, Xk) {
+       const Sk = Math.min(Math.max(0, ek - 1), 6),
+         Tk = kk * Math.pow(2, Sk);
+       return Math.round((void 0 === Xk ? Tk : Math.min(Tk, Math.max(Xk, kk))) * Ck)
+     }
+     var rT = class {
+       constructor(kk, ek, Ck, Xk, Sk) {
+         let Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           wk = arguments.length > 6 ? arguments[6] : void 0;
+         var ik;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(GC.LogsQueue, [])
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1620-L1622)

```diff
-       destroy() {
-         for (const ZZ of this.slots.values()) this.release(ZZ);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1624-L1684)

```diff
-       sync(ZZ, fZ) {
-         const {
-           video: QZ
-         } = ZZ;
-         if (QZ.seeking) return;
-         const {
-           playing: aZ,
-           speed: sZ
-         } = this.clock, GZ = aZ && sZ < 16, pZ = function(ZZ) {
-           let {
-             targetS: fZ,
-             currentS: QZ,
-             playing: aZ,
-             speed: sZ,
-             frameDurationS: GZ
-           } = ZZ;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(kk, ek) {
+         var Ck;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == kk ? void 0 : kk.body)) return;
+         const Xk = this._runBeforeSend(kk);
+         if (null === Xk) return;
+         if (!Xk.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1686-L1690)

```diff
-           segment: ZZ,
-           video: sZ,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: nT(Xk, null !== (Ck = null == ek ? void 0 : ek.context) && void 0 !== Ck ? Ck : this._getContext(), this._logger, null == ek ? void 0 : ek.occurredAtMs)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1692-L1708)

```diff
-         return null !== QZ ? this.playBlob(GZ, QZ) : null !== aZ && ("url" in aZ ? sZ.src = aZ.url : this.loadParts(GZ, aZ.partUrls)), sZ.addEventListener("seeked", (() => {
-           if (null !== GZ.seekStartedWallMs) {
-             const ZZ = (this.wallNowMs() - GZ.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ZZ), GZ.seekStartedWallMs = null
-           }
-         })), sZ.addEventListener("loadeddata", (() => {
-           this.slots.get(ZZ.sequence) === GZ && this.failed.delete(ZZ.sequence)
-         })), sZ.addEventListener("error", (() => {
-           this.slots.get(ZZ.sequence) === GZ && (console.error(`Replay video segment ${ZZ.sequence} failed to load.`, sZ.error), this.markFailed(ZZ))
-         })), this.watchFrames(GZ), this.element.appendChild(sZ), this.slots.set(ZZ.sequence, GZ), GZ
-       }
-       loadParts(ZZ, fZ) {
-         this.blobs.load(ZZ.segment.sequence, fZ, ZZ.abort.signal).then((fZ => {
-           if (this.slots.get(ZZ.segment.sequence) === ZZ) return null === fZ ? (console.error(`Replay video segment ${ZZ.segment.sequence} has no playable parts.`), void this.markFailed(ZZ.segment)) : void this.playBlob(ZZ, fZ)
-         }), (fZ => {
-           this.slots.get(ZZ.segment.sequence) === ZZ && (console.error(`Replay video segment ${ZZ.segment.sequence} failed to load.`, fZ), this.markFailed(ZZ.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(Sk)))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1710-L1714)

```diff
-       playBlob(ZZ, fZ) {
-         ZZ.objectUrl = URL.createObjectURL(fZ), ZZ.video.src = ZZ.objectUrl
-       }
-       markFailed(ZZ) {
-         this.failed.add(ZZ.sequence), this.onLoadFailed()
+       _runBeforeSend(kk) {
+         const ek = this._config.beforeSend;
+         if (!ek) return kk;
+         const Ck = AC(ek) ? ek : [ek];
+         let Xk = kk;
+         for (const Sk of Ck) try {
+           const kk = Sk(Xk);
+           if (!kk) return this._logger.info("Log was rejected in beforeSend function"), null;
+           Xk = kk
+         } catch (kk) {
+           return this._logger.error("Error in beforeSend function for log:", kk), null
+         }
+         return Xk
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1716-L1720)

```diff
-       showStill(ZZ) {
-         const fZ = null !== ZZ && ZZ.url !== this.failedStillUrl ? ZZ : null;
-         null !== fZ && this.stillImage.getAttribute("src") !== fZ.url && (this.stillImage.src = fZ.url);
-         const QZ = null !== fZ && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         QZ !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", QZ), this.stillShown = QZ)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const kk = Date.now(),
+           ek = kk - this._intervalWindowStart;
+         return this._rateCapWindowMs > ek && ek >= 0 || (this._intervalWindowStart = kk, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var kk = this;
+         return WC((function*() {
+           if (!kk._instance.isDisabled) return kk._flushPromise || (kk._flushPromise = kk._flushInner().finally((() => {
+             kk._flushPromise = null
+           }))), kk._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var kk = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1722-L1724)

```diff
-       show(ZZ) {
-         var fZ;
-         this.shown !== ZZ && (null === (fZ = this.shown) || void 0 === fZ || fZ.video.classList.remove("brv-video-shown"), null === ZZ || void 0 === ZZ || ZZ.video.classList.add("brv-video-shown"), this.shown = ZZ)
+       _persistQueueAdvance(kk) {
+         var ek = this;
+         return WC((function*() {
+           var Ck;
+           const Xk = Math.max(0, kk - ek._evictedSinceAdvance),
+             Sk = null !== (Ck = ek._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== Ck ? Ck : [];
+           ek._instance.setPersistedProperty(GC.LogsQueue, Sk.slice(Xk)), yield ek._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1726-L1727)

```diff
-       evictExcept(ZZ) {
-         for (const [fZ, QZ] of this.slots) ZZ.includes(QZ.segment) || (this.release(QZ), this.slots.delete(fZ))
+       _buildResourceAttributes() {
+         return fT(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1729-L1730)

```diff
-       release(ZZ) {
-         this.shown === ZZ && (this.shown = null), ZZ.abort.abort(), ZZ.video.pause(), ZZ.video.removeAttribute("src"), ZZ.video.load(), ZZ.video.remove(), null !== ZZ.objectUrl && URL.revokeObjectURL(ZZ.objectUrl)
+       _enqueue(kk) {
+         var ek;
+         if (this._instance.optedOut) return;
+         const Ck = null !== (ek = this._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== ek ? ek : [];
+         this._maxQueueSize > Ck.length || (Ck.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Ck.push(kk), this._instance.setPersistedProperty(GC.LogsQueue, Ck), this._maxBufferSize > Ck.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(bT(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const kk = this._instance.getPersistedProperty(GC.LogsQueue);
+         return !!kk && kk.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1732-L1756)

```diff
-       watchFrames(ZZ) {
-         const {
-           video: fZ
-         } = ZZ;
-         if ("function" !== typeof fZ.requestVideoFrameCallback) return;
-         const QZ = (aZ, sZ) => {
-           if (!this.slots.has(ZZ.segment.sequence)) return;
-           const GZ = fZ.ownerDocument.defaultView,
-             pZ = null === GZ ? 0 : GZ.performance.timeOrigin - performance.timeOrigin,
-             yZ = NQ(ZZ.segment, this.clock.timeAtWall(sZ.expectedDisplayTime + pZ)),
-             rZ = this.lastPresented,
-             NZ = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== rZ && rZ.slot === ZZ && NZ && this.clock.playing && sZ.mediaTime > rZ.mediaTimeS) {
-             const ZZ = Math.abs(function(ZZ, fZ, QZ) {
-               return QZ < ZZ ? 1e3 * (QZ - ZZ) : 1e3 * Math.max(0, QZ - fZ)
-             }(rZ.mediaTimeS, sZ.mediaTime, rZ.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (kk => {
+           this._consecutiveFlushFailures++, this._flushJitter = qT(), this._logger.error("PostHog logs flush failed:", kk)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1759-L1798)

```diff
-     const KQ = 1 / 30,
-       vQ = ["#noa-canvas", "#noa-container"];
-     class uQ {
-       constructor(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
-         let gZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.oC);
-           const ZZ = performance.now();
-           this.applySkips();
-           const fZ = this.clock.timeMs();
-           this.annotations.update(fZ, this.clock.speed), this.videoLayer.update(fZ), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(fZ)) : this.domLayer.update(fZ, this.clock.playing, ZZ);
-           const QZ = this.getState();
-           (null === this.lastState || function(ZZ, fZ) {
-             return Object.keys(ZZ).some((QZ => "positionMs" === QZ ? Math.floor(ZZ.positionMs / 1e3) !== Math.floor(fZ.positionMs / 1e3) : ZZ[QZ] !== fZ[QZ]))
-           }(QZ, this.lastState)) && this.emitState(QZ)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function LT(kk, ek, Ck, Xk) {
+       let Sk = "";
+       return Xk && (Sk = Object.keys(Xk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(Xk[kk])}`)).join(",")), `${kk}\0${ek}\0${null!=Ck?Ck:""}\0${Sk}`
+     }
+     var zT = class {
+       constructor(kk, ek, Ck) {
+         this._instance = kk, this._config = ek, this._logger = Ck, this._series = new Map, this._flushTimer = new aT((() => this.flush().catch((kk => {
+           this._logger.error("Metrics flush failed:", kk)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new wS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Ck = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: kk,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(kk, ek, Ck) {
+         this._capture({
+           name: kk,
+           type: "gauge",
+           value: ek,
+           unit: null == Ck ? void 0 : Ck.unit,
+           attributes: null == Ck ? void 0 : Ck.attributes
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(kk, ek, Ck) {
+         this._capture({
+           name: kk,
+           type: "histogram",
+           value: ek,
+           unit: null == Ck ? void 0 : Ck.unit,
+           attributes: null == Ck ? void 0 : Ck.attributes
+         })
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var kk = this;
+         const ek = this._flushPromise,
+           Ck = function() {
+             var Ck = WC((function*() {
+               ek && (yield ek.catch((() => {}))), yield kk._doFlush()
+             }));
+             return function() {
+               return Ck.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Ck && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Ck, Ck
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1812-L1814)

```diff
-       subscribe(ZZ) {
-         return this.listeners.add(ZZ), ZZ(this.getState()), () => {
-           this.listeners.delete(ZZ)
+       _fold(kk, ek) {
+         switch (kk.type) {
+           case "count":
+             var Ck;
+             kk.total = (null !== (Ck = kk.total) && void 0 !== Ck ? Ck : 0) + ek;
+             break;
+           case "gauge":
+             kk.last = ek;
+             break;
+           case "histogram": {
+             kk.hist || (kk.hist = {
+               count: 0,
+               sum: 0,
+               min: ek,
+               max: ek,
+               bucketCounts: new Array(MT.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1817-L1827)

```diff
-       getState() {
-         const ZZ = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ZZ),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ZZ),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(kk) {
+         const ek = this._config.beforeSend;
+         if (!ek) return kk;
+         const Ck = AC(ek) ? ek : [ek];
+         let Xk = kk;
+         for (const Sk of Ck) try {
+           const kk = Sk(Xk);
+           if (!kk) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           Xk = kk
+         } catch (kk) {
+           return this._logger.error("Error in beforeSend function for metric:", kk), null
+         }
+         return Xk
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const hT = function(kk) {
+         let {
+           debugEnabled: ek
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ck = {
+           _log(Ck) {
+             let Xk;
+             try {
+               Xk = typeof window > "u" ? void 0 : window
+             } catch (kk) {
+               return
+             }
+             for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
+             Xk && (Sk.DEBUG || Xk.POSTHOG_DEBUG || ek) && !lC(Xk.console) && Xk.console && ("__rrweb_original__" in Xk.console[Ck] ? Xk.console[Ck].__rrweb_original__ : Xk.console[Ck])(kk, ...wk)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(kk) {
+       return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
+     }), Number.isInteger || (Number.isInteger = function(kk) {
+       return aC(kk) && isFinite(kk) && Math.floor(kk) === kk
+     });
+     var kw = class kk {
+         constructor(kk) {
+           if (this.bytes = kk, 16 !== kk.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(ek, Ck, Xk, Sk) {
+           if (!Number.isInteger(ek) || !Number.isInteger(Ck) || !Number.isInteger(Xk) || !Number.isInteger(Sk) || 0 > ek || 0 > Ck || 0 > Xk || 0 > Sk || ek > 0xffffffffffff || Ck > 4095 || Xk > 1073741823 || Sk > 4294967295) throw new RangeError("invalid field value");
+           const Tk = new Uint8Array(16);
+           return Tk[0] = ek / Math.pow(2, 40), Tk[1] = ek / Math.pow(2, 32), Tk[2] = ek / Math.pow(2, 24), Tk[3] = ek / Math.pow(2, 16), Tk[4] = ek / 256, Tk[5] = ek, Tk[6] = 112 | Ck >>> 8, Tk[7] = Ck, Tk[8] = 128 | Xk >>> 24, Tk[9] = Xk >>> 16, Tk[10] = Xk >>> 8, Tk[11] = Xk, T … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let Sw;
+     const ow = () => Tw().toString(),
+       Tw = () => (Sw || (Sw = new ew)).generate();
+     let ww = "";
+     const iw = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let Gw = null;
+     const Vw = {
+       _is_supported() {
+         if (!fC(Gw)) return Gw;
+         if (Gw = !1, kC) try {
+           const kk = `__ph_cookie_support_${ow()}`;
+           Vw._set(kk, "xyz"), Gw = '"xyz"' === FT(kk), Vw._remove(kk)
+         } catch (Xk) {
+           Gw = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let Yw = null;
+     const dw = {
+         _is_supported() {
+           if (!fC(Yw)) return Yw;
+           let kk = !0;
+           if (lC(Ne)) kk = !1;
+           else try {
+             const ek = "__mplssupport__";
+             dw._set(ek, "xyz"), '"xyz"' !== dw._get(ek) && (kk = !1), dw._remove(ek)
+           } catch (Sk) {
+             kk = !1
+           }
+           return kk || DT.error("localStorage unsupported; falling back to cookie store"), Yw = kk, kk
+         },
+         _error(kk) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var Zw = class {
+       constructor(kk) {
+         this._instance = kk
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1848-L1849)

```diff
-       seekToPosition(ZZ) {
-         this.seekToTime(this.timeline.toTime(ZZ))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1851-L1852)

```diff
-       seekBy(ZZ) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ZZ)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1854-L1855)

```diff
-       stepFrame(ZZ) {
-         this.clock.pause(), this.seekBy(ZZ * KQ * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1857-L1859)

```diff
-       setSpeed(ZZ) {
-         var fZ;
-         this.clock.setSpeed(ZZ), null === (fZ = this.domLayer) || void 0 === fZ || fZ.setSpeed(ZZ), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```
