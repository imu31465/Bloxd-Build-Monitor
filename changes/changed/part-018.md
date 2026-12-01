# Changed — Bundle Modifications Report (Part 018 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `18 / 77` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 34. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1386-L1387` → after: `L1180-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1180-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1180-L1255) · [Before (L1386-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1386-L1387)

```diff
-         enumerable: !1,
-         configurable: !0
+         children: [(0, mF.jsx)(ZF.f, {
+           children: Vj(WF, jF, nF, dF, KF)
+         }), (0, mF.jsxs)("div", {
+           className: "ShootingResultsScore FullyFancyText",
+           children: [nF && (0, mF.jsxs)(mF.Fragment, {
+             children: [(0, mF.jsx)("span", {
+               className: "ShootingResultsTeam",
+               children: BF("Red")
+             }), (0, mF.jsx)("b", {
+               style: DF("Red", "tdm"),
+               children: RF
+             }), (0, mF.jsx)("span", {
+               className: "ShootingResultsDash",
+               children: "\u2013"
+             }), (0, mF.jsx)("b", {
+               style: DF("Blue", "tdm"),
+ ... (60 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1389-L1405` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1257) · [Before (L1389-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1389-L1405)

```diff
-     }();
-     var AC = lC(42360),
-       KC = lC(40814),
-       LC = lC(42459);
-     let vC = !1;
-     ! function() {
-       function CC(CC, DC, lC, oC) {
-         let aC, PC = 1;
-         1 === oC ? aC = new Float32Array(DC * lC * 4) : 2 === oC ? (aC = new Uint16Array(DC * lC * 4), PC = 15360) : aC = 7 === oC ? new Uint32Array(DC * lC * 4) : new Uint8Array(DC * lC * 4);
-         for (let AC = 0; AC < DC; AC++)
-           for (let oC = 0; oC < lC; oC++) {
-             const lC = 3 * (oC * DC + AC),
-               KC = 4 * (oC * DC + AC);
-             aC[KC + 0] = CC[lC + 0], aC[KC + 1] = CC[lC + 1], aC[KC + 2] = CC[lC + 2], aC[KC + 3] = PC
-           }
-         return aC
- ... (1 more removed lines; see GitHub link above)
+     }));
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1407-L1418` → after: `L1259-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1259-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1259-L1268) · [Before (L1407-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1407-L1418)

```diff
-       function DC(CC) {
-         return function(DC, lC, oC, aC, PC, KC, LC, vC) {
-           let bC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const hC = CC ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             kC = CC ? 10 : 11,
-             QC = new AC.c(this, kC);
-           QC.baseWidth = lC, QC.baseHeight = oC, QC.baseDepth = aC, QC.width = lC, QC.height = oC, QC.depth = aC, QC.format = PC, QC.type = cC, QC.generateMipMaps = KC, QC.samplingMode = vC, CC ? QC.is3D = !0 : QC.is2DArray = !0, this._doNotHandleContextLost || (QC._bufferView =  … [truncated]
-           const rC = this._getSamplingParameters(vC, KC);
-           return this._gl.texParameteri(hC, this._gl.TEXTURE_MAG_FILTER, rC.mag), this._gl.texParameteri(hC, this._gl.TEXTURE_MIN_FILTER, rC.min), KC && this._gl.generateMipmap(hC), this._bindTextureDirectly(hC, null), this._internalTexturesCache.push(QC), QC
-         }
-       }
+     function Vj(FF, jF, pF, HF, oF) {
+       const [, vF, WF, tF, , KF] = jF;
+       return HF && pF ? FF(`${JF}teamWins`, {
+         team: OF(tF) ? FF(hF[tF]) : tF
+       }) : HF ? "" === KF ? FF(`${JF}matchOver`) : FF(`${JF}playerWins`, {
+         name: oF(KF)
+       }) : "win" === vF ? FF(`${JF}victory`) : pF || 0 === WF ? FF(`${JF}defeat`) : WF <= Mj.length ? FF(Mj[WF - 1]) : FF(`${JF}placeNth`, {
+         place: String(WF)
+       })
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1420-L1465` → after: `L1270-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1270-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1270-L1278) · [Before (L1420-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1420-L1465)

```diff
-       function lC(CC) {
-         return function(DC, lC, oC, aC) {
-           let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const KC = CC ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             LC = this._getWebGLTextureType(AC),
-             vC = this._getInternalFormat(oC),
-             bC = this._getRGBABufferInternalSizedFormat(AC, oC);
-           this._bindTextureDirectly(KC, DC, !0), this._unpackFlipY(void 0 === aC || !!aC), this._doNotHandleContextLost || (DC._bufferView = lC, DC.format = oC, DC.invertY = aC, DC._compression = PC), DC.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), PC && … [truncated]
-         }
-       }
-       vC || (vC = !0, aC.ThinEngine.prototype.updateRawTexture = function(CC, DC, lC, oC) {
-         let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!CC) return;
- ... (30 more removed lines; see GitHub link above)
+     function Ej(FF, jF, pF, HF, oF) {
+       switch (jF) {
+         case "timeUp":
+           return FF(Lj[HF]);
+         case "target": {
+           const jF = xj[HF];
+           return jF && oF > 0 ? FF(jF, {
+             target: String(oF)
+           }) : FF(`${JF}reasonTarget`)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1467-L1541` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1280-L1281) · [Before (L1467-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1467-L1541)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hC, !0), CC && aC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const iC = this._getSamplingParameters(vC, aC);
-         return cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MAG_FILTER, iC.mag), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MIN_FILTER, iC.min), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_WRAP_S, cC.CLAMP_TO_EDGE), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_ … [truncated]
-       }, aC.ThinEngine.prototype.updateRawCubeTexture = function(DC, lC, oC, aC, PC) {
-         let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         DC._bufferViewArray = lC, DC.format = oC, DC.type = aC, DC.invertY = PC, DC._compression = AC;
-         const vC = this._gl,
-           bC = this._getWebGLTextureType(aC);
-         let cC = this._getInternalFormat(oC);
-         const hC = this._getRGBABufferInternalSizedFormat(aC);
-         let kC = !1;
-         cC === vC.RGB && (cC = vC.RGBA, kC = !0), this._bindTextureDirectly(vC.TEXTURE_CUBE_MAP, DC, !0), this._unpackFlipY(void 0 === PC || !!PC), DC.width % 4 !== 0 && vC.pixelStorei(vC.UNPACK_ALIGNMENT, 1);
-         for (let LC = 0; LC < 6; LC++) {
-           let oC = lC[LC];
-           AC ? vC.compressedTexImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, this.getCaps().s3tc[AC], DC.width, DC.height, 0, oC) : (kC && (oC = CC(oC, DC.width, DC.height, aC)), vC.texImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, hC, DC.width, DC.height, 0, cC, bC, oC))
- ... (59 more removed lines; see GitHub link above)
+         case "lastTeam":
+           return FF(pF ? `${JF}reasonLastTeam` : `${JF}reasonLastPlayer`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1543-L1563` → after: `L1283-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1283-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1283-L1346) · [Before (L1543-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1543-L1563)

```diff
-       cC.bindFramebuffer(cC.FRAMEBUFFER, this._dummyFramebuffer), oC > -1 && (CC.is2DArray || CC.is3D) ? cC.framebufferTextureLayer(cC.FRAMEBUFFER, cC.COLOR_ATTACHMENT0, CC._hardwareTexture?.underlyingResource, aC, oC) : oC > -1 ? cC.framebufferTexture2D(cC.FRAMEBUFFER, cC.COLOR_ … [truncated]
-       let hC = void 0 !== CC.type ? this._getWebGLTextureType(CC.type) : cC.UNSIGNED_BYTE;
-       return KC ? PC || (PC = (0, bC.p)(CC.type, 4 * DC * lC)) : hC === cC.UNSIGNED_BYTE ? (PC || (PC = new Uint8Array(4 * DC * lC)), hC = cC.UNSIGNED_BYTE) : (PC || (PC = new Float32Array(4 * DC * lC)), hC = cC.FLOAT), AC && this.flushFramebuffer(), cC.readPixels(LC, vC, DC, lC, … [truncated]
-     }, aC.ThinEngine.prototype._readTexturePixels = function(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       return Promise.resolve(this._readTexturePixelsSync(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC))
-     }), (0, lC(42496).d)();
-     let hC = !1;
-     hC || (hC = !0, aC.ThinEngine.prototype._createDepthStencilCubeTexture = function(CC, DC) {
-       const lC = new AC.c(this, 12);
- ... (5 more removed lines; see GitHub link above)
+     }
+ 
+     function dj(FF) {
+       let {
+         entry: jF,
+         place: pF,
+         mvp: HF,
+         tdm: oF
+       } = FF;
+       const {
+         t: vF
+       } = (0, lF.C)(), WF = (0, ZF.l)(), [tF, KF, zF, CF, iF] = jF, sF = (0, ZF.i)();
+       return (0, mF.jsxs)("div", {
+         className: qF()("ShootingPodiumCard", `Place${pF+1}`, {
+           Mvp: HF,
+           Mine: tF === sF,
+ ... (48 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1565-L1621` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1348) · [Before (L1565-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1565-L1621)

```diff
-         },
-         aC = this._gl;
-       this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, lC, !0), this._setupDepthStencilTexture(lC, CC, oC.bilinearFiltering, oC.comparisonFunction);
-       for (let PC = 0; PC < 6; PC++) oC.generateStencil ? aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + PC, 0, aC.DEPTH24_STENCIL8, CC, CC, 0, aC.DEPTH_STENCIL, aC.UNSIGNED_INT_24_8, null) : aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + PC, 0, aC.DEPTH_COMPONENT24, CC, CC, 0, a … [truncated]
-       return this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(lC), lC
-     }, aC.ThinEngine.prototype._setCubeMapTextureParams = function(CC, DC, lC) {
-       const oC = this._gl;
-       oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_MAG_FILTER, oC.LINEAR), oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_MIN_FILTER, DC ? oC.LINEAR_MIPMAP_LINEAR : oC.LINEAR), oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_WRAP_S, oC.CLAMP_TO_EDGE), oC.texParameteri(oC.T … [truncated]
-     }, aC.ThinEngine.prototype.createCubeTexture = function(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         AC = arguments.length > 6 ? arguments[6] : void 0,
-         vC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         bC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-         hC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
- ... (41 more removed lines; see GitHub link above)
+         }), (0, mF.jsx)(nj, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1623-L1668` → after: `L1350-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1350-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1350-L1395) · [Before (L1623-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1623-L1668)

```diff
-         };
-       oC.generateStencilBuffer = oC.generateDepthBuffer && oC.generateStencilBuffer, (1 !== oC.type || this._caps.textureFloatLinearFiltering) && (2 !== oC.type || this._caps.textureHalfFloatLinearFiltering) || (oC.samplingMode = 1);
-       const aC = this._gl,
-         PC = new AC.c(this, 5);
-       this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, PC, !0);
-       const LC = this._getSamplingParameters(oC.samplingMode, oC.generateMipMaps);
-       1 !== oC.type || this._caps.textureFloat || (oC.type = 0, KC.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_MAG_FILTER, LC.mag), aC.texParameteri(aC.TEXTURE_CUBE_MAP … [truncated]
-       for (let AC = 0; AC < 6; AC++) aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + AC, 0, this._getRGBABufferInternalSizedFormat(oC.type, oC.format), CC, CC, 0, this._getInternalFormat(oC.format), this._getWebGLTextureType(oC.type), null);
-       const vC = aC.createFramebuffer();
-       return this._bindUnboundFramebuffer(vC), lC._depthStencilBuffer = this._setupFramebufferDepthAttachments(oC.generateStencilBuffer, oC.generateDepthBuffer, CC, CC), oC.generateMipMaps && aC.generateMipmap(aC.TEXTURE_CUBE_MAP), this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, n … [truncated]
-     });
-     var rC = lC(42517),
-       yC = lC(42521);
-     let iC = !1;
-     iC || (iC = !0, aC.ThinEngine.prototype.createPrefilteredCubeTexture = function(CC, DC, oC, aC) {
-       let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
- ... (30 more removed lines; see GitHub link above)
+         }), (0, mF.jsx)(nF, {
+           ...FF
+         })]
+       })
+     }
+     const Aj = "CubeWarfareUi",
+       Uj = "CubeWarfareFfa",
+       ej = function(FF, jF, pF, vF) {
+         let {
+           localPlayerId: CF
+         } = vF;
+         const qF = new aF,
+           gF = "tdm" === pF ? "tdm" : "ffa";
+         let iF = null,
+           lF = null,
+           sF = null;
+ ... (30 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1830` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1399) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1830)

```diff
-   42357: (CC, DC, lC) => {
+   41714: (FF, jF, pF) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1834-L1837` → after: `L1403-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1403-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1403-L1461) · [Before (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1834-L1837)

```diff
-     var oC = lC(42360),
-       aC = lC(39165),
-       PC = lC(42366),
-       AC = lC(42430);
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(38984),
+       WF = pF(1429);
+ 
+     function tF(FF) {
+       let {
+         place: jF,
+         hidden: pF = !1,
+         children: HF
+       } = FF;
+       return "OverHotbar" !== jF ? (0, WF.jsx)("div", {
+         className: oF()("ClientGameCentreSlot", jF, {
+           Hidden: pF
+         }),
+         children: HF
+ ... (43 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1839-L1841` → after: `L1463-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1463-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1463-L1493) · [Before (L1839-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1839-L1841)

```diff
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new LC(CC)
+       constructor(FF, jF) {
+         let {
+           arcs: pF = !0,
+           edgeGlow: oF = !0,
+           lowHealthShade: vF = !0,
+           enabled: WF = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = FF, this.localPlayerId = jF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.maxHealth = null, this.fo = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
+           var jF, pF;
+           this.clearHits(), this.root = FF, this.lowLayer = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== jF ? jF : null, this.arcLayer = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".Damag … [truncated]
+         }, this.parts = {
+           arcs: pF,
+           edgeGlow: oF,
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1843-L1848` → after: `L1495-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1495-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1495-L1591) · [Before (L1843-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1843-L1848)

```diff
-       sampleFrame() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.c.Now;
-         if (this._enabled) {
-           if (null != this._lastFrameTimeMs) {
-             const DC = CC - this._lastFrameTimeMs;
-             this._rollingFrameTime.add(DC)
+       dispose() {
+         HF.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(oF)
+       }
+       showCustomDamage() {
+         document.body.classList.toggle(oF, this.enabled && this.parts.arcs)
+       }
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
+       }
+       syncHealth() {
+         const FF = this.api.getClientOption(this.localPlayerId, "_health"),
+           jF = this.api.getClientOption(this.localPlayerId, "_shield"),
+           pF = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
+         if (Object.is(FF, this.readHealth) && Object.is(jF, this.readShield) && Object.is(pF, this.readMaxHealth)) return;
+         if (this.readHealth = FF, this.readShield = jF, this.readMaxHealth = pF, null === FF || void 0 === FF || !pF) return this.lastHealthPool = null, this.maxHealth = null, this.fo = 1, this.dead = !1, void this.drawLow();
+         const HF = FF + (null !== jF && void 0 !== jF ? jF : 0);
+ ... (81 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1853-L1854` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1595-L1597) · [Before (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1853-L1854)

```diff
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
+       drawArcAngle(FF) {
+         const jF = FF.direction - this.cameraHeading;
+         (null === FF.drawnAngle || Math.abs(jF - FF.drawnAngle) > .005) && (FF.drawnAngle = jF, FF.element.style.rotate = `${jF}rad`)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1856-L1857` → after: `L1599-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1599-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1599-L1676) · [Before (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1856-L1857)

```diff
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
+       flashEdge(FF, jF) {
+         var pF, HF, oF;
+         if (!this.root) return;
+         let vF = this.flashes.find((jF => null === jF.angle || null === FF ? jF.angle === FF : KF(jF.angle, FF) < .5));
+         if (!vF) {
+           const jF = document.createElement("div");
+           jF.className = "DamageFeedbackFlash";
+           const pF = jF.appendChild(document.createElement("div"));
+           pF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jF, this.arcLayer), vF = {
+             element: jF,
+             glow: pF,
+             angle: FF,
+             level: 0,
+             animation: null
+           }, this.flashes.push(vF)
+         }
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1859-L1860` → after: `L1678-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1678-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1678-L1688) · [Before (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1859-L1860)

```diff
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
+       clearHits() {
+         for (const HF of this.arcs) {
+           var FF, jF;
+           null === (FF = HF.fade) || void 0 === FF || FF.cancel(), HF.fade = null, null === (jF = HF.pop) || void 0 === jF || jF.cancel(), HF.element.remove()
+         }
+         this.arcs.length = 0;
+         for (const HF of this.flashes) {
+           var pF;
+           null === (pF = HF.animation) || void 0 === pF || pF.cancel(), HF.element.remove()
+         }
+         this.flashes.length = 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1980-L1981` → after: `L1692-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1692-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1692-L1693) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1980-L1981)

```diff
-     function rC(CC) {
-       return Number.isFinite(CC.ascent) && Number.isFinite(CC.height) && Number.isFinite(CC.descent) && CC.height > 0
+     function KF(FF, jF) {
+       return Math.abs(Math.atan2(Math.sin(FF - jF), Math.cos(FF - jF)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1985-L2539` → after: `L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1697) · [Before (L1985-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1985-L2539)

```diff
-       if (CC.requestPointerLock) {
-         const DC = CC.requestPointerLock();
-         DC instanceof Promise ? DC.then((() => {
-           CC.focus()
-         })).catch((() => {})) : CC.focus()
-       }
-     }
-     var iC = lC(42472),
-       XC = lC(42417),
-       RC = lC(42475),
-       EC = lC(42484);
-     class xC extends PC.ThinEngine {
-       static get NpmPackage() {
-         return hC.c.NpmPackage
-       }
-       static get Version() {
- ... (539 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, FF))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2543-L2545` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1701) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2543-L2545)

```diff
-       "image/ktx" !== DC && "image/ktx2" !== DC || (CC = ".ktx"), aC.has(CC) || (CC.endsWith(".ies") && PC(".ies", (async () => await lC.e(633).then((() => lC(54654))).then((CC => new CC._IESTextureLoader)))), CC.endsWith(".dds") && PC(".dds", (async () => await lC.e(631).then((( … [truncated]
-       const oC = aC.get(CC);
-       return oC ? Promise.resolve(oC(DC)) : null
+       const pF = FF.indexOf(jF); - 1 !== pF && FF.splice(pF, 1)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2548` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1704) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2548)

```diff
-   42979: (CC, DC, lC) => {
+   41703: (FF, jF, pF) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2553-L2649` → after: `L1708-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1708-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1708-L1711) · [Before (L2553-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2553-L2649)

```diff
-     var oC = lC(42843),
-       aC = lC(42562),
-       PC = lC(39182);
-     class AC extends oC.b {
-       get jDC() {
-         return this._subMaterials
-       }
-       set jDC(CC) {
-         this._subMaterials = CC, this._hookArray(CC)
-       }
-       getChildren() {
-         return this.jDC
-       }
-       constructor(CC, DC) {
-         super(CC, DC, !0), this._waitingSubMaterialsUniqueIds = [], this.YV().addMultiMaterial(this), this.jDC = [], this._storeEffectOnSubMeshes = !0
-       }
- ... (81 more removed lines; see GitHub link above)
+     var HF = pF(38984),
+       oF = pF(2259),
+       vF = pF(41688),
+       WF = pF(1429);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2651-L2652` → after: `L1713-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1713-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1713-L1723) · [Before (L2651-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2651-L2652)

```diff
-     function vC() {
-       KC || (KC = !0, AC.ParseMultiMaterial = LC, (0, PC.f)("BABYLON.MultiMaterial", AC))
+     function tF(FF) {
+       let {
+         status: jF,
+         cards: pF
+       } = FF;
+       const tF = (0, oF.h)("localPlayerAlive");
+       return (0, vF.j)() ? null : (0, WF.jsxs)(WF.Fragment, {
+         children: [jF, tF && pF && (0, WF.jsx)(HF.h, {
+           children: pF
+         })]
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2655-L2669` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1726) · [Before (L2655-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2655-L2669)

```diff
-   42772: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC
-     });
-     var oC, aC, PC = lC(39144);
-     ! function(CC) {
-       CC[CC.LOCAL = 0] = "LOCAL", CC[CC.WORLD = 1] = "WORLD", CC[CC.BONE = 2] = "BONE"
-     }(oC || (oC = {}));
-     class AC {}
-     AC.X = new PC.k(1, 0, 0), AC.Y = new PC.k(0, 1, 0), AC.Z = new PC.k(0, 0, 1),
-       function(CC) {
-         CC[CC.X = 0] = "X", CC[CC.Y = 1] = "Y", CC[CC.Z = 2] = "Z"
-       }(aC || (aC = {}))
-   },
-   42517: (CC, DC, lC) => {
+   41706: (FF, jF, pF) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2672-L2745` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1730-L1731) · [Before (L2672-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2672-L2745)

```diff
-       i: () => vC
-     });
-     var oC = lC(39144);
-     const aC = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / ( … [truncated]
-       PC = [() => 1, CC => CC.y, CC => CC.z, CC => CC.x, CC => CC.x * CC.y, CC => CC.y * CC.z, CC => 3 * CC.z * CC.z - 1, CC => CC.x * CC.z, CC => CC.x * CC.x - CC.y * CC.y],
-       AC = (CC, DC) => aC[CC] * PC[CC](DC),
-       KC = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
-     class LC {
-       constructor() {
-         this.preScaled = !1, this.l00 = oC.k.Zero(), this.l1_1 = oC.k.Zero(), this.l10 = oC.k.Zero(), this.l11 = oC.k.Zero(), this.l2_2 = oC.k.Zero(), this.l2_1 = oC.k.Zero(), this.l20 = oC.k.Zero(), this.l21 = oC.k.Zero(), this.l22 = oC.k.Zero()
-       }
-       addLight(CC, DC, lC) {
-         oC.g.tQ[0].set(DC.r, DC.g, DC.b);
-         const aC = oC.g.tQ[0],
-           PC = oC.g.tQ[1];
-         aC.scaleToRef(lC, PC), PC.scaleToRef(AC(0, CC), oC.g.tQ[2]), this.l00.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(1, CC), oC.g.tQ[2]), this.l1_1.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(2, CC), oC.g.tQ[2]), this.l10.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(3, CC), oC.g.tQ[2] … [truncated]
- ... (58 more removed lines; see GitHub link above)
+       i: () => iF,
+       k: () => ZF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2747-L2770` → after: `L1733-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1733-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1733-L1742) · [Before (L2747-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2747-L2770)

```diff
-     var oC = lC(42530),
-       aC = lC(39174),
-       PC = lC(39144),
-       AC = lC(42704),
-       KC = lC(42951),
-       LC = lC(42975),
-       vC = lC(42701),
-       bC = lC(42854),
-       cC = lC(42694);
-     class hC {
-       constructor() {
-         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new PC.k(0, 0, 0), this._diffPositionForCollisions = new PC.k(0, 0, 0), this._collisionResponse = !0
-       }
-     }
-     var kC, QC, rC, yC = lC(42405),
-       iC = lC(42619),
- ... (8 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(1550),
+       tF = pF(36217),
+       KF = pF(39019),
+       zF = pF(20),
+       CF = pF(1314),
+       qF = pF(1429);
+     const gF = 10;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2772-L2773` → after: `L1744-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1744-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1744-L1768) · [Before (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2772-L2773)

```diff
-     function SC(CC, DC) {
-       return CC - Math.floor(CC / DC) * DC
+     function iF(FF) {
+       let {
+         waiting: jF,
+         startsAt: pF,
+         children: oF
+       } = FF;
+       const [vF, WF] = (0, HF.useState)(null), [KF, zF] = (0, HF.useState)(null), CF = (0, tF.m)(vF, KF);
+       return (0, qF.jsx)("div", {
+         ref: zF,
+         className: "LobbyStatusContainer",
+         style: null === CF ? void 0 : {
+           top: CF
+         },
+         children: (0, qF.jsxs)("div", {
+           ref: WF,
+           className: "LobbyStatus",
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2776-L2777` → after: `L1771-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1771-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1771-L1795) · [Before (L2776-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2776-L2777)

```diff
-     function BC(CC, DC, lC) {
-       CC instanceof Float32Array ? PC.d.FromArrayToRef(CC, DC, lC) : lC.ZDC((0, iC.d)(CC[DC]), (0, iC.d)(CC[DC + 1]), (0, iC.d)(CC[DC + 2]), (0, iC.d)(CC[DC + 3]), (0, iC.d)(CC[DC + 4]), (0, iC.d)(CC[DC + 5]), (0, iC.d)(CC[DC + 6]), (0, iC.d)(CC[DC + 7]), (0, iC.d)(CC[DC + 8]), ( … [truncated]
+     function lF(FF) {
+       let {
+         waiting: jF,
+         startsAt: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, CF.C)(), oF = (0, KF.h)(jF ? 0 : pF);
+       return (0, qF.jsxs)("div", {
+         className: "LobbyCountdown",
+         children: [jF && (0, qF.jsx)("span", {
+           className: "LobbyCountdownLabel",
+           children: HF("clientGameLobby:waiting")
+         }), !jF && (0, qF.jsxs)(qF.Fragment, {
+           children: [(0, qF.jsx)("span", {
+             className: "LobbyCountdownLabel",
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2780-L2822` → after: `L1798-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1798-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1798-L1825) · [Before (L2780-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L2780-L2822)

```diff
-     function sC(CC, DC, lC, oC, aC, KC, LC, vC, bC) {
-       const cC = lC.texture,
-         hC = cC?.getInternalTexture(),
-         kC = hC?._bufferView;
-       if (!(kC instanceof Float32Array) && !(kC instanceof Uint16Array)) return nC.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const QC = cC.getSize(),
-         rC = function(CC, DC) {
-           const lC = CC.y - CC.x + 1,
-             oC = DC * CC.w / lC,
-             aC = oC < 1 ? 0 : 1,
-             PC = lC - aC;
-           let AC = SC(oC - Math.floor(oC), 1) * PC;
-           return AC = SC(AC + CC.z, PC), Math.floor(AC) + CC.x + aC
-         }(oC, lC.time);
-       if (!isFinite(rC) || rC < 0 || rC >= QC.height) return nC.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
-       const yC = PC.g.tQ[0],
- ... (27 more removed lines; see GitHub link above)
+     function sF(FF) {
+       let {
+         count: jF,
+         cap: pF,
+         mine: HF,
+         style: oF,
+         label: WF,
+         className: tF,
+         title: KF
+       } = FF;
+       const {
+         t: zF
+       } = (0, CF.C)();
+       return (0, qF.jsxs)("span", {
+         className: vF()("LobbyPad", tF, {
+           Mine: HF,
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6877-L6878` → after: `L1829-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1829-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1829-L1840) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6877-L6878)

```diff
-       const DC = CC.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return DC instanceof Float32Array || DC instanceof Uint16Array
+       let {
+         onPad: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, CF.C)(), {
+         isTouchScreen: HF
+       } = (0, zF.p)(["isTouchScreen"]);
+       return (0, qF.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: pF(HF ? "clientGameLobby:teamHintTouch" : jF ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6881-L6887` → after: `L1843-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1843-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1843-L1921) · [Before (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6881-L6887)

```diff
-     function bC(CC, DC, lC, oC) {
-       lC.pCC(Number.POSITIVE_INFINITY), oC.pCC(Number.NEGATIVE_INFINITY);
-       for (let aC = 0; aC < 3 * DC; aC += 3) {
-         const DC = CC[aC],
-           PC = CC[aC + 1],
-           AC = CC[aC + 2];
-         DC < lC.x && (lC.x = DC), PC < lC.y && (lC.y = PC), AC < lC.z && (lC.z = AC), DC > oC.x && (oC.x = DC), PC > oC.y && (oC.y = PC), AC > oC.z && (oC.z = AC)
+     function yF(FF) {
+       let {
+         count: jF,
+         max: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, CF.C)();
+       return (0, qF.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, qF.jsx)(WF.e, {
+           name: "user-group"
+         }), HF("clientGameLobby:players", {
+           count: jF,
+           max: pF
+         })]
+ ... (63 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6891-L6892` → after: `L1925-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1925-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1925-L1930) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6891-L6892)

```diff
-     function cC(CC, DC, lC) {
-       lC && (CC.x -= CC.x * lC.x + lC.y, CC.y -= CC.y * lC.x + lC.y, CC.z -= CC.z * lC.x + lC.y, DC.x += DC.x * lC.x + lC.y, DC.y += DC.y * lC.x + lC.y, DC.z += DC.z * lC.x + lC.y)
+     function KF(FF) {
+       return new tF((FF => {
+         oF.l.Hq(WF, FF, !0)
+       }), (jF => {
+         FF.sendCommand(jF)
+       }))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6895-L6900` → after: `L1963-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1963-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1963-L2057) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6895-L6900)

```diff
-     function hC(CC, DC, lC, aC, PC) {
-       const AC = oC.g.tQ[7],
-         KC = oC.g.tQ[8];
-       for (let LC = 0; LC < 2; ++LC)
-         for (let vC = 0; vC < 2; ++vC)
-           for (let bC = 0; bC < 2; ++bC) AC.set(LC ? DC.x : CC.x, vC ? DC.y : CC.y, bC ? DC.z : CC.z), oC.k.TransformCoordinatesToRef(AC, lC, KC), aC.minimizeInPlace(KC), PC.maximizeInPlace(KC)
+     function IF(FF) {
+       var jF, pF, oF, lF, sF;
+       let {
+         maps: hF,
+         myVoteWeight: mF,
+         votes: IF,
+         imageDir: TF,
+         mutationLabel: LF,
+         className: xF
+       } = FF;
+       const {
+         t: fF
+       } = (0, bF.C)(), aF = (0, KF.usePurchasesAllowed)(), VF = mF > 1, EF = !VF && aF && (0, CF.b)(Date.now()), dF = (0, RF.j)(YF.b, IF.getView()), {
+         isTouchScreen: nF,
+         openInGameMenuName: BF,
+         openEverythingMenuName: AF
+ ... (79 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6903-L7013` → after: `L2060-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2060-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2060-L2130) · [Before (L6903-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6903-L7013)

```diff
-     function kC(CC, DC, lC, aC, PC) {
-       const AC = oC.g.tQ[7];
-       for (let KC = 0; KC < 3 * DC; KC += 3) oC.k.TransformCoordinatesFromFloatsToRef(CC[KC], CC[KC + 1], CC[KC + 2], lC, AC), aC.minimizeInPlace(AC), PC.maximizeInPlace(AC)
-     }
-     let QC = !1;
-     QC || (QC = !0, AC.b.prototype.thinInstanceAdd = function(CC) {
-       let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.YV().eQ().getCaps().instancedArrays) return aC.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(CC) ? CC.length : 1);
-       const lC = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(CC))
-         for (let oC = 0; oC < CC.length; ++oC) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, CC[oC], oC === CC.length - 1 && DC);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, CC, DC);
-       return lC
-     }, AC.b.prototype.thinInstanceAddSelf = function() {
-       let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
- ... (95 more removed lines; see GitHub link above)
+     function MF(FF) {
+       let {
+         map: jF,
+         chance: pF,
+         mine: oF,
+         doubleVote: tF,
+         onVote: KF,
+         showHeads: CF,
+         imageDir: gF,
+         mutationLabel: iF
+       } = FF;
+       const {
+         t: sF
+       } = (0, bF.C)(), [ZF, yF, JF, , RF, , , DF, hF] = jF, [YF, QF] = (0, HF.useState)(!1);
+       return (0, XF.jsxs)("button", {
+         type: "button",
+ ... (55 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7015-L7065` → after: `L2132-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2132-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2132-L2160) · [Before (L7015-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7015-L7065)

```diff
-             return !(!isFinite(XC.x) || !isFinite(EC.x)) && (CC.cW().reConstruct(EC, xC), CC.rawBoundingInfo = new PC.d(XC, RC), function(CC, DC) {
-               CC.length = 0;
-               for (let lC = 0; lC < DC.boundingBox.vectors.length; ++lC) CC.push(DC.boundingBox.vectors[lC].clone())
-             }(DC, CC.rawBoundingInfo), CC._updateBoundingInfo(), !0)
-           }(this, AC, lC)) return;
-         aC && this.bakedVertexAnimationManager?.isEnabled && vC(this) ? this.refreshBoundingInfo({
-           applySkeleton: DC,
-           applyMorph: lC,
-           applyBakedVertexAnimation: !0,
-           updatePositionsArray: !1
-         }) : this.refreshBoundingInfo(DC, lC);
-         const CC = this.cW();
-         this.rawBoundingInfo = new PC.d(CC.minimum, CC.maximum)
-       }
-       const QC = this.cW(),
-         rC = this._thinInstanceDataStorage.matrixData;
- ... (35 more removed lines; see GitHub link above)
+           })
+         }), (0, XF.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [CF && (0, XF.jsx)(TF, {
+             voters: DF
+           }), (0, XF.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: sF("clientGameLobby:chance", {
+               percent: pF
+             })
+           })]
+         })]
+       })
+     }
+ 
+     function TF(FF) {
+ ... (13 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7067-L7069` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2162) · [Before (L7067-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7067-L7069)

```diff
-     }, AC.b.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
+     }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7071` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2164) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7071)

```diff
-   42975: (CC, DC, lC) => {
+   41686: (FF, jF, pF) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7076-L7669` → after: `L2170-L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2170-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2170-L2219) · [Before (L7076-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7076-L7669)

```diff
-     var oC, aC, PC, AC, KC = lC(42530),
-       LC = lC(42534),
-       vC = lC(42557),
-       bC = lC(39174),
-       cC = lC(39144),
-       hC = lC(42763),
-       kC = lC(39182),
-       QC = lC(42405);
-     let rC = (() => {
-       var CC;
-       let DC, lC, oC, aC, PC, AC, kC, QC, rC, yC = hC.c,
-         iC = [],
-         XC = [],
-         RC = [],
-         EC = [],
-         xC = [],
- ... (578 more removed lines; see GitHub link above)
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(1550),
+       WF = pF(1665),
+       tF = pF(5687),
+       KF = pF(6179),
+       zF = pF(3581),
+       CF = pF(41688),
+       qF = pF(1429);
+ 
+     function gF(FF) {
+       let {
+         titleId: jF,
+         title: pF,
+         meta: HF,
+         className: KF,
+ ... (34 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7671-L7672` → after: `L2221-L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2221-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2221-L2222) · [Before (L7671-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7671-L7672)

```diff
-       })(), CC.BILLBOARDMODE_NONE = 0, CC.BILLBOARDMODE_X = 1, CC.BILLBOARDMODE_Y = 2, CC.BILLBOARDMODE_Z = 4, CC.BILLBOARDMODE_ALL = 7, CC.BILLBOARDMODE_USE_POSITION = 128, CC.BillboardUseParentOrientation = !1, CC._TmpRotation = cC.e.Zero(), CC._TmpScaling = cC.k.Zero(), CC._Tm … [truncated]
-     })();
+       })
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7674-L7684` → after: `L2224-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2224-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2224-L2245) · [Before (L7674-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7674-L7684)

```diff
-     function yC(CC, DC, lC) {
-       const oC = vC.e.Parse((() => new rC(CC.name, DC)), CC, DC, lC);
-       if (CC.localMatrix ? oC.setPreTransformMatrix(cC.d.FromArray(CC.localMatrix)) : CC.pivotMatrix && oC.setPivotMatrix(cC.d.FromArray(CC.pivotMatrix)), oC.fn(CC.isEnabled), oC._waitingParsedUniqueId = CC.uniqueId, void 0 !== CC.parentId && (oC._waitingParentId = CC.parentId),  … [truncated]
-         for (let DC = 0; DC < CC.animations.length; DC++) {
-           const lC = CC.animations[DC],
-             aC = (0, kC.e)("BABYLON.Animation");
-           aC && oC.animations.push(aC.Parse(lC))
-         }
-         hC.c.ParseAnimationRanges(oC, CC, DC)
-       }
-       return CC.autoAnimate && DC.beginAnimation(oC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), oC
+     function iF(FF) {
+       let {
+         columns: jF,
+         teamStyle: pF,
+         rows: HF,
+         getRowKey: vF,
+         renderRow: WF,
+         className: tF
+       } = FF;
+       return (0, qF.jsx)("div", {
+         className: oF()("MatchBoardColumn", tF),
+         style: pF,
+         children: (0, qF.jsx)(KF.c, {
+           className: oF()("MatchBoardTable", {
+             Team: void 0 !== pF
+           }),
+ ... (6 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7688-L7690` → after: `L2248-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2248-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2248-L2282) · [Before (L7688-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7688-L7690)

```diff
-     function XC() {
-       iC || (iC = !0, rC.Parse = yC)
-     }(oC = rC.prototype).RY ?? (oC.RY = (0, QC.i)("TransformNode", "RY")), (aC = rC.prototype).applyImpulse ?? (aC.applyImpulse = (0, QC.i)("TransformNode", "applyImpulse")), (PC = rC.prototype).applyAngularImpulse ?? (PC.applyAngularImpulse = (0, QC.i)("TransformNode", "applyAng … [truncated]
+     function lF(FF) {
+       let {
+         playerId: jF,
+         name: pF,
+         mine: HF,
+         dead: vF,
+         values: WF,
+         lead: tF,
+         note: KF,
+         style: zF
+       } = FF;
+       return (0, qF.jsxs)("tr", {
+         className: oF()({
+           Mine: HF,
+           Dead: vF
+         }),
+ ... (19 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7692-L7701` → after: `L2284-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2284-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2284-L2408) · [Before (L7692-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7692-L7701)

```diff
-   42947: (CC, DC, lC) => {
-     function oC(CC, DC, lC) {
-       try {
-         const oC = CC.next();
-         oC.done ? DC(oC) : oC.value ? oC.value.then((() => {
-           oC.value = void 0, DC(oC)
-         }), lC) : DC(oC)
-       } catch (oC) {
-         lC(oC)
-       }
+   41737: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => zF
+     });
+     var HF = pF(1233),
+       oF = pF.n(HF),
+       vF = pF(1550),
+       WF = pF(1429);
+     const tF = 19,
+       KF = 2 * Math.PI * tF;
+ 
+     function zF(FF) {
+       let {
+         secondsLeft: jF,
+         totalSeconds: pF,
+         done: HF,
+ ... (109 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7705-L7711` → after: `L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2412) · [Before (L7705-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7705-L7711)

```diff
-       let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (lC, aC, PC) => {
-         const AC = performance.now();
-         void 0 === CC || AC - CC > DC ? (CC = AC, setTimeout((() => {
-           oC(lC, aC, PC)
-         }), 0)) : oC(lC, aC, PC)
-       }
+       return (0, WF.g)("players", (FF => FF.localId))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7714-L7724` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2415-L2416) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7714-L7724)

```diff
-     function PC(CC, DC, lC, oC, aC) {
-       const PC = () => {
-         let AC;
-         const KC = CC => {
-           CC.done ? lC(CC.value) : void 0 === AC ? AC = !0 : PC()
-         };
-         do {
-           AC = void 0, aC && aC.aborted ? oC(new Error("Aborted")) : DC(CC, KC, oC), void 0 === AC && (AC = !1)
-         } while (AC)
-       };
-       PC()
+     function iF() {
+       return (0, WF.g)("connectedGame", (FF => FF.replay))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7727-L7731` → after: `L2419-L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2419-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2419-L2437) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7727-L7731)

```diff
-     function AC(CC, DC) {
-       let lC;
-       return PC(CC, oC, (CC => lC = CC), (CC => {
-         throw CC
-       }), DC), lC
+     function lF(FF) {
+       let {
+         icon: jF,
+         value: pF,
+         label: HF,
+         gold: oF = !1
+       } = FF;
+       return (0, zF.jsxs)("div", {
+         className: "MatchStat",
+         children: [(0, zF.jsxs)("b", {
+           className: vF()("FullyFancyText", {
+             Gold: oF
+           }),
+           children: [jF, pF]
+         }), (0, zF.jsx)("span", {
+           className: "SmallTextBold",
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7733-L7736` → after: `L2439-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2439-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2439-L2483) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7733-L7736)

```diff
-     async function KC(CC, DC, lC) {
-       return await new Promise(((oC, aC) => {
-         PC(CC, DC, oC, aC, lC)
-       }))
+ 
+     function sF(FF) {
+       let {
+         children: jF
+       } = FF;
+       return (0, zF.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: jF
+       })
+     }
+   },
+   41726: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => vF
+     });
+     var HF = pF(51),
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7740-L7742` → after: `L2497-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2497-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2497-L2517) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7740-L7742)

```diff
-       return function() {
-         return AC(CC(...arguments), DC)
-       }
+       (0, HF.useLayoutEffect)((() => {
+         if (!FF || null === jF) return;
+         let pF = null;
+         const HF = FF => {
+             pF = FF, null === FF ? document.body.style.removeProperty(WF) : document.body.style.setProperty(WF, `${FF}px`)
+           },
+           KF = () => {
+             var jF;
+             const WF = document.querySelector(".InGameUi .Killfeed");
+             if (!WF) return void HF(null);
+             const KF = tF * (0, vF.getRemInPx)(),
+               zF = WF.getBoundingClientRect().top - (null !== (jF = pF) && void 0 !== jF ? jF : KF);
+             HF(Math.max(Math.ceil(KF), Math.ceil(FF.getBoundingClientRect().bottom + oF.d - zF)))
+           },
+           zF = new ResizeObserver(KF);
+         zF.observe(FF);
+ ... (5 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L7749` → after: `L2542-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2542-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L2542-L2548) · [Before (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L7749)

```diff
-     })
+     });
+     const HF = "mapvote";
+ 
+     function oF(FF, jF) {
+       const pF = FF.reduce(((FF, jF) => FF + jF[5]), 0);
+       return 0 === pF ? 0 === FF.length ? 0 : Math.round(100 / FF.length) : Math.round(FF[jF][5] / pF * 100)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L9)

```diff
-   42704: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => KC,
-       e: () => rC,
-       i: () => vC,
-       l: () => LC
+   42125: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => hj
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L11-L14` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L42) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L11-L14)

```diff
-     var oC = lC(42452),
-       aC = lC(40814),
-       PC = lC(42614),
-       AC = lC(42496);
+     const HF = 2.5,
+       oF = 1500,
+       vF = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var WF = pF(51),
+       tF = pF(3581),
+       KF = pF(1233),
+       zF = pF.n(KF),
+       CF = pF(38984),
+       qF = pF(1314),
+       gF = pF(1659);
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L16-L71` → after: `L44-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L44-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L44-L161) · [Before (L16-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L16-L71)

```diff
-       get jT() {
-         return this._isDisposed
-       }
-       constructor(CC, DC, lC) {
-         let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           LC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           vC = arguments.length > 7 ? arguments[7] : void 0,
-           bC = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, AC.d)(), CC && CC.YV ? this._engine = CC.YV().eQ() : this._engine = CC, this._updatable = lC, this._instanced = KC, this._divisor = vC || 1, this._label = bC, DC instanceof oC.d ? (this._data = null, this._buffer = DC) … [truncated]
-       }
-       createVertexBuffer(CC, DC, lC, oC, aC) {
-         let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           AC = arguments.length > 6 ? arguments[6] : void 0;
-         const KC = PC ? DC : DC * Float32Array.BYTES_PER_ELEMENT,
- ... (40 more removed lines; see GitHub link above)
+       constructor() {
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0,
+           frost: 0,
+           frostMax: 1
+         }, this.toasts = {
+           plate: null,
+           big: null,
+ ... (102 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L73-L180` → after: `L163-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L163-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L163-L208) · [Before (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L73-L180)

```diff
-     class LC {
-       get jT() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(CC) {
-         const DC = 0 != CC;
-         this._instanceDivisor = CC, DC !== this._instanced && (this._instanced = DC, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const CC = this.getData();
-         return CC ? Array.isArray(CC) ? CC.length / (this.byteStride / 4) - this.byteOffset / 4 : (CC.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(CC, DC, lC, oC, aC, AC, cC, hC, kC, QC) {
- ... (92 more removed lines; see GitHub link above)
+ 
+     function mF(FF) {
+       let {
+         className: jF
+       } = FF;
+       return (0, XF.jsxs)("svg", {
+         className: jF,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, XF.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, XF.jsx)("circle", {
+           cx: "12",
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L184-L205` → after: `L212-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L212-L241) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L184-L205)

```diff
-       switch (CC) {
-         case LC.UVKind:
-         case LC.UV2Kind:
-         case LC.UV3Kind:
-         case LC.UV4Kind:
-         case LC.UV5Kind:
-         case LC.UV6Kind:
-           return 2;
-         case LC.NormalKind:
-         case LC.PositionKind:
-           return 3;
-         case LC.ColorKind:
-         case LC.ColorInstanceKind:
-         case LC.MatricesIndicesKind:
-         case LC.MatricesIndicesExtraKind:
-         case LC.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       let {
+         className: jF
+       } = FF;
+       return (0, XF.jsxs)("svg", {
+         className: jF,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, XF.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, XF.jsx)("rect", {
+           x: "2",
+           y: "6",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L209` → after: `L245-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L245-L259) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L209)

```diff
-       return CC instanceof Int8Array ? LC.BYTE : CC instanceof Uint8Array ? LC.UNSIGNED_BYTE : CC instanceof Int16Array ? LC.SHORT : CC instanceof Uint16Array ? LC.UNSIGNED_SHORT : CC instanceof Int32Array ? LC.INT : CC instanceof Uint32Array ? LC.UNSIGNED_INT : LC.FLOAT
+       let {
+         className: jF
+       } = FF;
+       return (0, XF.jsx)("svg", {
+         className: jF,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, XF.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L213` → after: `L542-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L542-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L542-L554) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L213)

```diff
-       return (0, PC.o)(CC)
+       let {
+         icon: jF,
+         className: pF
+       } = FF;
+       if (!jF || !(jF in TF)) return null;
+       const {
+         Icon: HF,
+         fill: oF
+       } = TF[jF];
+       return (0, XF.jsx)("div", {
+         className: `FortsBadge Fill-${oF}${pF?` ${pF}`:""}`,
+         children: (0, XF.jsx)(HF, {})
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L216-L219` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L598-L653) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L216-L219)

```diff
-     function hC(CC, DC, lC, oC, aC, AC, KC, LC) {
-       (0, PC.f)(CC, DC, lC, oC, aC, AC, KC, ((CC, DC) => {
-         for (let lC = 0; lC < oC; lC++) LC(CC[lC], DC + lC)
-       }))
+     function EF(FF) {
+       let {
+         toast: jF,
+         team: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, qF.C)(), oF = function(FF) {
+         const [, jF] = (0, WF.useState)(0);
+         return (0, WF.useEffect)((() => {
+           const pF = FF ? FF.until - performance.now() : 0;
+           if (pF <= 0) return;
+           const HF = window.setTimeout((() => {
+             jF((FF => FF + 1))
+           }), pF);
+           return () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L222-L223` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L656-L669) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L222-L223)

```diff
-     function kC(CC, DC, lC, oC, aC, AC, KC, LC) {
-       return (0, PC.m)(CC, DC, lC, oC, aC, AC, KC, LC)
+     function dF(FF) {
+       let {
+         icon: jF,
+         text: pF
+       } = FF;
+       return (0, XF.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, XF.jsx)(LF, {
+           icon: jF,
+           className: "FortsStepBadge"
+         }), (0, XF.jsx)("span", {
+           children: pF
+         })]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L225-L226` → after: `L671-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L671-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L671-L796) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L225-L226)

```diff
-     LC._Counter = 0, LC.BYTE = 5120, LC.UNSIGNED_BYTE = 5121, LC.SHORT = 5122, LC.UNSIGNED_SHORT = 5123, LC.INT = 5124, LC.UNSIGNED_INT = 5125, LC.FLOAT = 5126, LC.HALF_FLOAT = 5131, LC.PositionKind = "position", LC.NormalKind = "normal", LC.TangentKind = "tangent", LC.UVKind = " … [truncated]
-     let QC = !1;
+     const nF = (0, WF.memo)((function(FF) {
+       let {
+         store: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, qF.C)(), HF = (0, gF.j)(DF, jF.roundEnd), oF = Math.max(0, Math.ceil((0, lF.e)(HF.nextAt))), vF = "roundEnd" === HF.wire[0];
+       if (iF("FortsStateRoundOver", vF), !vF) return null;
+       const [, WF, tF, KF, CF, sF, , ZF] = HF.wire;
+       return (0, XF.jsxs)("div", {
+         className: zF()("FortsRoundEnd", `Result-${WF}`, tF && `Winner-${tF}`),
+         children: [(0, XF.jsx)("div", {
+           className: "FortsRibbonWrap",
+           children: (0, XF.jsx)("div", {
+             className: "FortsRibbon",
+             children: (0, XF.jsx)("span", {
+ ... (110 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L228-L229` → after: `L798-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L798-L839) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L228-L229)

```diff
-     function rC() {
-       QC || (QC = !0, LC.DeduceStride = vC, LC.GetDataType = bC, LC.GetTypeByteLength = cC, LC.ForEach = hC, LC.GetFloatData = kC)
+     function eF(FF) {
+       let {
+         store: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, qF.C)(), HF = (0, gF.j)(bF, jF.item), oF = (0, lF.e)(HF.endsAt);
+       if (!HF.item || oF <= 0) return null;
+       const WF = vF[HF.item];
+       return (0, XF.jsxs)("div", {
+         className: zF()("FortsItemChip", `Item-${HF.item}`),
+         children: [(0, XF.jsx)(LF, {
+           icon: HF.item,
+           className: "FortsItemBadge"
+         }), (0, XF.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L231-L242` → after: `L841-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L841-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L841-L916) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L231-L242)

```diff
-   },
-   42452: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
-     class oC {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.mc = 0, this.is32Bits = !1, this.uniqueId = oC._Counter++
-       }
+     const GF = (0, WF.forwardRef)((function(FF, jF) {
+         let {
+           item: pF
+         } = FF;
+         const {
+           t: HF
+         } = (0, qF.C)(), {
+           Icon: oF,
+           fill: vF
+         } = TF[pF && pF in TF ? pF : "crate"];
+         return (0, XF.jsxs)("div", {
+           ref: jF,
+           className: "FortsMarker Kind-crate",
+           children: [(0, XF.jsx)("div", {
+             className: `FortsCrateBadge Fill-${vF}`,
+             children: (0, XF.jsx)(oF, {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L244-L286` → after: `L918-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L918-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L918-L959) · [Before (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L244-L286)

```diff
-     oC._Counter = 0
-   },
-   42701: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => PC
-     });
-     var oC = lC(39144),
-       aC = lC(42704);
-     class PC {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || DC && !this.pickedMesh.isVerticesDataPresent(aC.l.NormalKind)) return null;
- ... (27 more removed lines; see GitHub link above)
+     const uF = (0, WF.memo)((function(FF) {
+       let {
+         round: jF,
+         markers: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, qF.C)(), [oF, vF] = (0, WF.useState)(null), tF = fF(oF), KF = "round" === jF.wire[0] ? jF.wire[5] : null;
+       if ((0, WF.useLayoutEffect)((() => {
+           if (!oF) return;
+           const FF = oF.querySelector(".FortsClock"),
+             jF = () => {
+               pF.setTopBarBottom((null !== FF && void 0 !== FF ? FF : oF).getBoundingClientRect().bottom), pF.refreshRootFont()
+             };
+           jF();
+           const HF = new ResizeObserver(jF);
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L288-L309` → after: `L961-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L961-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L961-L1006) · [Before (L288-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L288-L309)

```diff
-           }
-           let lC = CC.getWorldMatrix();
-           CC.nonUniformScaling && (oC.g.Matrix[0].mF(lC), lC = oC.g.Matrix[0], lC.setTranslationFromFloats(0, 0, 0), lC.invert(), lC.transposeToRef(oC.g.Matrix[1]), lC = oC.g.Matrix[1]), oC.k.TransformNormalToRef(DC, lC, DC)
-         };
-         if (CC && vC(this.pickedMesh, lC), this.ray) {
-           const DC = oC.g.tQ[0].mF(lC);
-           CC || vC(this.pickedMesh, DC), oC.k.Dot(DC, this.ray.direction) > 0 && lC.negateInPlace()
-         }
-         return lC.normalize(), lC
-       }
-       getTextureCoordinates() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aC.l.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(CC)) return null;
-         const DC = this.pickedMesh.VaC();
-         if (!DC) return null;
-         const lC = this.pickedMesh.getVerticesData(CC);
- ... (6 more removed lines; see GitHub link above)
+           }), (0, XF.jsx)("div", {
+             className: "FortsTrackLine",
+             style: {
+               left: `${sF}%`
+             }
+           }, gF)]
+         }), (0, XF.jsxs)("div", {
+           className: "FortsCrest Snow",
+           children: [(0, XF.jsx)(mF, {
+             className: "FortsCrestIcon"
+           }), (0, XF.jsx)("span", {
+             children: HF("snowballFortsHud:snow")
+           }), "Snow" === CF && (0, XF.jsx)("em", {
+             children: HF("snowballFortsHud:you")
+           })]
+         }), (0, XF.jsx)(rF, {
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L311-L317` → after: `L1008-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1008-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1008-L1040) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L311-L317)

```diff
-   },
-   42496: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => PC
-     });
-     var oC = lC(42366);
-     let aC = !1;
+     const kF = (0, WF.memo)((function(FF) {
+       let {
+         reticle: jF
+       } = FF;
+       return (0, XF.jsxs)("div", {
+         className: "FortsReticle",
+         ref: jF.bindElement,
+         children: [(0, XF.jsxs)("svg", {
+           viewBox: "-20 -20 40 40",
+           children: [(0, XF.jsx)("circle", {
+             className: "FortsReticleTrack",
+             r: 15
+           }), (0, XF.jsx)("circle", {
+             className: "FortsReticleFill",
+             r: 15,
+             style: {
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L319-L326` → after: `L1042-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1042-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1042-L1068) · [Before (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L319-L326)

```diff
-     function PC() {
-       aC || (aC = !0, oC.ThinEngine.prototype.updateDynamicIndexBuffer = function(CC, DC) {
-         let lC;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(CC), lC = CC.is32Bits ? DC instanceof Uint32Array ? DC : new Uint32Array(DC) : DC instanceof Uint16Array ? DC : new Uint16Array(DC), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, lC, … [truncated]
-       }, oC.ThinEngine.prototype.updateDynamicVertexBuffer = function(CC, DC, lC, oC) {
-         this.bindArrayBuffer(CC), void 0 === lC && (lC = 0);
-         const aC = DC.byteLength || DC.length;
-         void 0 === oC || oC >= aC && 0 === lC ? DC instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, new Float32Array(DC)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, DC) : DC instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, new Floa … [truncated]
+     function PF(FF) {
+       let {
+         self: jF
+       } = FF;
+       const {
+         frost: pF,
+         frostMax: HF,
+         frozenEndsAt: oF
+       } = jF;
+       return pF <= 0 || 0 !== oF ? null : (0, XF.jsxs)(XF.Fragment, {
+         children: [(0, XF.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: pF / HF
+           }
+         }), (0, XF.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L329-L333` → after: `L1071-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1071-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1071-L1281) · [Before (L329-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L329-L333)

```diff
-   },
-   42461: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => oC
-     });
+ 
+     function NF(FF) {
+       let {
+         self: jF,
+         frozenByName: pF,
+         markers: HF
+       } = FF;
+       const {
+         t: oF
+       } = (0, qF.C)(), vF = (0, lF.e)(jF.frozenEndsAt), WF = 0 !== jF.frozenEndsAt && vF > 0, tF = (0, lF.e)(jF.protectedEndsAt) > 0 && 0 !== jF.protectedEndsAt;
+       return iF("FortsStateFrozen", WF), WF ? (0, XF.jsxs)("div", {
+         className: zF()("FortsFrozen", {
+           Thawing: jF.thawing
+         }),
+         children: [(0, XF.jsx)("div", {
+           className: "FortsFrost"
+ ... (195 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L335-L336` → after: `L1283-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1283-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1283-L1375) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L335-L336)

```diff
-       get underlyingResource() {
-         return this._webGLTexture
+       constructor(FF, jF, pF) {
+         this.api = FF, this.localPlayerId = jF, this.store = pF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
+           this.bar = FF ? {
+             root: FF,
+             fill: FF.querySelector(".FortsThawBarFill"),
+             seconds: FF.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = FF => {
+           this.root = FF, this.shownSelfFrozen = !1
+         }, this.bindArrow = FF => {
+           this.arrow = FF, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.RJ = () => {
+           this.viewport = {
+ ... (77 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L338-L342` → after: `L1377-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1377-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1377-L1393) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L338-L342)

```diff
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           DC = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = DC, !CC && (CC = DC.createTexture(), !CC)) throw new Error("Unable to create webGL texture");
-         this.set(CC)
+       dispose() {
+         window.removeEventListener("resize", this.RJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(FF, jF, pF, HF, vF, WF) {
+         let tF = this.thaw.get(FF);
+         tF || (tF = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(FF, tF)), pF && !tF.inRange && (tF.enteredAt = WF);
+         let KF = 0;
+         var zF;
+         (vF && (KF = HF + (WF - this.store.markersAt) / oF * 100), pF && (KF = Math.max(KF, (WF - tF.enteredAt) / oF * 100)), KF = pF || vF ? Math.min(100, Math.max(KF, tF.shownPct)) : 0, pF !== tF.inRange && (tF.inRange = pF, jF.marker.classList.toggle("InRange", pF)), Math.roun … [truncated]
+         tF.shownPct = KF;
+         const CF = Kj(KF);
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L344-L346` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1395-L1397) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L344-L346)

```diff
-       setUsage() {}
-       set(CC) {
-         this._webGLTexture = CC
+       showFlags(FF, jF, pF, HF) {
+         const oF = (pF ? 1 : 0) | (HF ? 2 : 0);
+         this.shownFlags.get(FF) === oF && this.shownMarkerEls.get(FF) === jF || (this.shownFlags.set(FF, oF), this.shownMarkerEls.set(FF, jF), jF.classList.toggle("AtEdge", pF), jF.classList.toggle("NearCentre", HF))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L348-L349` → after: `L1399-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1399-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1399-L1413) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L348-L349)

```diff
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+       spreadOnScreen(FF) {
+         const {
+           width: jF,
+           height: pF
+         } = this.viewport;
+         for (let HF = 0; HF < 4; HF++) {
+           const HF = this.screenPlaced.find((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 52));
+           if (!HF) break;
+           const oF = FF.x >= HF.x ? 1 : -1;
+           FF.x = Math.max(2, Math.min(98, HF.x + oF * (60 / jF) * 100))
+         }
+         this.screenPlaced.push({
+           x: FF.x,
+           y: FF.y
+         })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L351-L352` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1415-L1427) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L351-L352)

```diff
-       addMSAARenderBuffer(CC) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(CC)
+       spreadOnEdge(FF) {
+         const {
+           width: jF,
+           height: pF
+         } = this.viewport, HF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
+         for (let oF = 0; oF < 6; oF++) {
+           if (!this.edgePlaced.some((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 48))) break;
+           HF ? FF.y = Math.min(90, FF.y + 48 / pF * 100) : FF.x = Math.min(90, FF.x + 48 / jF * 100)
+         }
+         this.edgePlaced.push({
+           x: FF.x,
+           y: FF.y
+         })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L354-L357` → after: `L1429-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1429-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1429-L1457) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L354-L357)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const CC of this._MSAARenderBuffers) this._context.deleteRenderbuffer(CC);
-           this._MSAARenderBuffers = null
+       showBar(FF) {
+         var jF;
+         if (!this.bar) return;
+         const pF = Math.round(FF);
+         if (pF === this.barShownPct) return;
+         const HF = pF >= 0;
+         if (HF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", HF), this.barShownPct = pF, pF < 0) return;
+         null === (jF = this.bar.fill) || void 0 === jF || jF.style.setProperty("transform", `scaleX(${pF/100})`);
+         const oF = Kj(FF);
+         this.bar.seconds && oF !== this.barSeconds && (this.barSeconds = oF, this.bar.seconds.textContent = oF)
+       }
+       keepThawFor(FF) {
+         FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
+       }
+       drawRing(FF, jF, pF, oF, vF, WF) {
+         var tF;
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L360-L365` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1462-L1467) · [Before (L360-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L360-L365)

```diff
-       getMSAARenderBuffer() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[CC] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       turnArrow(FF) {
+         const [jF, pF, HF] = this.store.frozenBy;
+         if (!this.arrow || !jF || !this.api.checkValid(this.localPlayerId)) return;
+         const oF = this.api.LJ(this.localPlayerId),
+           vF = Math.round(180 * (Math.atan2(pF - oF[0], HF - oF[2]) - FF) / Math.PI);
+         vF !== this.shownArrowDeg && (this.shownArrowDeg = vF, this.arrow.style.transform = `rotate(${vF}deg)`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L368-L378` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1470-L1472) · [Before (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L368-L378)

```diff
-   },
-   42421: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => XC
-     });
-     var oC = lC(39174),
-       aC = lC(42373),
-       PC = lC(39165),
-       AC = lC(40814),
-       KC = lC(39157),
-       LC = lC(42430);
+     const tj = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       Kj = FF => `${Math.max(0,(100-FF)/100*1.5).toFixed(1)}s`,
+       zj = "FortsHudActive";
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L380-L439` → after: `L1474-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1474-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1474-L1516) · [Before (L380-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L380-L439)

```diff
-       constructor() {
-         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, CC && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
-       }
-       set zOffset(CC) {
-         this._zOffset !== CC && (this._zOffset = CC, this._isZOffsetDirty = !0)
-       }
-       get zOffsetUnits() {
-         return this._zOffsetUnits
-       }
- ... (44 more removed lines; see GitHub link above)
+       constructor(FF, jF, pF) {
+         this.api = FF, this.localPlayerId = jF, this.store = pF, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = FF => {
+           this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = FF => {
+           this.frostElement = FF
+         }, document.body.classList.add(zj)
+       }
+       frame() {
+         const FF = this.element;
+         if (!FF) return;
+         const jF = performance.now(),
+           {
+             reloadEndsAt: pF,
+             reloadMs: HF,
+             frozenEndsAt: oF
+           } = this.store.self,
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L441` → after: `L1518-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1518-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1518-L1542) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L441)

```diff
-     }
+       dispose() {
+         for (const FF of this.timers.values()) window.clearTimeout(FF);
+         document.body.classList.remove(zj), this.element = null
+       }
+       flash(FF, jF) {
+         const pF = this.element;
+         pF && (pF.classList.remove(FF), pF.offsetWidth, pF.classList.add(FF), window.clearTimeout(this.timers.get(FF)), this.timers.set(FF, window.setTimeout((() => {
+           pF.classList.remove(FF)
+         }), jF)))
+       }
+     }
+     var qj = pF(3120),
+       gj = pF(84);
+     const ij = [22, 7, 22],
+       lj = [6, 8],
+       sj = .35,
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L443-L513` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1544-L1545) · [Before (L443-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L443-L513)

```diff
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(CC) {
-         this._func !== CC && (this._func = CC, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(CC) {
-         this._backFunc !== CC && (this._backFunc = CC, this._isStencilFuncDirty = !0)
-       }
-       get funcRef() {
- ... (55 more removed lines; see GitHub link above)
+       constructor(FF) {
+         this.store = FF, this.tier = (0, gj.isMobile)() ? Jj : yj, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L515-L516` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1547-L1559) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L515-L516)

```diff
-       set enabled(CC) {
-         this._enabled !== CC && (this._enabled = CC, this._isStencilTestDirty = !0)
+       onAfterRender(FF, jF) {
+         var pF;
+         const HF = performance.now(),
+           oF = 0 === this.lastMs ? 0 : Math.min(HF - this.lastMs, 250) / 1e3;
+         this.lastMs = HF;
+         const vF = this.perS();
+         if (vF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + vF * oF, vF / 4);
+         const WF = Math.floor(this.budget);
+         if (WF < 1) return;
+         this.budget -= WF, this.at[0] = jF[0], this.at[1] = jF[1] + 10, this.at[2] = jF[2];
+         const tF = null !== (pF = this.system) && void 0 !== pF ? pF : this.create(FF);
+         tF.moveTo(this.at, ij), tF.emit(WF)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L518-L520` → after: `L1561-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1561-L1563) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L518-L520)

```diff
-       constructor() {
-         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, CC && this.reset()
+       dispose() {
+         var FF;
+         null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L522-L523` → after: `L1565-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1565-L1567) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L522-L523)

```diff
-       reset() {
-         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
+       perS() {
+         const FF = this.store.round.wire;
+         return "round" !== FF[0] ? 0 : "blizzard" === FF[5] || "suddenDeath" === FF[5] ? this.tier.heavy : this.tier.light
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L525-L528` → after: `L1569-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1569-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1569-L1600) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L525-L528)

```diff
-       apply(CC) {
-         if (!CC) return;
-         const DC = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
-         this.enabled = DC ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = DC ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = DC ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = DC ? this.stencilMaterial. … [truncated]
+       create(FF) {
+         return this.system = FF.createParticles({
+           texture: "square_particle",
+           Nq: Math.ceil(this.tier.heavy * lj[1]),
+           minLifeTime: lj[0] / Zj,
+           maxLifeTime: lj[1] / Zj,
+           minEmitPower: 2 * Zj,
+           maxEmitPower: 2 * Zj * 1.3,
+           minSize: .07,
+           maxSize: .15,
+           emitRate: 0,
+           gravity: [0, 0, 0],
+           dir1: [-.35, -1, -.35],
+           dir2: [sj, -1, sj],
+           colorGradients: [{
+             timeFraction: 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L532-L566` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1604-L1605) · [Before (L532-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L532-L566)

```diff
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = cC.ALWAYS, this.opStencilFail = cC.KEEP, this.opDepthFail = cC.KEEP, this.opStencilDepthPass = cC.REPLACE, this.backFunc = cC.ALWAYS, this.backOpStencilFail = cC.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(CC) {
-         this.func = CC
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
-       set stencilBackFunc(CC) {
- ... (19 more removed lines; see GitHub link above)
+       constructor(FF) {
+         this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L568-L569` → after: `L1607-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1607-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1607-L1623) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L568-L569)

```diff
-       get stencilOpDepthFail() {
-         return this.opDepthFail
+       add(FF, jF, pF) {
+         const HF = document.createElement("div");
+         HF.className = pF ? "FortsSplat Froze" : "FortsSplat", HF.hidden = !0;
+         for (let oF = 0; oF < 8; oF++) {
+           const FF = document.createElement("i");
+           FF.style.rotate = 45 * oF + "deg", HF.append(FF)
+         }
+         if (pF) {
+           const FF = document.createElement("b");
+           FF.textContent = "FROZEN!", HF.append(FF)
+         }
+         this.root.append(HF), this.splats.push({
+           element: HF,
+           victimId: FF,
+           feet: jF,
+           until: performance.now() + (pF ? 800 : 450)
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L571-L572` → after: `L1625-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1625-L1635) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L571-L572)

```diff
-       set stencilOpDepthFail(CC) {
-         this.opDepthFail = CC
+       frame(FF) {
+         if (0 === this.splats.length) return;
+         const jF = performance.now();
+         this.splats = this.splats.filter((pF => {
+           var HF;
+           if (jF >= pF.until) return pF.element.remove(), !1;
+           const oF = null !== (HF = this.api.getPositionView(pF.victimId)) && void 0 !== HF ? HF : pF.feet;
+           this.target[0] = oF[0], this.target[1] = oF[1] + 1.1, this.target[2] = oF[2];
+           const vF = FF.projectWorldPosToViewport(this.target);
+           return (0, Hj.h)(pF.element, !vF), vF && (0, Hj.e)(pF.element, vF.x, vF.y), !0
+         }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L574-L575` → after: `L1637-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1637-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/294.js#L1637-L1704) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/294.js#L574-L575)

```diff
-       get stencilOpStencilDepthPass() {
-         return this.opStencilDepthPass
+       dispose() {
+         this.root.remove(), this.splats = []
+       }
+     }
+     const hj = function(FF, jF, pF, HF) {
+       let {
+         localPlayerId: oF
+       } = HF;
+       const vF = new YF;
+       let KF = null,
+         zF = null,
+         CF = null;
+       const qF = new Rj(vF);
+       let gF = null,
+         iF = null;
+       return {
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295, 677];
+ export const ids = [295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L40) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   42376: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
+   42330: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => zF
+     });
+     var HF = pF(5883);
+     const oF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+ 
+     function vF(FF) {
+       return new Promise(((jF, pF) => {
+         FF.onsuccess = () => {
+           jF(FF.result)
+         }, FF.onerror = () => {
+           pF(FF.error)
+         }
+       }))
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L32` → after: `L42-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L42-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/295.js#L42-L785) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L32)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
-       }
-     }
-     oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
-   },
-   65051: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       postprocessVertexShader: () => AC
-     });
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
+       }
+       putRecording(FF) {
+         this.write(["recordings"], (jF => {
+           jF.objectStore("recordings").put(FF)
+ ... (728 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   42614: (CC, DC, lC) => {
+   42349: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L7) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L12)

```diff
-       f: () => LC,
-       j: () => kC,
-       m: () => vC,
-       o: () => KC,
-       p: () => bC
+       i: () => ci
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L14-L15` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L131) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L14-L15)

```diff
-     var oC = lC(40814),
-       aC = lC(42619);
+     const HF = "0.9.4",
+       oF = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: HF
+       };
+     var vF = oF;
+     const WF = "$early_access_features",
+       tF = "$active_feature_flags",
+       KF = "$feature_flag_details",
+       zF = "$feature_flag_errors",
+       CF = "$feature_flag_evaluated_at",
+       qF = "$feature_flag_request_id",
+       gF = "$minimal_flag_called_events",
+       iF = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L17-L45` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L133-L134) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L17-L45)

```diff
-     function PC(CC, DC, lC, oC) {
-       switch (DC) {
-         case 5120: {
-           let DC = CC.getInt8(lC);
-           return oC && (DC = Math.max(DC / 127, -1)), DC
-         }
-         case 5121: {
-           let DC = CC.getUint8(lC);
-           return oC && (DC /= 255), DC
-         }
-         case 5122: {
-           let DC = CC.getInt16(lC, !0);
-           return oC && (DC = Math.max(DC / 32767, -1)), DC
-         }
-         case 5123: {
-           let DC = CC.getUint16(lC, !0);
- ... (13 more removed lines; see GitHub link above)
+     function gp(FF, jF) {
+       return -1 !== FF.indexOf(jF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L48-L76` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L143-L161) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L48-L76)

```diff
-     function AC(CC, DC, lC, oC, PC) {
-       switch (DC) {
-         case 5120:
-           oC && (PC = Math.round(127 * PC)), CC.setInt8(lC, PC);
-           break;
-         case 5121:
-           oC && (PC = Math.round(255 * PC)), CC.setUint8(lC, PC);
-           break;
-         case 5122:
-           oC && (PC = Math.round(32767 * PC)), CC.setInt16(lC, PC, !0);
-           break;
-         case 5123:
-           oC && (PC = Math.round(65535 * PC)), CC.setUint16(lC, PC, !0);
-           break;
-         case 5131:
-           CC.setUint16(lC, (0, aC.g)(PC), !0);
- ... (13 more removed lines; see GitHub link above)
+     function sp(FF) {
+       var jF;
+       const pF = [];
+       return null !== (jF = JSON.stringify(FF, (function(FF, jF) {
+         if ("bigint" == typeof jF) return jF.toString();
+         if ("function" != typeof jF && "symbol" != typeof jF) {
+           if (jF instanceof Error) return {
+             name: jF.name,
+             message: jF.message,
+             stack: jF.stack
+           };
+           if (jF && "object" == typeof jF) {
+             for (; pF.length > 0 && pF[pF.length - 1] !== this;) pF.pop();
+             if (pF.includes(jF)) return "[Circular]";
+             pF.push(jF)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L80-L94` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L191) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L80-L94)

```diff
-       switch (CC) {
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
-           throw new Error(`Invalid type '${CC}'`)
-       }
+       return null === FF || "object" != typeof FF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L97-L118` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L194-L195) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L97-L118)

```diff
-     function LC(CC, DC, lC, oC, aC, LC, vC, bC) {
-       const cC = new Array(oC),
-         hC = new Array(oC);
-       if (CC instanceof Array) {
-         let aC = DC / 4;
-         const PC = lC / 4;
-         for (let DC = 0; DC < LC; DC += oC) {
-           for (let DC = 0; DC < oC; DC++) cC[DC] = hC[DC] = CC[aC + DC];
-           bC(hC, DC);
-           for (let DC = 0; DC < oC; DC++) cC[DC] !== hC[DC] && (CC[aC + DC] = hC[DC]);
-           aC += PC
-         }
-       } else {
-         const kC = ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
-           QC = KC(aC);
-         for (let CC = 0; CC < LC; CC += oC) {
- ... (6 more removed lines; see GitHub link above)
+     function ap(FF, jF) {
+       return {}.toString.call(FF) === `[object ${jF}]`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L121-L139` → after: `L198-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L198-L207) · [Before (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L121-L139)

```diff
-     function vC(CC, DC, lC, aC, PC, AC, vC, bC) {
-       const cC = DC * KC(lC),
-         hC = vC * DC;
-       if (5126 !== lC || PC !== cC) {
-         const oC = new Float32Array(hC);
-         return LC(CC, aC, PC, DC, lC, hC, AC, ((CC, lC) => {
-           for (let aC = 0; aC < DC; aC++) oC[lC + aC] = CC[aC]
-         })), oC
-       }
-       if (!(CC instanceof Array || CC instanceof Float32Array) || 0 !== aC || CC.length !== hC) {
-         if (CC instanceof Array) {
-           const DC = aC / 4;
-           return CC.slice(DC, DC + hC)
-         }
-         if (ArrayBuffer.isView(CC)) {
-           const DC = CC.byteOffset + aC;
- ... (3 more removed lines; see GitHub link above)
+     function Vp(FF) {
+       switch ({}.toString.call(FF)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return dp(FF, Error)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L144-L216` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L211-L212) · [Before (L144-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L144-L216)

```diff
-     function bC(CC, DC, lC, aC, PC, AC, vC) {
-       const bC = KC(lC),
-         cC = function(CC) {
-           switch (CC) {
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
- ... (57 more removed lines; see GitHub link above)
+     function Ep(FF) {
+       return "u" > typeof Event && dp(FF, Event)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L220-L224` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L216-L218) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L220-L224)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(CC)) {
-         for (let aC = 0; aC < DC; aC++)
-           if (CC[lC + aC] - oC > 65535) return !0;
+       try {
+         return FF instanceof jF
+       } catch (FF) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L230-L274` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L226-L231) · [Before (L230-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L230-L274)

```diff
-     function kC(CC) {
-       const DC = CC.buffer;
-       if (DC instanceof ArrayBuffer) return CC;
-       const lC = new ArrayBuffer(CC.byteLength);
-       return new Uint8Array(lC).set(new Uint8Array(DC, CC.byteOffset, CC.byteLength)), lC
-     }
-   },
-   42411: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => uC,
-       i: () => nC,
-       q: () => wC,
-       m: () => TC,
-       u: () => dC
-     });
-     class oC {
- ... (29 more removed lines; see GitHub link above)
+     function Up(FF, jF, pF, HF, oF, vF, WF) {
+       try {
+         var tF = FF[vF](WF),
+           KF = tF.value
+       } catch (FF) {
+         return void pF(FF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L277-L299` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L235-L244) · [Before (L277-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L277-L299)

```diff
-     class aC {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(CC) {
-         this._lines.length = 0;
-         for (const DC of CC) {
-           if (!DC || "\r" === DC) continue;
-           if ("#" === DC[0]) {
-             this._lines.push(DC);
- ... (7 more removed lines; see GitHub link above)
+ 
+     function ep(FF) {
+       return function() {
+         var jF = this,
+           pF = arguments;
+         return new Promise((function(HF, oF) {
+           var vF = FF.apply(jF, pF);
+ 
+           function WF(FF) {
+             Up(vF, HF, oF, WF, tF, "next", FF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L301-L309` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L246-L248) · [Before (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L301-L309)

```diff
-           const lC = CC.indexOf(";");
-           if (-1 === lC) this._lines.push(CC);
-           else if (lC === CC.length - 1) CC.length > 1 && this._lines.push(CC);
-           else {
-             const CC = DC.split(";");
-             for (let DC = 0; DC < CC.length; DC++) {
-               let lC = CC[DC];
-               lC && (lC = lC.trim(), lC && this._lines.push(lC + (DC !== CC.length - 1 ? ";" : "")))
-             }
+ 
+           function tF(FF) {
+             Up(vF, HF, oF, WF, tF, "throw", FF)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L311` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L250-L251) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L311)

```diff
-         }
+           WF(void 0)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L314-L321` → after: `L254-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L254-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L254-L275) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L314-L321)

```diff
-     class PC extends oC {
-       process(CC, DC, lC) {
-         for (let oC = 0; oC < this.children.length; oC++) {
-           const aC = this.children[oC];
-           if (aC.isValid(CC)) return aC.process(CC, DC, lC)
-         }
-         return ""
-       }
+     const Gp = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       Sp = new Map,
+       wp = function(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!FF) return !1;
+         const pF = function(FF, jF) {
+             let pF = "";
+             for (let HF = 0; jF.length > HF; HF++) {
+               const FF = jF[HF];
+               pF += FF.length + ":" + FF
+             }
+             return FF.length + ":" + FF + "|" + jF.length + ":" + pF
+           }(FF, jF),
+           HF = Sp.get(pF);
+         if (void 0 !== HF) return HF;
+         const oF = FF.toLowerCase(),
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L323-L325` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L277-L279) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L323-L325)

```diff
-     class AC extends oC {
-       isValid(CC) {
-         return this.testExpression.isTrue(CC)
+     var rp = class {
+       constructor(FF) {
+         this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = cp(FF.bucketSize, 0, 100, FF._logger), this._refillRate = cp(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = cp(FF.refillInterval, 0, 864e5, FF._logger)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L327-L330` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L281-L283) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L327-L330)

```diff
-     }
-     class KC {
-       isTrue(CC) {
-         return !0
+       _applyRefill(FF, jF) {
+         const pF = Math.floor((jF - FF.lastAccess) / this._refillInterval);
+         pF > 0 && (FF.tokens = Math.min(FF.tokens + pF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + pF * this._refillInterval)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L332-L375` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L285-L293) · [Before (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L332-L375)

```diff
-       static postfixToInfix(CC) {
-         const DC = [];
-         for (const lC of CC)
-           if (void 0 === KC._OperatorPriority[lC]) DC.push(lC);
-           else {
-             const CC = DC[DC.length - 1],
-               oC = DC[DC.length - 2];
-             DC.length -= 2, DC.push(`(${oC}${lC}${CC})`)
-           } return DC[DC.length - 1]
-       }
-       static infixToPostfix(CC) {
-         const DC = KC._InfixToPostfixCache.get(CC);
-         if (DC) return DC.accessTime = Date.now(), DC.result;
-         if (!CC.includes("&&") && !CC.includes("||") && !CC.includes(")") && !CC.includes("(")) return [CC];
-         const lC = [];
-         let oC = -1;
- ... (28 more removed lines; see GitHub link above)
+       consumeRateLimit(FF) {
+         var jF;
+         const pF = Date.now(),
+           HF = String(FF);
+         let oF = this._buckets[HF];
+         return oF ? this._applyRefill(oF, pF) : (oF = {
+           tokens: this._bucketSize,
+           lastAccess: pF
+         }, this._buckets[HF] = oF), 0 === oF.tokens || (oF.tokens--, 0 === oF.tokens && (null === (jF = this._onBucketRateLimited) || void 0 === jF || jF.call(this, FF)), 0 === oF.tokens)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L377-L379` → after: `L295-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L295-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L295-L484) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L377-L379)

```diff
-       static ClearCache() {
-         const CC = Array.from(KC._InfixToPostfixCache.entries()).sort(((CC, DC) => CC[1].accessTime - DC[1].accessTime));
-         for (let DC = 0; DC < KC.InfixToPostfixCacheCleanupSize; DC++) KC._InfixToPostfixCache.delete(CC[DC][0])
+       stop() {
+         this._buckets = {}
+       }
+     };
+     const kp = "Mobile",
+       Pp = "Android",
+       Np = "Tablet",
+       FH = "Android Tablet",
+       jH = "iPad",
+       pH = "Apple Watch",
+       HH = "Safari",
+       oH = "BlackBerry",
+       vH = "Samsung Internet",
+       WH = "Chrome",
+       tH = "Chrome iOS",
+       KH = "Internet Explorer",
+ ... (174 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L382-L391` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L488-L495) · [Before (L382-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L382-L391)

```diff
-     KC.InfixToPostfixCacheLimitSize = 5e4, KC.InfixToPostfixCacheCleanupSize = 25e3, KC._InfixToPostfixCache = new Map, KC._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, KC._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class LC extends KC {
-       constructor(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = CC, this.not = DC
+ 
+     function vo(FF, jF) {
+       if (!jF) return FF;
+       let pF = [];
+       try {
+         pF = Object.keys(jF)
+       } catch (FF) {
+         pF = []
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L393-L395` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L497-L509) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L393-L395)

```diff
-       isTrue(CC) {
-         let DC = void 0 !== CC[this.define];
-         return this.not && (DC = !DC), DC
+       for (const HF of pF) {
+         let pF;
+         try {
+           pF = jF[HF]
+         } catch (FF) {
+           pF = Ho
+         }
+         Object.defineProperty(FF, HF, {
+           value: pF,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L398-L400` → after: `L513-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L513-L524) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L398-L400)

```diff
-     class vC extends KC {
-       isTrue(CC) {
-         return this.leftOperand.isTrue(CC) || this.rightOperand.isTrue(CC)
+     Date, Date;
+     const Wo = 3e5;
+     var to = class {
+       record(FF) {
+         if ("too-large" === FF.kind) return;
+         if ("retry-later" !== FF.kind) return void this.reset();
+         if (!FF.retryAfterMs) return;
+         const jF = this.isOpen(),
+           pF = Date.now(),
+           HF = Math.min(FF.retryAfterMs, Wo);
+         if (!jF) return this._installedAt = pF, void(this._until = pF + HF);
+         this._until = Math.max(this._until, Math.min(pF + HF, this._installedAt + Wo))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L402-L405` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L526-L530) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L402-L405)

```diff
-     }
-     class bC extends KC {
-       isTrue(CC) {
-         return this.leftOperand.isTrue(CC) && this.rightOperand.isTrue(CC)
+       remainingMs() {
+         const FF = Date.now();
+         if (this._installedAt - 5e3 > FF) return this.reset(), 0;
+         const jF = Math.min(Wo, Math.max(0, this._until - FF));
+         return 0 === jF && this.reset(), jF
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L407-L410` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L532-L533) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L407-L410)

```diff
-     }
-     class cC extends KC {
-       constructor(CC, DC, lC) {
-         super(), this.define = CC, this.operand = DC, this.testValue = lC
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L412-L413` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L535-L536) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L415-L439` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L538-L539) · [Before (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L415-L439)

```diff
-       isTrue(CC) {
-         let DC = !1;
-         const lC = parseInt(void 0 != CC[this.define] ? CC[this.define] : this.define),
-           oC = parseInt(void 0 != CC[this.testValue] ? CC[this.testValue] : this.testValue);
-         if (isNaN(lC) || isNaN(oC)) return !1;
-         switch (this.operand) {
-           case ">":
-             DC = lC > oC;
-             break;
-           case "<":
-             DC = lC < oC;
-             break;
-           case "<=":
-             DC = lC <= oC;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L441-L451` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L541-L542) · [Before (L441-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L441-L451)

```diff
-     }
-     var hC = lC(42405),
-       kC = lC(42401);
-     const QC = /defined\s*?\((.+?)\)/g,
-       rC = /defined\s*?\[(.+?)\]/g,
-       yC = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       iC = /__decl__/,
-       XC = /light\{X\}.(\w*)/g,
-       RC = /\{X\}/g,
-       EC = [],
-       xC = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     };
+     const Ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L453-L454` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L544-L546) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L453-L454)

```diff
-     function nC(CC) {
-       CC.processor && CC.processor.initializeShaders && CC.processor.initializeShaders(CC.processingContext)
+     function zo(FF, jF) {
+       return "string" == typeof(pF = FF) && Ko.test(pF) ? FF : jF();
+       var pF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L457-L479` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L549-L559) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L457-L479)

```diff
-     function wC(CC, DC, lC, oC) {
-       DC.processor?.preProcessShaderCode && (CC = DC.processor.preProcessShaderCode(CC, DC.isFragment)), TC(CC, DC, (CC => {
-         DC.processCodeAfterIncludes && (CC = DC.processCodeAfterIncludes(DC.isFragment ? "fragment" : "vertex", CC, DC.defines));
-         const aC = function(CC, DC, lC) {
-           let oC = function(CC, DC) {
-             if (DC.processor?.noPrecision) return CC;
-             const lC = DC.shouldUseHighPrecisionShader; - 1 === CC.indexOf("precision highp float") ? CC = lC ? "precision highp float;\n" + CC : "precision mediump float;\n" + CC : lC || (CC = CC.replace("precision highp float", "precision mediump float"));
-             return CC
-           }(CC, DC);
-           if (!DC.processor) return oC;
-           if (0 === DC.processor.shaderLanguage && -1 !== oC.indexOf("#version 3") && (oC = oC.replace("#version 300 es", ""), !DC.processor.parseGLES3)) return oC;
-           const aC = DC.defines,
-             PC = UC(DC, lC);
-           DC.processor.preProcessor && (oC = DC.processor.preProcessor(oC, aC, PC, DC.isFragment, DC.processingContext));
-           const AC = {};
-           oC = ZC(oC, PC, DC, AC), DC.processor.postProcessor && (oC = DC.processor.postProcessor(oC, aC, DC.isFragment, DC.processingContext, lC ? {
- ... (7 more removed lines; see GitHub link above)
+     function Co(FF, jF) {
+       const pF = new Error(jF);
+       try {
+         Object.defineProperty(pF, "name", {
+           value: FF,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (FF) {}
+       return pF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L486` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L562-L563) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L482-L486)

```diff
-     function uC(CC, DC, lC) {
-       return lC.processor && lC.processor.finalizeShaders ? lC.processor.finalizeShaders(CC, DC, lC.processingContext) : {
-         vertexCode: CC,
-         fragmentCode: DC
-       }
+     function qo(FF) {
+       return FF ? FF.split("#")[0] : FF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L490-L500` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L567-L571) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L490-L500)

```diff
-       const DC = /defined\((.+)\)/.exec(CC);
-       if (DC && DC.length) return new LC(DC[1].trim(), "!" === CC[0]);
-       const lC = ["==", "!=", ">=", "<=", "<", ">"];
-       let oC = "",
-         aC = 0;
-       for (oC of lC)
-         if (aC = CC.indexOf(oC), aC > -1) break;
-       if (-1 === aC) return new LC(CC);
-       const PC = CC.substring(0, aC).trim(),
-         AC = CC.substring(aC + oC.length).trim();
-       return new cC(PC, oC, AC)
+       try {
+         return FF()
+       } catch (FF) {
+         return
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L504-L522` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L575-L576) · [Before (L504-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L504-L522)

```diff
-       const lC = new AC,
-         oC = CC.substring(0, DC);
-       let aC = CC.substring(DC);
-       return aC = aC.substring(0, (aC.indexOf("//") + 1 || aC.length + 1) - 1).trim(), lC.testExpression = "#ifdef" === oC ? new LC(aC) : "#ifndef" === oC ? new LC(aC, !0) : function(CC) {
-         CC = CC.replace(QC, "defined[$1]");
-         const DC = KC.infixToPostfix(CC),
-           lC = [];
-         for (const aC of DC)
-           if ("||" !== aC && "&&" !== aC) lC.push(aC);
-           else if (lC.length >= 2) {
-           let CC = lC[lC.length - 1],
-             DC = lC[lC.length - 2];
-           lC.length -= 2;
-           const oC = "&&" == aC ? new bC : new vC;
-           "string" === typeof CC && (CC = CC.replace(rC, "defined($1)")), "string" === typeof DC && (DC = DC.replace(rC, "defined($1)")), oC.leftOperand = "string" === typeof DC ? jC(DC) : DC, oC.rightOperand = "string" === typeof CC ? jC(CC) : CC, lC.push(oC)
-         }
- ... (3 more removed lines; see GitHub link above)
+       const pF = setTimeout(FF, jF);
+       return null != pF && pF.unref && (null == pF || pF.unref()), pF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L525-L538` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L579-L580) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L525-L538)

```diff
-     function BC(CC, DC, lC, aC) {
-       let PC;
-       for (; sC(CC, lC, aC);) {
-         PC = CC.currentLine;
-         const AC = PC.substring(0, 5).toLowerCase();
-         if ("#else" === AC) {
-           const lC = new oC;
-           return DC.children.push(lC), void sC(CC, lC, aC)
-         }
-         if ("#elif" === AC) {
-           const CC = SC(PC, 5);
-           DC.children.push(CC), lC = CC
-         }
-       }
+     function so(FF, jF, pF) {
+       return Zo.apply(this, arguments)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L541-L572` → after: `L583-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L583-L592) · [Before (L541-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L541-L572)

```diff
-     function sC(CC, DC, lC) {
-       for (; CC.canRead;) {
-         CC.lineIndex++;
-         const aC = CC.currentLine;
-         if (aC.indexOf("#") >= 0) {
-           const oC = xC.exec(aC);
-           if (oC && oC.length) {
-             switch (oC[0]) {
-               case "#ifdef": {
-                 const oC = new PC;
-                 DC.children.push(oC);
-                 const AC = SC(aC, 6);
-                 oC.children.push(AC), BC(CC, oC, AC, lC);
-                 break
-               }
-               case "#else":
- ... (16 more removed lines; see GitHub link above)
+     function Zo() {
+       return (Zo = ep((function*(FF, jF, pF) {
+         let HF;
+         try {
+           return yield Promise.race([FF, new Promise(((FF, oF) => {
+             HF = io((() => {
+               try {
+                 null == pF || pF(), FF()
+               } catch (FF) {
+                 oF(FF)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L574-L576` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L594-L597) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L574-L576)

```diff
-             }
-             continue
-           }
+             }), jF)
+           }))])
+         } finally {
+           clearTimeout(HF)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L578-L584` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L599) · [Before (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L578-L584)

```diff
-         const AC = new oC;
-         if (AC.line = aC, DC.children.push(AC), "#" === aC[0] && "d" === aC[1]) {
-           const CC = aC.replace(";", "").split(" ");
-           AC.additionalDefineKey = CC[1], 3 === CC.length && (AC.additionalDefineValue = CC[2])
-         }
-       }
-       return !1
+       }))).apply(this, arguments)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L587-L600` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L602-L607) · [Before (L587-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L587-L600)

```diff
-     function ZC(CC, DC, lC, PC) {
-       const AC = new oC,
-         KC = new aC;
-       return KC.lineIndex = -1, KC.lines = CC.split("\n"), sC(KC, AC, PC), AC.process(DC, lC, PC)
-     }
- 
-     function UC(CC, DC) {
-       const lC = CC.defines,
-         oC = {};
-       for (const aC of lC) {
-         const CC = aC.replace("#define", "").replace(";", "").trim().split(" ");
-         oC[CC[0]] = CC.length > 1 ? CC[1] : ""
-       }
-       return 0 === CC.processor?.shaderLanguage && (oC.GL_ES = "true"), oC.__VERSION__ = CC.version, oC[CC.platformName] = "true", (0, kC.l)(oC, DC?.isNDCHalfZRange, DC?.FaC, DC?.useExactSrgbConversions), oC
+     function yo(FF) {
+       return yo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, yo(FF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L604-L634` → after: `L611-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L611-L618) · [Before (L604-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L604-L634)

```diff
-       let oC;
-       for (EC.length = 0; null !== (oC = yC.exec(CC));) EC.push(oC);
-       let aC = [CC],
-         PC = !1;
-       for (const KC of EC) {
-         let CC = KC[1];
-         if (-1 !== CC.indexOf("__decl__") && (CC = CC.replace(iC, ""), DC.supportsUniformBuffers && (CC = CC.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), CC += "Declaration"), !DC.includesShadersStore[CC]) {
-           const oC = DC.shadersRepository + "ShadersInclude/" + CC + ".fx";
-           return void dC.loadFile(oC, (oC => {
-             DC.includesShadersStore[CC] = oC, TC(aC.join(""), DC, lC)
-           }))
-         } {
-           let lC = DC.includesShadersStore[CC];
-           if (KC[2]) {
-             const CC = KC[3].split(",");
-             for (let DC = 0; DC < CC.length; DC += 2) {
- ... (15 more removed lines; see GitHub link above)
+       return (jF = function(FF) {
+         var jF = function(FF) {
+           if ("object" != yo(FF) || !FF) return FF;
+           var jF = FF[Symbol.toPrimitive];
+           if (void 0 !== jF) {
+             var pF = jF.call(FF, "string");
+             if ("object" != yo(pF)) return pF;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L636-L652` → after: `L620-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L620-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L620-L628) · [Before (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L636-L652)

```diff
-           const oC = [];
-           for (const CC of aC) {
-             const DC = CC.split(KC[0]);
-             for (let CC = 0; CC < DC.length - 1; CC++) oC.push(DC[CC]), oC.push(lC);
-             oC.push(DC[DC.length - 1])
-           }
-           aC = oC, PC = PC || lC.indexOf("#include<") >= 0 || lC.indexOf("#include <") >= 0
-         }
-       }
-       EC.length = 0;
-       const AC = aC.join("");
-       PC ? TC(AC.toString(), DC, lC) : lC(AC)
-     }
-     const dC = {
-       loadFile: (CC, DC, lC, oC, aC, PC) => {
-         throw (0, hC.l)("FileTools")
- ... (1 more removed lines; see GitHub link above)
+           return String(FF)
+         }(FF);
+         return "symbol" == yo(jF) ? jF : jF + ""
+       }(jF)) in FF ? Object.defineProperty(FF, jF, {
+         value: pF,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : FF[jF] = pF, FF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L667-L680` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L632-L637) · [Before (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L667-L680)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (DC ? DC + "\n" : "") + CC
-     }
- 
-     function AC(CC, DC, lC, PC, AC, KC, LC) {
-       const vC = LC || aC.loadFile;
-       if (!vC) throw (0, oC.l)("FileTools");
-       return vC(CC, DC, lC, PC, AC, KC)
-     }
- 
-     function KC(CC, DC, lC, oC) {
-       if (CC) return DC ? CC.IS_NDC_HALF_ZRANGE = "" : delete CC.IS_NDC_HALF_ZRANGE, lC ? CC.USE_REVERSE_DEPTHBUFFER = "" : delete CC.USE_REVERSE_DEPTHBUFFER, void(oC ? CC.USE_EXACT_SRGB_CONVERSIONS = "" : delete CC.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let CC = "";
-         return DC && (CC += "#define IS_NDC_HALF_ZRANGE"), lC && (CC && (CC += "\n"), CC += "#define USE_REVERSE_DEPTHBUFFER"), oC && (CC && (CC += "\n"), CC += "#define USE_EXACT_SRGB_CONVERSIONS"), CC
+       var pF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var HF = Object.getOwnPropertySymbols(FF);
+         jF && (HF = HF.filter((function(jF) {
+           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
+         }))), pF.push.apply(pF, HF)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L740` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L643-L651) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !oC[CC]) return oC[CC] = !0, `${CC} needs to be imported before as it contains a side-effect required by your code.`
+       for (var jF = 1; arguments.length > jF; jF++) {
+         var pF = null != arguments[jF] ? arguments[jF] : {};
+         jF % 2 ? Ro(Object(pF), !0).forEach((function(jF) {
+           Jo(FF, jF, pF[jF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Ro(Object(pF)).forEach((function(jF) {
+           Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
+         }))
+       }
+       return FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L742-L744` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L653) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L742-L744)

```diff
-     const PC = {};
-     let AC = !1,
-       KC = 0;
+     let ho, bo, Oo, Yo;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L746-L751` → after: `L655-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L655-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L655-L681) · [Before (L746-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L746-L751)

```diff
-     function LC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const oC = function() {
-         if ((lC || AC) && 0 === KC) {
-           const lC = `${CC}.${DC}`;
-           PC[lC] || (PC[lC] = !0, console.warn(`[Babylon.js] ${lC}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+     function Xo(FF) {
+       var jF;
+       const pF = globalThis._posthogChunkIds,
+         HF = globalThis._debugIds;
+       if (!pF && !HF) return;
+       const oF = pF ? Object.keys(pF) : [],
+         vF = HF ? Object.keys(HF) : [];
+       if (Yo && Qo(pF, oF, bo) && Qo(HF, vF, Oo)) return Yo;
+       bo = pF ? Do({}, pF) : void 0, Oo = HF ? Do({}, HF) : void 0, Yo = {}, null !== (jF = ho) && void 0 !== jF || (ho = {});
+       const WF = (jF, pF) => {
+         for (const oF of jF) {
+           const jF = pF[oF];
+           if (!jF) continue;
+           const vF = null == ho ? void 0 : ho[oF];
+           if (vF) {
+             Yo[vF] = jF;
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L754` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L684) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L754)

```diff
-       return oC.__isSideEffectStub = !0, oC
+       return HF && WF(vF, HF), pF && WF(oF, pF), Yo
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L757-L758` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L687-L688) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L757-L758)

```diff
-     function vC(CC) {
-       return !!CC && !CC.__isSideEffectStub
+     function Qo(FF, jF, pF) {
+       return FF && pF ? jF.length === Object.keys(pF).length && jF.every((jF => FF[jF] === pF[jF])) : FF === pF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L760-L853` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L690) · [Before (L760-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L760-L853)

```diff
- 
-     function bC(CC, DC) {
-       return {
-         get() {},
-         set(CC) {
-           Object.defineProperty(this, DC, {
-             value: CC,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
-         },
-         configurable: !0,
-         enumerable: !0
-       }
-     }
- ... (78 more removed lines; see GitHub link above)
+     var mo = class {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L855` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L692-L693) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L855)

```diff
-         super(CC, KC.d.LoadFileError), this.name = "LoadFileError", KC.c._setPrototypeOf(this, yC.prototype), DC instanceof oC.e ? this.request = DC : this.file = DC
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = FF, this.stackParser = jF, this.modifiers = pF
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L857-L860` → after: `L695-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L695-L707) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L857-L860)

```diff
-     }
-     class iC extends KC.g {
-       constructor(CC, DC) {
-         super(CC, KC.d.RequestFileError), this.request = DC, this.name = "RequestFileError", KC.c._setPrototypeOf(this, iC.prototype)
+       buildFromUnknown(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const pF = jF && jF.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           HF = this.buildCoercingContext(pF, jF, 0).apply(FF),
+           oF = this.buildParsingContext(jF),
+           vF = this.parseStacktrace(HF, oF);
+         return {
+           $exception_list: this.convertToExceptionList(vF, pF),
+           $exception_level: "error"
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L862-L865` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L709-L714) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L862-L865)

```diff
-     }
-     class XC extends KC.g {
-       constructor(CC, DC) {
-         super(CC, KC.d.ReadFileError), this.file = DC, this.name = "ReadFileError", KC.c._setPrototypeOf(this, XC.prototype)
+       modifyFrames(FF) {
+         var jF = this;
+         return ep((function*() {
+           for (const pF of FF) pF.stacktrace && pF.stacktrace.frames && Rp(pF.stacktrace.frames) && (pF.stacktrace.frames = yield jF.applyModifiers(pF.stacktrace.frames));
+           return FF
+         }))()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L867-L949` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L716-L722) · [Before (L867-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L867-L949)

```diff
-     }
-     const RC = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (lC, oC, aC) => 0 !== oC.status || aC >= CC || -1 !== lC.indexOf("file:") ? -1 : Math.pow(2, aC) * DC
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: CC => CC,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: CC => CC,
-         CleanUrl: CC => CC = CC.replace(/#/gm, "%23")
-       },
- ... (67 more removed lines; see GitHub link above)
+       coerceFallback(FF) {
+         var jF;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (jF = FF.syntheticException) || void 0 === jF ? void 0 : jF.stack,
+           synthetic: !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L951` → after: `L724-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L724-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L724-L753) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L951)

```diff
-         EC(PC, rC);
+       }
+       parseStacktrace(FF, jF) {
+         var pF;
+         let HF, oF;
+         if (null != FF.cause && (HF = this.parseStacktrace(FF.cause, jF)), "" != FF.stack && null != FF.stack) try {
+           oF = this.applyChunkIds(this.stackParser(FF.stack, FF.synthetic ? jF.skipFirstLines : 0), jF.chunkIdMap)
+         } catch (FF) {}
+         return Do(Do({}, FF), {}, {
+           cause: HF,
+           stack: oF,
+           errors: null === (pF = FF.errors) || void 0 === pF ? void 0 : pF.map((FF => this.parseStacktrace(FF, jF)))
+         })
+       }
+       applyChunkIds(FF, jF) {
+         return FF.map((FF => (FF.filename && jF && (FF.chunk_id = jF[FF.filename]), FF)))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L953-L995` → after: `L755-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L755-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L755-L783) · [Before (L953-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L953-L995)

```diff
-           iC = () => {
-             for (const CC of yC) CC.target.removeEventListener(CC.name, CC.handler);
-             yC.length = 0
-           };
-         yC.push({
-           target: rC,
-           name: "load",
-           handler: () => {
-             iC(), DC(rC), hC && rC.src && URL.revokeObjectURL(rC.src)
-           }
-         }), yC.push({
-           target: rC,
-           name: "error",
-           handler: CC => {
-             iC(), kC(CC), hC && rC.src && URL.revokeObjectURL(rC.src)
-           }
- ... (27 more removed lines; see GitHub link above)
+           HF = (FF, oF, vF) => {
+             var WF;
+             const tF = pF.length,
+               KF = void 0 === oF ? Do(Do({
+                 type: "string" == typeof jF.type && jF.type.length > 0 ? jF.type : "generic"
+               }, "boolean" == typeof jF.handled ? {
+                 handled: jF.handled
+               } : void 0 === jF.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof jF.synthetic ? jF.synthetic : FF.synthetic,
+                 exception_id: tF
+               }) : {
+                 type: "chained",
+                 source: vF,
+                 synthetic: FF.synthetic,
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L997-L1003` → after: `L785-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L785-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L785-L824) · [Before (L997-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L997-L1003)

```diff
-         if (!XC && !nC && aC && aC.enableTexturesOffline) aC.open(jC, wC);
-         else {
-           if (-1 !== PC.indexOf("file:")) {
-             const CC = decodeURIComponent(PC.substring(5).toLowerCase());
-             if (AC.FilesToLoad[CC] && "undefined" !== typeof URL) {
-               try {
-                 let DC;
+         return HF(FF), pF
+       }
+       buildParsingContext(FF) {
+         var jF;
+         return {
+           chunkIdMap: Xo(this.stackParser),
+           skipFirstLines: null !== (jF = FF.skipFirstLines) && void 0 !== jF ? jF : 1
+         }
+       }
+       getAggregateErrors(FF) {
+         try {
+           if (Vp(FF)) {
+             let pF = Object.getPrototypeOf(FF);
+             for (let HF = 0; pF && 100 > HF; HF++) {
+               var jF;
+               const HF = null === (jF = Object.getOwnPropertyDescriptor(pF, "constructor")) || void 0 === jF ? void 0 : jF.value;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1005-L1007` → after: `L826-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L826-L828) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1005-L1007)

```diff
-                   DC = URL.createObjectURL(AC.FilesToLoad[CC])
-                 } catch (SC) {
-                   DC = URL.createObjectURL(AC.FilesToLoad[CC])
+                   return gF(jF)
+                 } finally {
+                   KF.pop()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1009` → after: `L830-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L830-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L830-L856) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1009)

```diff
-                 rC.src = DC, hC = !0
+               }, HF > 4 || HF > 0 && -1 !== KF.indexOf(FF)) return pF.coerceFallback(CF);
+             const iF = "object" == typeof FF && null !== FF || "function" == typeof FF;
+             if (0 === HF && oF >= 50 || iF && tF.has(FF)) return;
+             iF && tF.add(FF), 0 === HF && oF++;
+             const lF = pF.getAggregateErrors(FF);
+             let sF, ZF;
+             WF || (WF = !!lF);
+             try {
+               if (sF = pF.applyCoercers(FF, CF), !sF) throw zF
+             } catch (FF) {
+               if (FF === zF) return void(0 === HF && oF--);
+               if (!WF) throw FF;
+               sF = pF.coerceFallback(CF)
+             }
+             if (!lF || oF >= 50) return sF;
+             try {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1011` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L858) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1011)

```diff
-                 rC.src = ""
+                 oF++, HF = pF.coerceFallback(qF(jF + 1))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1013` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L860) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1013)

```diff
-               return rC
+               HF && yF.push(HF)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1016-L1018` → after: `L885-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L885-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L885-L909) · [Before (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1016-L1018)

```diff
-           wC()
-         }
-         return rC
+         })
+       }
+     };
+     const Io = /^([a-z][a-z0-9.+-]+):/i,
+       Mo = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function To(FF) {
+       if (!FF || "<anonymous>" === FF) return !1;
+       const jF = Io.exec(FF);
+       return !jF || Mo.includes(jF[1].toLowerCase())
+     }
+ 
+     function Lo(FF, jF, pF, HF, oF) {
+       const vF = {
+         platform: FF,
+         filename: jF,
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1020-L1041` → after: `L911-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L911-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L911-L918) · [Before (L1020-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1020-L1041)

```diff
-       wC = (CC, DC, lC, oC, aC) => {
-         const AC = new FileReader,
-           KC = {
-             onCompleteObservable: new PC.c,
-             abort: () => AC.abort()
-           };
-         return AC.onloadend = () => KC.onCompleteObservable.notifyObservers(KC), aC && (AC.onerror = () => {
-           aC(new XC(`Unable to read ${CC.name}`, CC))
-         }), AC.onload = CC => {
-           DC(CC.target.result)
-         }, lC && (AC.onprogress = lC), oC ? AC.readAsArrayBuffer(CC) : AC.readAsText(CC), KC
-       },
-       uC = (CC, DC, lC, oC, aC, LC, vC) => {
-         if (CC.name) return wC(CC, DC, lC, aC, LC ? CC => {
-           LC(void 0, CC)
-         } : void 0);
- ... (6 more removed lines; see GitHub link above)
+       fo = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       ao = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Vo = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Eo = (FF, jF) => {
+         const pF = fo.exec(FF);
+         if (pF) {
+           const [, FF, HF, oF] = pF;
+           return Lo(jF, FF, "?", +HF, +oF)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1043-L1046` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L920) · [Before (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1043-L1046)

```diff
-         const {
-           match: cC,
-           type: QC
-         } = ZC(bC);
+         const HF = ao.exec(FF);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1048-L1056` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L922-L924) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1048-L1056)

```diff
-           const CC = {
-             onCompleteObservable: new PC.c,
-             abort: () => () => {}
-           };
-           try {
-             const CC = aC ? UC(bC) : TC(bC);
-             DC(CC, void 0, QC)
-           } catch (KC) {
-             LC ? LC(void 0, KC) : hC.c.Error(KC.message || "Failed to parse the Data URL")
+           if (HF[2] && 0 === HF[2].indexOf("eval")) {
+             const FF = Vo.exec(HF[2]);
+             FF && (HF[2] = FF[1], HF[3] = FF[2], HF[4] = FF[3])
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1058-L1168` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L926-L927) · [Before (L1058-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1058-L1168)

```diff
-           return kC.d.SetImmediate((() => {
-             CC.onCompleteObservable.notifyObservers(CC)
-           })), CC
-         }
-         return jC(bC, ((CC, lC) => {
-           DC(CC, lC?.responseURL, lC?.getResponseHeader("content-type"))
-         }), lC, oC, aC, LC ? CC => {
-           LC(CC.request, new yC(CC.message, CC.request))
-         } : void 0, vC)
-       },
-       jC = (CC, DC, lC, AC, KC, LC, bC) => {
-         null !== AC && (AC ?? (AC = vC.b.LastCreatedScene?.offlineProvider)), CC = RC.CleanUrl(CC), CC = RC.PreprocessUrl(CC);
-         const cC = RC.BaseUrl + CC;
-         let kC = !1;
-         const QC = {
-             onCompleteObservable: new PC.c,
- ... (95 more removed lines; see GitHub link above)
+           const [FF, pF] = xo(HF[1] || "?", HF[2]);
+           return Lo(jF, pF, FF, HF[3] ? +HF[3] : void 0, HF[4] ? +HF[4] : void 0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1171-L1173` → after: `L930-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L930-L932) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1171-L1173)

```diff
-       BC = () => "undefined" !== typeof location && "file:" === location.protocol,
-       sC = CC => rC.test(CC),
-       ZC = CC => {
+       no = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Bo = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Ao = (FF, jF) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1175-L1181` → after: `L934-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L934-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L934-L941) · [Before (L1175-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1175-L1181)

```diff
-         if (null === DC || 0 === DC.length) return {
-           match: !1,
-           type: ""
-         };
-         return {
-           match: !0,
-           type: DC[0].replace("data:", "").replace(";base64,", "")
+         if (pF) {
+           if (pF[3] && pF[3].indexOf(" > eval") > -1) {
+             const FF = Bo.exec(pF[3]);
+             FF && (pF[1] = pF[1] || "eval", pF[3] = FF[1], pF[4] = FF[2], pF[5] = "")
+           }
+           let FF = pF[3],
+             HF = pF[1] || "?";
+           return [HF, FF] = xo(HF, FF), Lo(jF, FF, HF, pF[4] ? +pF[4] : void 0, pF[5] ? +pF[5] : void 0)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1183` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L943-L944) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1183)

```diff
-       };
+       },
+       Uo = /\(error: (.*)\)/;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1185-L1186` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L946-L947) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1185-L1186)

```diff
-     function UC(CC) {
-       return (0, LC.e)(CC.split(",")[1])
+     function eo(FF, jF) {
+       return FF.filename === jF.filename && FF.function === jF.function && FF.module === jF.module && FF.lineno === jF.lineno && FF.colno === jF.colno
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1237-L1238` → after: `L950-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L950-L966) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1237-L1238)

```diff
-     function eC() {
-       IC || (IC = !0, MC(UC, TC, RC, sC, BC, uC, nC, wC, jC, EC), bC.e.loadFile = uC, bC.e.loadImage = nC, cC.u.loadFile = uC)
+     function Go(FF) {
+       for (let jF = 1; 10 >= jF; jF++) {
+         const pF = FF.length - 2 * jF;
+         if (0 > pF) break;
+         let HF = !0;
+         for (let oF = 0; jF > oF; oF++)
+           if (!eo(FF[pF + oF], FF[pF + jF + oF])) {
+             HF = !1;
+             break
+           } if (HF) {
+           for (let HF = 0; jF > HF; HF++) FF[pF + HF] = FF[pF + jF + HF];
+           return FF.length = pF + jF, {
+             start: pF,
+             length: jF
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1249-L1285` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L969-L973) · [Before (L1249-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1249-L1285)

```diff
-     function aC() {
-       if (oC) return oC;
-       const CC = new ArrayBuffer(4),
-         DC = new Float32Array(CC),
-         lC = new Uint32Array(CC),
-         aC = new Uint32Array(512),
-         PC = new Uint32Array(512);
-       for (let oC = 0; oC < 256; ++oC) {
-         const CC = oC - 127;
-         CC < -24 ? (aC[oC] = 0, aC[256 | oC] = 32768, PC[oC] = 24, PC[256 | oC] = 24) : CC < -14 ? (aC[oC] = 1024 >> -CC - 14, aC[256 | oC] = 1024 >> -CC - 14 | 32768, PC[oC] = -CC - 1, PC[256 | oC] = -CC - 1) : CC <= 15 ? (aC[oC] = CC + 15 << 10, aC[256 | oC] = CC + 15 << 10 | 3 … [truncated]
-       }
-       const AC = new Uint32Array(2048),
-         KC = new Uint32Array(64),
-         LC = new Uint32Array(64);
-       for (let oC = 1; oC < 1024; ++oC) {
-         let CC = oC << 13,
- ... (21 more removed lines; see GitHub link above)
+     function So(FF, jF) {
+       const pF = jF.start + jF.length,
+         HF = co(FF, jF);
+       HF && FF.splice(pF + HF === FF.length ? pF : jF.start, HF)
+     }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1287-L1292` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L975-L978) · [Before (L1287-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1287-L1292)

```diff
-     function AC(CC) {
-       const DC = aC();
-       DC.floatView[0] = CC;
-       const lC = DC.uint32View[0],
-         oC = lC >> 23 & 511;
-       return DC.baseTable[oC] + ((8388607 & lC) >> DC.shiftTable[oC])
+     function wo(FF, jF) {
+       let pF = jF.start;
+       for (; pF > 0 && eo(FF[pF - 1], FF[pF - 1 + jF.length]);) pF--;
+       return jF.start - pF
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1295-L1297` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L981-L985) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1295-L1297)

```diff
-     function KC(CC) {
-       const DC = aC();
-       return DC.uint32View[0] = DC.mantissaTable[DC.offsetTable[CC >> 10] + (1023 & CC)] + DC.exponentTable[CC >> 10], DC.floatView[0]
+     function co(FF, jF) {
+       const pF = jF.start + jF.length;
+       let HF = pF;
+       for (; FF.length > HF && eo(FF[HF], FF[HF - jF.length]);) HF++;
+       return HF - pF
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1299-L1338` → after: `L987-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L987-L992) · [Before (L1299-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1299-L1338)

```diff
-   },
-   42605: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => PC,
-       f: () => aC,
-       g: () => oC
-     });
-     const oC = CC => {
-         const DC = ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC);
-         return "function" === typeof DC.toBase64 ? DC.toBase64() : function(CC) {
-           const DC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let lC, oC, aC, PC, AC, KC, LC, vC = "",
-             bC = 0;
-           for (; bC < CC.length;) lC = CC[bC++], oC = bC < CC.length ? CC[bC++] : Number.NaN, aC = bC < CC.length ? CC[bC++] : Number.NaN, PC = lC >> 2, AC = (3 & lC) << 4 | oC >> 4, KC = (15 & oC) << 2 | aC >> 6, LC = 63 & aC, isNaN(oC) ? KC = LC = 64 : isNaN(aC) && (LC = 64), v … [truncated]
-           return vC
-         }(DC)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function uo(FF, jF) {
+       const pF = jF[0];
+       let HF = FF.length - (pF ? wo(FF, pF) : 0);
+       for (const oF of jF) HF -= co(FF, oF);
+       return HF
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1342-L1345` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L996-L999) · [Before (L1342-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1342-L1345)

```diff
-       try {
-         if (CC()) return DC(), !0
-       } catch (oC) {
-         return lC?.(oC), !0
+       for (let HF = 0; FF.length > HF; HF++) {
+         const oF = FF[(jF + HF) % FF.length],
+           vF = FF[(pF + HF) % FF.length];
+         if (oF !== vF) return vF > oF
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1349-L1366` → after: `L1003-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1003-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1003-L1093) · [Before (L1349-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1349-L1366)

```diff
-     const AC = function(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         AC = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && PC(CC, DC, lC)) return null;
-       const KC = setInterval((() => {
-         PC(CC, DC, lC) ? clearInterval(KC) : (aC -= oC, aC < 0 && (clearInterval(KC), lC?.(new Error("Operation timed out after maximum retries. " + (AC || "")), !0)))
-       }), oC);
-       return () => clearInterval(KC)
-     }
-   },
-   42594: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => oC
-     });
-     class oC {
- ... (2 more removed lines; see GitHub link above)
+     var ko = class {
+         match(FF) {
+           return this.isDOMException(FF) || this.isDOMError(FF)
+         }
+         coerce(FF, jF) {
+           const pF = Yp(FF.stack);
+           return {
+             type: this.getType(FF),
+             value: this.getValue(FF),
+             stack: pF ? FF.stack : void 0,
+             cause: FF.cause ? jF.next(FF.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(FF) {
+           return this.isDOMError(FF) ? "DOMError" : "DOMException"
+ ... (75 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1368-L1369` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1095-L1103) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(oC.CustomRequestHeaders).length > 0 || oC.CustomRequestModifiers.length > 0
+       coerce(FF, jF) {
+         var pF;
+         const [HF, oF] = this.getInfos(FF);
+         return {
+           type: null != HF ? HF : "Error",
+           value: null != oF ? oF : FF,
+           stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
+           synthetic: !0
+         }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1371-L1372` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1105-L1109) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1371-L1372)

```diff
-       static _CleanUrl(CC) {
-         return CC = (CC = CC.replace("file:http:", "http:")).replace("file:https:", "https:")
+       getInfos(FF) {
+         let jF = "Error",
+           pF = FF;
+         const HF = FF.match(Fv);
+         return HF && (jF = HF[1], pF = HF[2]), [jF, pF]
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1374-L1375` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1111-L1120) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(CC) {
-         return oC.SkipRequestModificationForBabylonCDN && (CC.includes("preview.babylonjs.com") || CC.includes("cdn.babylonjs.com"))
+     };
+     const pv = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function Hv(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const pF = Object.keys(FF);
+       if (pF.sort(), !pF.length) return "[object has no keys]";
+       for (let HF = pF.length; HF > 0; HF--) {
+         const FF = pF.slice(0, HF).join(", ");
+         if (jF >= FF.length) return HF === pF.length ? FF : FF.length > jF ? `${FF.slice(0,jF)}...` : FF
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1377-L1387` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1122-L1126) · [Before (L1377-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1377-L1387)

```diff
-       static _CollectCustomizations(CC) {
-         const DC = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (oC._ShouldSkipRequestModifications(CC)) return {
-           url: CC,
-           headers: DC
-         };
-         for (const aC in oC.CustomRequestHeaders) {
-           const CC = oC.CustomRequestHeaders[aC];
-           CC && (DC[aC] = CC)
+       return ""
+     }
+     var ov = class {
+         match(FF) {
+           return "object" == typeof FF && null !== FF
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1389-L1391` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1128-L1136) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1389-L1391)

```diff
-         const lC = {
-           setRequestHeader: (CC, lC) => {
-             DC[CC] = lC
+         coerce(FF, jF) {
+           var pF, HF;
+           const oF = this.getErrorPropertyFromObject(FF);
+           return oF ? jF.apply(oF) : {
+             type: this.getType(FF),
+             value: this.getValue(FF),
+             stack: null !== (pF = this.getStack(FF)) && void 0 !== pF ? pF : null === (HF = jF.syntheticException) || void 0 === HF ? void 0 : HF.stack,
+             level: this.isSeverityLevel(FF.level) ? FF.level : "error",
+             synthetic: !0
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1399-L1401` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1139-L1142) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1399-L1401)

```diff
-         return {
-           url: CC,
-           headers: DC
+         getType(FF) {
+           if (Ep(FF)) return FF.constructor.name;
+           const jF = "name" in FF ? FF.name : void 0;
+           return Yp(jF) && !Xp(jF) ? jF : "Error"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1404-L1416` → after: `L1258-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1258-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1258-L1310) · [Before (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1404-L1416)

```diff
-       static async FetchAsync(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const lC = DC.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: aC,
-             headers: PC
-           } = oC._CollectCustomizations(oC._CleanUrl(CC), DC.headers ?? {});
-           return await fetch(aC, {
-             method: lC,
-             headers: PC,
-             body: DC.body ?? void 0
-           })
+       setConfig(FF) {
+         this._config = gv(FF), this._trimToMaxBytes()
+       }
+       add(FF) {
+         const jF = function(FF) {
+           let jF;
+           try {
+             jF = sp(FF)
+           } catch (FF) {
+             return
+           }
+           try {
+             const FF = JSON.parse(jF);
+             if (!hp(FF)) return;
+             const pF = FF,
+               HF = pF[Kv],
+ ... (37 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1442-L1443` → after: `L1313-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1313-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1313-L1412) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+     };
+ 
+     function lv(FF, jF) {
+       if (!Ip(FF) || 1 / 0 === FF || -1 / 0 === FF) return jF;
+       const pF = Math.floor(FF);
+       return 0 > pF ? jF : pF
+     }
+     const sv = FF => {
+       if ("string" != typeof FF) return FF;
+       try {
+         return JSON.parse(FF)
+       } catch (oF) {
+         return FF
+       }
+     };
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1445-L1446` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1414-L1470) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       return oF
+     }
+     const Mv = "[redacted]",
+       Tv = /^[A-Za-z0-9+/\n\r]+=*$/,
+       Lv = /^[A-Za-z0-9_-]+={0,2}$/,
+       xv = /[-_]/,
+       fv = /^data:[^,\s]*;base64,/i,
+       av = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       Vv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       Ev = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       dv = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       nv = /[\s<>"]/,
+       Bv = new RegExp(dv.source, "i"),
+       Av = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       Uv = new RegExp(`^${Av.source}`, "i"),
+       ev = new RegExp(Av.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1448-L1449` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1472-L1475) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1448-L1449)

```diff
-       set onprogress(CC) {
-         this._xhr.onprogress = CC
+       return {
+         changed: HF,
+         lastFieldSensitive: oF,
+         serialized: pF.toString()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1451-L1452` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1477-L1487) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+     }
+ 
+     function WW(FF, jF) {
+       if (!FF.includes("=")) return {
+         value: tW(FF, jF),
+         lastFieldSensitive: !1
+       };
+       const pF = vW(FF, jF);
+       return {
+         value: pF.changed ? pF.serialized : FF,
+         lastFieldSensitive: pF.lastFieldSensitive
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1454-L1455` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1489-L1523) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+     }
+ 
+     function tW(FF, jF) {
+       return jF ? CW(FF, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Bv.test(FF) ? Mv : FF
+     }
+ 
+     function KW(FF, jF, pF) {
+       return "#" === FF ? !jF.fragment && (jF.fragment = !0) : "?" === FF && (jF.fragment ? "=" !== pF && !jF.fragmentQuery && (jF.fragmentQuery = !0) : !jF.query && (jF.query = !0))
+     }
+ 
+     function zW(FF, jF) {
+       var pF;
+       if (FF.length > 8192 && Uv.test(FF)) return Mv;
+ ... (19 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1457-L1458` → after: `L1525-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1525-L1598) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       const WF = vF.search.slice(1),
+         tF = "" !== vF.hash,
+         KF = function(FF) {
+           const jF = FF.slice(1),
+             pF = jF.indexOf("?");
+           return 0 > pF ? {
+             head: jF,
+             tail: null
+           } : {
+             head: jF.slice(0, pF),
+             tail: jF.slice(pF + 1)
+           }
+         }(vF.hash);
+       if (HW(WF) || HW(KF.head) || HW(null !== (pF = KF.tail) && void 0 !== pF ? pF : "")) return Mv + oF;
+       let zF = !1;
+       (vF.username || vF.password) && (vF.username = Mv, vF.password = "", zF = !0);
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1460-L1461` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1600-L1617) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       return jF % 10 == 0
+     }
+ 
+     function iW(FF) {
+       const jF = [];
+       for (let vF = Nv.exec(FF); null !== vF; vF = Nv.exec(FF)) jF.push({
+         digits: vF[0],
+         start: vF.index,
+         end: vF.index + vF[0].length
+       });
+       let pF = "",
+         HF = 0,
+         oF = 0;
+       for (; jF.length > oF;) {
+         let vF = "",
+           WF = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1463-L1464` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1619-L1630) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       return pF + FF.slice(HF)
+     }
+     const lW = {}.propertyIsEnumerable;
+ 
+     function sW(FF, jF) {
+       try {
+         return JW(FF, jF, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (FF) {
+         return []
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1466-L1467` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1632-L1670) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+     }
+ 
+     function ZW(FF, jF, pF, HF) {
+       if (0 >= pF.remainingNodes) return {
+         stringValue: po
+       };
+       if (pF.remainingNodes--, Tp(FF)) return {
+         boolValue: FF
+       };
+       if ("bigint" == typeof FF) return function(FF, jF) {
+         const pF = FF.toString(),
+           HF = BigInt("9223372036854775808");
+         return FF >= HF || -HF > FF ? (null == jF || jF.debug(`Attribute ${pF} is outside the int64 range; encoding it as a string`), {
+           stringValue: pF
+         }) : {
+           intValue: pF
+ ... (23 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1469-L1470` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1672-L1712) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       if ("string" == typeof FF) return {
+         stringValue: oo(FF)
+       };
+       if ("function" == typeof FF) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof FF) return {
+         stringValue: String(FF)
+       };
+       if ("object" == typeof FF && null !== FF) {
+         if (pF.ancestors.has(FF)) return {
+           stringValue: "[Circular]"
+         };
+         if (HF >= 20) return {
+           stringValue: po
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1472-L1473` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1714-L1715) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1472-L1473)

```diff
-       set responseType(CC) {
-         this._xhr.responseType = CC
+       return {
+         stringValue: oo(String(FF))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1475-L1476` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1717-L1730) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+     }
+ 
+     function yW(FF, jF, pF, HF) {
+       const oF = [],
+         vF = Math.min(FF.length, 1e3);
+       let WF = 0;
+       for (; vF > WF && pF.remainingNodes > 0; WF++) try {
+         const vF = WF in FF ? FF[WF] : void 0;
+         if (mp(vF)) continue;
+         oF.push(ZW(vF, jF, pF, HF))
+       } catch (FF) {
+         oF.push({
+           stringValue: Ho
+         })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1478-L1479` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1732-L1833) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1478-L1479)

```diff
-       set timeout(CC) {
-         this._xhr.timeout = CC
+       return FF.length > WF && oF.push({
+         stringValue: po
+       }), oF
+     }
+ 
+     function JW(FF, jF, pF, HF) {
+       const oF = [];
+       for (const vF in FF)
+         if (lW.call(FF, vF)) {
+           if (!vF) {
+             null == jF || jF.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (oF.length >= 1e3 || 0 >= pF.remainingNodes) {
+             null == jF || jF.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1481-L1482` → after: `L1835-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1835-L1871) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1481-L1482)

```diff
-       addEventListener(CC, DC, lC) {
-         this._xhr.addEventListener(CC, DC, lC)
+     }
+ 
+     function QW(FF, jF, pF, HF) {
+       const oF = FF.level || "info",
+         {
+           text: vF,
+           number: WF
+         } = OW[oF] || YW,
+         tF = function() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(FF) + "000000"
+         }(Ip(HF) ? HF : void 0),
+         KF = {};
+       jF.distinctId && (KF.posthogDistinctId = jF.distinctId), jF.sessionId && (KF.sessionId = jF.sessionId), jF.windowId && (KF["window.id"] = jF.windowId), mp(jF.sessionStartTimestamp) || (KF.sessionStartTimestamp = String(jF.sessionStartTimestamp)), mp(jF.lastActivityTimestamp … [truncated]
+       const zF = Do({}, KF),
+         CF = FF.attributes;
+ ... (21 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1484-L1485` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1873-L1903) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1484-L1485)

```diff
-       removeEventListener(CC, DC, lC) {
-         this._xhr.removeEventListener(CC, DC, lC)
+       const qF = {
+         timeUnixNano: tF,
+         observedTimeUnixNano: tF,
+         severityNumber: WF,
+         severityText: vF,
+         body: {
+           stringValue: XW(FF.body)
+         },
+         attributes: sW(zF, pF)
+       };
+       return FF.trace_id && (qF.traceId = FF.trace_id), FF.span_id && (qF.spanId = FF.span_id), Op(FF.trace_flags) || (qF.flags = FF.trace_flags), qF
+     }
+ 
+     function mW(FF, jF, pF) {
+       return RW(FF, jF, pF)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1487-L1488` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1905-L1908) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+     }
+     var MW = class {
+       constructor(FF) {
+         this._onFire = FF, this._firesAt = 0
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1490-L1491` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1910-L1911) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1490-L1491)

```diff
-       send(CC) {
-         this._xhr.send(CC)
+       get pending() {
+         return !!this._timer
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1493-L1499` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1913-L1916) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1493-L1499)

```diff
-       open(CC, DC, lC) {
-         const {
-           url: aC,
-           headers: PC
-         } = oC._CollectCustomizations(DC, lC);
-         this._requestURL = oC._CleanUrl(aC), this._xhr.open(CC, this._requestURL, !0);
-         for (const oC in PC) this._xhr.setRequestHeader(oC, PC[oC])
+       arm(FF) {
+         this.clear(), this._firesAt = Date.now() + FF, this._timer = io((() => {
+           this._timer = void 0, this._onFire()
+         }), FF)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1501-L1502` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1918-L1919) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1501-L1502)

```diff
-       setRequestHeader(CC, DC) {
-         this._xhr.setRequestHeader(CC, DC)
+       armNoEarlierThan(FF) {
+         this._timer && Date.now() + FF <= this._firesAt || this.arm(FF)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1504-L1505` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1921-L1922) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1504-L1505)

```diff
-       getResponseHeader(CC) {
-         return this._xhr.getResponseHeader(CC)
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1508` → after: `L1929-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1929-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/296.js#L1929-L12783) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/296.js#L1508)

```diff
-     oC.CustomRequestHeaders = {}, oC.CustomRequestModifiers = new Array, oC.SkipRequestModificationForBabylonCDN = !0
+ 
+     function LW(FF, jF, pF, HF) {
+       const oF = Math.min(Math.max(0, jF - 1), 6),
+         vF = FF * Math.pow(2, oF);
+       return Math.round((void 0 === HF ? vF : Math.min(vF, Math.max(HF, FF))) * pF)
+     }
+     var xW = class {
+       constructor(FF, jF, pF, HF, oF) {
+         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           WF = arguments.length > 6 ? arguments[6] : void 0;
+         var tF;
+         this._instance = FF, this._config = jF, this._logger = pF, this._getContext = HF, this._onReady = oF, this._waitForStoragePersist = vF, this._scopeName = WF, this._flushTimer = new MW((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(Kp.LogsQueue, [])
+       }
+ ... (10839 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   42660: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC
+   42604: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       playDocsSound: () => KF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L19` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L26) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L19)

```diff
-     var oC = lC(40814),
-       aC = lC(39182);
-     class PC {
-       static Instantiate(CC) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[CC]) return this.RegisteredExternalClasses[CC];
-         const DC = (0, aC.e)(CC);
-         if (DC) return DC;
-         oC.c.Warn(CC + " not found, you may have missed an import.");
-         const lC = CC.split(".");
-         let PC = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let oC = 0, aC = lC.length; oC < aC; oC++) PC = PC[lC[oC]];
-         return "function" !== typeof PC ? null : PC
+     var HF = pF(6131),
+       oF = pF(38723),
+       vF = pF(1324),
+       WF = pF(38729);
+     const tF = new Map;
+ 
+     function KF(FF, jF, pF, KF, zF) {
+       let CF, qF = 0;
+       if (jF) CF = new HF.Howl({
+         src: [`${vF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
+         html5: !0,
+         volume: pF
+       });
+       else {
+         const jF = (0, oF.q)(FF);
+         qF = jF.ms / 1e3, CF = tF.get(FF), CF || (CF = new HF.Howl({
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L21-L279` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/297.js#L28-L71) · [Before (L21-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/297.js#L21-L279)

```diff
-     }
-     PC.RegisteredExternalClasses = {}
-   },
-   42430: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC
-     });
-     var oC = lC(42389);
-     class aC {
-       static get Now() {
-         return (0, oC.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   42459: (CC, DC, lC) => {
-     function oC(CC) {
- ... (243 more removed lines; see GitHub link above)
+       const gF = jF ? CF.play() : CF.play(WF.e);
+       CF.volume(pF, gF), KF > 0 && CF.seek(KF, gF);
+       const iF = () => {
+         const FF = CF.duration();
+         return jF || FF > 0 ? FF : qF
+       };
+       let lF = !1;
+       const sF = FF => {
+           lF || (lF = !0, CF.off("play", ZF, gF), CF.off("end", yF, gF), CF.off("loaderror", RF), CF.off("playerror", JF, gF), jF && CF.unload(), zF.onEnd(FF))
+         },
+         ZF = () => {
+           zF.onPlay(iF())
+         },
+         yF = () => {
+           sF(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6)

```diff
-   42964: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
+   42617: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => cF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L195` → after: `L8-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L8-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L102) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L195)

```diff
-     let oC = !1
-   },
-   42521: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => QC
-     });
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(39174),
-       AC = lC(39144),
-       KC = lC(39165),
-       LC = lC(40003),
-       vC = lC(42552);
-     class bC {
-       get wrapU() {
-         return this._wrapU
- ... (172 more removed lines; see GitHub link above)
+     pF(7743);
+     var HF = pF(51),
+       oF = pF(42626),
+       vF = pF(42903),
+       WF = pF(43001),
+       tF = pF(43033),
+       KF = pF(43050),
+       zF = pF(39503),
+       CF = pF(39408),
+       qF = pF(43183),
+       gF = pF(43230),
+       iF = (pF(43255), pF(1348)),
+       lF = pF(182),
+       sF = pF(1314),
+       ZF = pF(20),
+       yF = pF(4049),
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L197-L286` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L104-L107) · [Before (L197-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L197-L286)

```diff
-           this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))
-         }
-         get isRGBD() {
-           return null != this._texture && this._texture._isRGBD
-         }
-         set isRGBD(CC) {
-           CC !== this.isRGBD && (this._texture && (this._texture._isRGBD = CC), this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
-         }
-         get noMipmap() {
-           return !1
-         }
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
-         }
-         set lodGenerationOffset(CC) {
-           this._texture && (this._texture._lodGenerationOffset = CC)
- ... (74 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(pF),
+             values: Float64Array.from(HF),
+             count: HF.length
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L288-L324` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L109-L115) · [Before (L288-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L288-L324)

```diff
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const CC = this.YV();
-           CC && CC.markAllMaterialsAsDirty(1)
-         }
- ... (21 more removed lines; see GitHub link above)
+         }(jF, Ij)), [jF, Ij]),
+         fj = YF * vj.cameraFOV / 100,
+         aj = qj.height > 0 ? qj.width / qj.height : 1,
+         Vj = (0, HF.useMemo)((() => function(FF, jF) {
+           return {
+             min: [FF.min[0] - jF[0], FF.min[1] - jF[1], FF.min[2] - jF[2]],
+             max: [FF.max[0] - jF[0] + 1, FF.max[1] - jF[1] + 1, FF.max[2] - jF[2] + 1]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L326-L337` → after: `L117-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L117-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L117-L132) · [Before (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L326-L337)

```diff
-         }
-         _readPixelsSync() {
-           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const PC = this.getSize();
-           let AC = PC.width,
-             KC = PC.height;
-           const LC = this._getEngine();
+         }(nF, Ij)), [nF, Ij]),
+         Ej = pj(Vj, aj, fj),
+         dj = null !== Qj && void 0 !== Qj ? Qj : Ej,
+         nj = (0, HF.useRef)({
+           fittedView: Ej,
+           fieldOfView: fj,
+           mouseSensitivity: vj.mouseSensitivity,
+           canLock: Zj
+         });
+       nj.current = {
+         fittedView: Ej,
+         fieldOfView: fj,
+         mouseSensitivity: vj.mouseSensitivity,
+         canLock: Zj
+       };
+       const Bj = (0, HF.useMemo)((() => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L339-L362` → after: `L134-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L134-L172) · [Before (L339-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L339-L362)

```diff
-           0 != DC && (AC /= Math.pow(2, DC), KC /= Math.pow(2, DC), AC = Math.round(AC), KC = Math.round(KC));
-           try {
-             return this._texture.isCube ? LC._readTexturePixelsSync(this._texture, AC, KC, CC, DC, lC, oC, aC) : LC._readTexturePixelsSync(this._texture, AC, KC, -1, DC, lC, oC, aC)
-           } catch (vC) {
-             return null
-           }
-         }
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
-         }
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
-         }
- ... (8 more removed lines; see GitHub link above)
+           const FF = (FF, pF, HF) => {
+               var oF, vF, WF;
+               return null !== (oF = null === (vF = jF.frequencies[FF + Ij[0]]) || void 0 === vF || null === (WF = vF[pF + Ij[1]]) || void 0 === WF ? void 0 : WF[HF + Ij[2]]) && void 0 !== oF ? oF : 0
+             },
+             HF = function(FF, jF, pF, HF) {
+               let oF = 0,
+                 vF = 1 / 0;
+               for (const qF of [0, 1, 2]) {
+                 if (0 === jF[qF]) {
+                   if (FF[qF] < 0 || FF[qF] > pF[qF]) return null;
+                   continue
+                 }
+                 const HF = (0 - FF[qF]) / jF[qF],
+                   WF = (pF[qF] - FF[qF]) / jF[qF];
+                 oF = Math.max(oF, Math.min(HF, WF)), vF = Math.min(vF, Math.max(HF, WF))
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L364-L382` → after: `L174-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L174-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L174-L186) · [Before (L364-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L364-L382)

```diff
-           this.DH.notifyObservers(this), this.DH.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !CC) return null;
-           const DC = hC.e.Serialize(this);
-           return hC.e.AppendSerializedAnimations(this, DC), DC
-         }
-         static WhenAllReady(CC, DC) {
-           let lC = CC.length;
-           if (0 !== lC)
-             for (let oC = 0; oC < CC.length; oC++) {
-               const aC = CC[oC];
-               if (aC.isReady()) 0 === --lC && DC();
-               else {
-                 const CC = aC.onLoadObservable;
- ... (3 more removed lines; see GitHub link above)
+         }), [hj, jF, Ij, dj, Lj, pF, xF]),
+         {
+           keyHandlers: Aj
+         } = (0, hF.d)({
+           isEnabled: hj,
+           claimedKeyCodes: TF,
+           Bg: FF => {
+             mj((jF => function(FF, jF) {
+               const pF = [Math.sin(FF.heading), 0, Math.cos(FF.heading)],
+                 HF = Wj(Wj(tj(pF, jF.forward), tj(jj(FF.heading), jF.right)), [0, jF.up, 0]);
+               return {
+                 ...FF,
+                 position: Wj(FF.position, HF)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L384-L458` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L188) · [Before (L384-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L384-L458)

```diff
-             } else DC()
-         }
-         static _IsScene(CC) {
-           return "Scene" === CC.getClassName()
-         }
-       }, (() => {
-         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(IC[Symbol.metadata] ?? null) : void 0;
-         DC = [(0, aC.J)()], lC = [(0, aC.J)()], vC = [(0, aC.J)()], cC = [(0, aC.J)()], kC = [(0, aC.J)("hasAlpha")], QC = [(0, aC.J)("getAlphaFromRGB")], rC = [(0, aC.J)()], yC = [(0, aC.J)("coordinatesIndex")], iC = [(0, aC.J)()], XC = [(0, aC.J)("coordinatesMode")], RC = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "wrapU" in CC,
-             get: CC => CC.wrapU
-           },
- ... (59 more removed lines; see GitHub link above)
+             }(null !== jF && void 0 !== jF ? jF : nj.current.fittedView, FF)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L460-L591` → after: `L190-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L190-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L190-L245) · [Before (L460-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L460-L591)

```diff
-           metadata: PC
-         }, null, eC), (0, oC.g)(CC, null, UC, {
-           kind: "getter",
-           name: "lodGenerationScale",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "lodGenerationScale" in CC,
-             get: CC => CC.lodGenerationScale
-           },
-           metadata: PC
-         }, null, eC), (0, oC.g)(CC, null, TC, {
-           kind: "getter",
-           name: "linearSpecularLOD",
-           static: !1,
-           private: !1,
- ... (116 more removed lines; see GitHub link above)
+           onZoomChange: Oj
+         });
+       (0, HF.useEffect)((() => {
+         const FF = zj.current;
+         if (!FF) return;
+         let jF;
+         try {
+           jF = function(FF, jF) {
+             const pF = new oF.d(FF, !0, {
+                 stencil: !1
+               }, !0),
+               HF = new vF.d(pF),
+               [iF, lF, sF] = DF.R;
+             HF.clearColor = new zF.b(iF / 255, lF / 255, sF / 255, 1);
+             const ZF = new WF.e("Heatmap3DCamera", CF.wl.Zero(), HF);
+             ZF.fov = jF, ZF.minZ = .05;
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L594-L605` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L263-L264) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L594-L605)

```diff
-           metadata: PC
-         }, NC, pC), (0, oC.g)(null, null, iC, {
-           kind: "field",
-           name: "optimizeUVAllocation",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "optimizeUVAllocation" in CC,
-             get: CC => CC.optimizeUVAllocation,
-             set: (CC, DC) => {
-               CC.optimizeUVAllocation = DC
-             }
+           pF = () => {
+             Jj.current && (Jj.current = !1, yj(!1))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L607-L617` → after: `L266-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L266-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L266-L326) · [Before (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L607-L617)

```diff
-           metadata: PC
-         }, CD, DD), (0, oC.g)(null, null, XC, {
-           kind: "field",
-           name: "_coordinatesMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "_coordinatesMode" in CC,
-             get: CC => CC._coordinatesMode,
-             set: (CC, DC) => {
-               CC._coordinatesMode = DC
+           HF = jF => {
+             const pF = !nj.current.canLock && document.activeElement === FF && 0 !== (1 & jF.buttons);
+             if (document.pointerLockElement !== FF && !pF) return;
+             const HF = nj.current.mouseSensitivity * QF;
+             mj((FF => function(FF, jF, pF) {
+               const HF = 2 * Math.PI;
+               return {
+                 ...FF,
+                 heading: ((FF.heading + jF) % HF + HF) % HF,
+                 pitch: Math.max(-EF, Math.min(EF, FF.pitch + pF))
+               }
+             }(null !== FF && void 0 !== FF ? FF : nj.current.fittedView, jF.movementX * HF, jF.movementY * HF)))
+           };
+         return document.addEventListener("pointerlockchange", jF), document.addEventListener("pointerlockerror", pF), document.addEventListener("pointermove", HF), () => {
+           document.removeEventListener("pointerlockchange", jF), document.removeEventListener("pointerlockerror", pF), document.removeEventListener("pointermove", HF), document.pointerLockElement === FF && (0, bF.c)()
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L620-L631` → after: `L361-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L361-L372) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L620-L631)

```diff
-           metadata: PC
-         }, lD, oD), (0, oC.g)(null, null, xC, {
-           kind: "field",
-           name: "wrapR",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "wrapR" in CC,
-             get: CC => CC.wrapR,
-             set: (CC, DC) => {
-               CC.wrapR = DC
-             }
+           tabIndex: 0,
+           "aria-label": cF("3D heatmap"),
+           onClick: () => {
+             const FF = zj.current;
+             if (null === FF) return;
+             if (FF.focus({
+                 preventScroll: !0
+               }), lj || !Zj) return;
+             const jF = FF.requestPointerLock();
+             jF instanceof Promise ? jF.catch((FF => {
+               FF instanceof DOMException && ("WrongDocumentError" === FF.name || "NotSupportedError" === FF.name) && yj(!1)
+             })) : Jj.current = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L633-L644` → after: `L374-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L374-L381) · [Before (L633-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L633-L644)

```diff
-           metadata: PC
-         }, aD, PD), (0, oC.g)(null, null, nC, {
-           kind: "field",
-           name: "anisotropicFilteringLevel",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "anisotropicFilteringLevel" in CC,
-             get: CC => CC.anisotropicFilteringLevel,
-             set: (CC, DC) => {
-               CC.anisotropicFilteringLevel = DC
-             }
+           ...Aj,
+           onKeyDown: FF => {
+             if (hj && mF.has(FF.code)) return FF.preventDefault(), void(() => {
+               const FF = zj.current;
+               null !== FF && document.pointerLockElement === FF ? (0, bF.c)() : null === FF || void 0 === FF || FF.blur()
+             })();
+             const jF = IF[FF.code];
+             return hj && void 0 !== jF ? (FF.preventDefault(), void UF(jF)) : hj && (0, hF.c)("replayPlayPause", FF.code) && !(0, hF.c)("Zoom", FF.code) ? (FF.preventDefault(), void(FF.repeat || GF())) : hj && FF.code === MF ? (FF.preventDefault(), void eF()) : hj && FF.code ===  … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L646-L657` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L383-L384) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L646-L657)

```diff
-           metadata: PC
-         }, AD, KD), (0, oC.g)(null, null, BC, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "invertZ" in CC,
-             get: CC => CC.invertZ,
-             set: (CC, DC) => {
-               CC.invertZ = DC
-             }
+           onFocus: () => {
+             Dj(!0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L659-L670` → after: `L386-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L386-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L386-L409) · [Before (L659-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L659-L670)

```diff
-           metadata: PC
-         }, LD, vD), (0, oC.g)(null, null, sC, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "lodLevelInAlpha" in CC,
-             get: CC => CC.lodLevelInAlpha,
-             set: (CC, DC) => {
-               CC.lodLevelInAlpha = DC
-             }
+           onBlur: () => {
+             Dj(!1), Aj.onBlur()
+           }
+         }), gj && (0, OF.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: cF("3D view isn't available in this browser.")
+         }), hj && (0, OF.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, OF.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: dj.position.map(((FF, jF) => (FF + Ij[jF]).toFixed(2))).join(" ")
+         }), Yj && (0, OF.jsx)(uF, {
+           heading: dj.heading,
+           pitch: dj.pitch,
+           onViewFrom: FF => {
+             const jF = tj(FF, -1),
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L672-L683` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L411-L417) · [Before (L672-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L672-L683)

```diff
-           metadata: PC
-         }, bD, cD), (0, oC.g)(null, null, MC, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: CC => "isRenderTarget" in CC,
-             get: CC => CC.isRenderTarget,
-             set: (CC, DC) => {
-               CC.isRenderTarget = DC
-             }
+           onTurn: (FF, jF) => {
+             mj((pF => function(FF, jF, pF, HF) {
+               return Hj(FF, jF, {
+                 heading: FF.heading + pF * SF,
+                 pitch: Math.max(-EF, Math.min(EF, FF.pitch + HF * SF))
+               })
+             }(null !== pF && void 0 !== pF ? pF : nj.current.fittedView, oj(Vj), FF, jF)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L685-L711` → after: `L419-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L419-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L419-L617) · [Before (L685-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L685-L711)

```diff
-           metadata: PC
-         }, hD, kD), PC && Object.defineProperty(CC, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: PC
-         })
-       })(), CC.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, CC
-     })();
-     (cC = QC.prototype).forceSphericalPolynomialsRecompute ?? (cC.forceSphericalPolynomialsRecompute = (0, kC.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(QC.prototype, "sphericalPolynomial") || Object.defineProperty(QC.prototype, "sph … [truncated]
-   },
-   43006: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => xC,
-       c: () => RC
-     });
- ... (11 more removed lines; see GitHub link above)
+           onFlip: () => {
+             mj((FF => function(FF, jF) {
+               return Hj(FF, jF, {
+                 heading: FF.heading + Math.PI,
+                 pitch: -FF.pitch
+               })
+             }(null !== FF && void 0 !== FF ? FF : nj.current.fittedView, oj(Vj))))
+           }
+         }), null !== Bj && (0, OF.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === wF ? cF("studio:heatmapBlockReadout", {
+             x: Bj.x,
+             y: Bj.y,
+             z: Bj.z,
+             count: (0, iF.R)(Bj.value)
+           }) : wF(Bj.x, Bj.y, Bj.z, Bj.value)
+ ... (183 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L714-L724` → after: `L620-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L620-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L620-L657) · [Before (L714-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L714-L724)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const oC = DC.width,
-         aC = DC.height;
-       if (CC instanceof Float32Array) {
-         let DC = CC.byteLength / CC.BYTES_PER_ELEMENT;
-         const lC = new Uint8Array(DC);
-         for (; --DC >= 0;) {
-           let oC = CC[DC];
-           oC < 0 ? oC = 0 : oC > 1 && (oC = 1), lC[DC] = 255 * oC
-         }
-         CC = lC
+       const pF = (pF, HF, oF) => new CF.wl(0 === pF ? FF[0] : jF[0], 0 === HF ? FF[1] : jF[1], 0 === oF ? FF[2] : jF[2]),
+         HF = [];
+       for (const oF of [0, 1])
+         for (const FF of [0, 1]) HF.push([pF(0, oF, FF), pF(1, oF, FF)], [pF(oF, 0, FF), pF(oF, 1, FF)], [pF(oF, FF, 0), pF(oF, FF, 1)]);
+       return HF
+     }
+ 
+     function Fj(FF) {
+       return [Math.sin(FF.heading) * Math.cos(FF.pitch), -Math.sin(FF.pitch), Math.cos(FF.heading) * Math.cos(FF.pitch)]
+     }
+ 
+     function jj(FF) {
+       return [Math.cos(FF), 0, -Math.sin(FF)]
+     }
+ 
+     function pj(FF, jF, pF) {
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L726-L735` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L659-L669) · [Before (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L726-L735)

```diff
-       const PC = document.createElement("canvas");
-       PC.width = oC, PC.height = aC;
-       const AC = PC.getContext("2d");
-       if (!AC) return null;
-       const KC = AC.createImageData(oC, aC);
-       if (KC.data.set(CC), AC.putImageData(KC, 0, 0), lC) {
-         const CC = document.createElement("canvas");
-         CC.width = oC, CC.height = aC;
-         const DC = CC.getContext("2d");
-         return DC ? (DC.translate(0, aC), DC.scale(1, -1), DC.drawImage(PC, 0, 0), CC.toDataURL("image/png")) : null
+     }
+ 
+     function Hj(FF, jF, pF) {
+       const HF = vj(FF),
+         oF = vj(pF),
+         vF = Wj(FF.position, tj(jF, -1)),
+         WF = [0, 1, 2].reduce(((FF, jF) => Wj(FF, tj(oF[jF], Kj(vF, HF[jF])))), [0, 0, 0]);
+       return {
+         position: Wj(jF, WF),
+         heading: pF.heading,
+         pitch: pF.pitch
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L741-L746` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L674) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L741-L746)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const oC = CC.getInternalTexture();
-       if (!oC) return null;
-       const aC = CC._readPixelsSync(DC, lC);
-       return aC ? QC(aC, CC.getSize(), oC.invertY) : null
+       return tj(Wj(FF.min, FF.max), .5)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L748-L754` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L676-L680) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L748-L754)

```diff
-     async function yC(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const oC = CC.getInternalTexture();
-       if (!oC) return null;
-       const aC = await CC.readPixels(DC, lC);
-       return aC ? QC(aC, CC.getSize(), oC.invertY) : null
+ 
+     function vj(FF) {
+       const jF = Fj(FF),
+         pF = jj(FF.heading);
+       return [jF, pF, zj(jF, pF)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1230-L1231` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L683-L684) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L1230-L1231)

```diff
-     function xC() {
-       EC || (EC = !0, (0, LC.f)("BABYLON.Texture", RC), XC.e._TextureParser = RC.Parse)
+     function Wj(FF, jF) {
+       return [FF[0] + jF[0], FF[1] + jF[1], FF[2] + jF[2]]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L1233-L1289` → after: `L686-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L686-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/298.js#L686-L696) · [Before (L1233-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/298.js#L1233-L1289)

```diff
-   },
-   42552: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => oC
-     });
-     class oC {
-       constructor(CC, DC) {
-         this.width = CC, this.height = DC
-       }
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
-       }
-       getClassName() {
-         return "Size"
-       }
-       getHashCode() {
- ... (41 more removed lines; see GitHub link above)
+ 
+     function tj(FF, jF) {
+       return [FF[0] * jF, FF[1] * jF, FF[2] * jF]
+     }
+ 
+     function Kj(FF, jF) {
+       return FF[0] * jF[0] + FF[1] * jF[1] + FF[2] * jF[2]
+     }
+ 
+     function zj(FF, jF) {
+       return [FF[1] * jF[2] - FF[2] * jF[1], FF[2] * jF[0] - FF[0] * jF[2], FF[0] * jF[1] - FF[1] * jF[0]]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L642) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   42781: (CC, DC, lC) => {
+   43012: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => ZF,
+       f: () => RF
+     });
+     var HF = pF(42813),
+       oF = pF(42815),
+       vF = pF(42920),
+       WF = pF(39429),
+       tF = pF(39410),
+       KF = pF(43015),
+       zF = pF(41093),
+       CF = pF(39443),
+       qF = pF(42697),
+       gF = pF(40411),
+       iF = pF(40065),
+ ... (623 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9-L12` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L646) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L9-L12)

```diff
-     var oC = lC(40814),
-       aC = lC(42557),
-       PC = lC(42756),
-       AC = {};
+     var HF = pF(39410);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L14-L15` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L648-L649) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L14-L15)

```diff
-       constructor(CC) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
+       constructor(FF, jF, pF) {
+         this._cameraPosition = jF, this._behavior = pF, this.activeInput = !1, this.speed = 1, this.J_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L17-L19` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L651-L656) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L17-L19)

```diff
-       add(CC) {
-         const DC = CC.getSimpleName();
-         this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(t … [truncated]
+       computeCurrentFrameDeltas() {
+         const FF = this._scene.Gl().getDeltaTime(),
+           jF = this._getEffectiveDeltaMs(FF);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.OjF(0), this.rotationDeltaCurrentFrame.OjF(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.FpF(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L21-L25` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L658-L659) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L21-L25)

```diff
-       remove(CC) {
-         for (const DC in this.attached) {
-           const lC = this.attached[DC];
-           if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
-         }
+       resetRotationVelocity() {
+         this._rotationVelocity.OjF(0), this.rotationAccumulatedPixels.OjF(0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L27-L31` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L661-L662) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L27-L31)

```diff
-       removeByType(CC) {
-         for (const DC in this.attached) {
-           const lC = this.attached[DC];
-           lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
-         }
+       resetPanVelocity() {
+         this._panVelocity.OjF(0), this.panAccumulatedPixels.OjF(0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L33-L37` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L664-L665) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L33-L37)

```diff
-       _addCheckInputs(CC) {
-         const DC = this.checkInputs;
-         return () => {
-           DC(), CC()
-         }
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L40` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L667-L668) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L39-L40)

```diff
-       attachInput(CC) {
-         this.attachedToElement && CC.attachControl(this.noPreventDefault)
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L42-L46` → after: `L670-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L670-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L670-L718) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L42-L46)

```diff
-       attachElement() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
-           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+       getFrameIndependentDecay(FF) {
+         const jF = this._scene.Gl().getDeltaTime(),
+           pF = this._getEffectiveDeltaMs(jF),
+           HF = 1e3 / this.referenceFrameRate;
+         return Math.pow(FF, pF / HF)
+       }
+       getFrameIndependentInputScale(FF) {
+         const jF = 1 - FF;
+         if (jF <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(FF)) / jF
+       }
+       _getEffectiveDeltaMs(FF) {
+         return FF > 0 ? FF : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       }
+       _calculateCurrentVelocity(FF, jF, pF) {
+         let HF = FF;
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L49-L52` → after: `L721-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L721-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L721-L737) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L49-L52)

```diff
-       detachElement() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
-         this.attachedToElement = !1
+       getEntries(FF, jF, pF) {
+         const HF = [],
+           oF = this.inputMap;
+         for (let vF = 0; vF < oF.length; vF++) {
+           const WF = oF[vF];
+           WF.source === FF && WF.interaction === jF && this._entryConditionsMatch(WF, pF) && HF.push(WF)
+         }
+         return HF
+       }
+       addEntry(FF) {
+         const jF = this._entrySpecificity(FF);
+         let pF = this.inputMap.length;
+         for (let HF = 0; HF < this.inputMap.length; HF++)
+           if (this._entrySpecificity(this.inputMap[HF]) < jF) {
+             pF = HF;
+             break
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L54-L58` → after: `L739-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L739-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L739-L757) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const CC in this.attached) {
-           const DC = this.attached[CC];
-           DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
+       setInteraction(FF, jF, pF) {
+         const HF = this.resolveInteraction(FF, jF);
+         return HF && this._entryCoversAllConditionsOf(HF, jF) ? (HF.interaction = pF, !0) : (this.addEntry({
+           source: FF,
+           ...jF ?? {},
+           interaction: pF
+         }), !0)
+       }
+       _entryCoversAllConditionsOf(FF, jF) {
+         if (!jF) return !0;
+         const pF = FF;
+         for (const HF of Object.keys(jF)) {
+           const FF = jF[HF];
+           if (void 0 !== FF)
+             if ("modifiers" === HF) {
+               const jF = pF.modifiers ?? {};
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L61-L62` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L761-L768) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       setInteractions(FF, jF, pF) {
+         let HF = 0;
+         const oF = this.inputMap;
+         for (let vF = 0; vF < oF.length; vF++) {
+           const WF = oF[vF];
+           WF.source === FF && this._entryMatches(WF, jF) && (WF.interaction = pF, HF++)
+         }
+         return HF
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L64-L69` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L770-L779) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L64-L69)

```diff
-       serialize(CC) {
-         const DC = {};
-         for (const lC in this.attached) {
-           const CC = this.attached[lC],
-             oC = aC.e.Serialize(CC);
-           DC[CC.getClassName()] = oC
+       _entryMatches(FF, jF) {
+         switch (FF.source) {
+           case "pointer":
+             return (void 0 === FF.button || FF.button === jF?.button) && this._matchModifiers(FF.modifiers, jF?.modifiers);
+           case "wheel":
+             return this._matchModifiers(FF.modifiers, jF?.modifiers);
+           case "touch":
+             return void 0 === FF.touchCount || FF.touchCount === jF?.touchCount;
+           case "keyboard":
+             return (void 0 === FF.key || (Array.isArray(FF.key) ? -1 !== FF.key.indexOf(jF?.key ?? -1) : FF.key === jF?.key)) && this._matchModifiers(FF.modifiers, jF?.modifiers)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L73-L82` → after: `L782-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L782-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L782-L794) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L73-L82)

```diff
-       parse(CC) {
-         const DC = CC.inputsmgr;
-         if (DC) {
-           this.clear();
-           for (const CC in DC) {
-             const lC = AC[CC];
-             if (lC) {
-               const oC = DC[CC],
-                 PC = aC.e.Parse((() => new lC), oC, null);
-               this.add(PC)
+       _entryConditionsMatch(FF, jF) {
+         if (!jF) return !0;
+         switch (FF.source) {
+           case "pointer":
+             return (!("button" in jF) || FF.button === jF.button) && (!("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers));
+           case "wheel":
+             return !("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers);
+           case "touch":
+             return !("touchCount" in jF) || FF.touchCount === jF.touchCount;
+           case "keyboard":
+             if ("key" in jF) {
+               if (void 0 === FF.key) return void 0 === jF.key;
+               if (void 0 === jF.key || (Array.isArray(FF.key) ? -1 === FF.key.indexOf(jF.key) : FF.key !== jF.key)) return !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L84-L92` → after: `L796-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L796-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L796-L808) · [Before (L84-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L84-L92)

```diff
-           }
-         } else
-           for (const lC in this.attached) {
-             const DC = AC[this.attached[lC].getClassName()];
-             if (DC) {
-               const oC = aC.e.Parse((() => new DC), CC, null);
-               this.remove(this.attached[lC]), this.add(oC)
-             }
-           }
+             return !("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers)
+         }
+       }
+       _entrySpecificity(FF) {
+         let jF = 0;
+         return "button" in FF && void 0 !== FF.button && jF++, "key" in FF && void 0 !== FF.key && jF++, "touchCount" in FF && void 0 !== FF.touchCount && jF++, "modifiers" in FF && FF.modifiers && jF++, jF
+       }
+       _matchModifiers(FF, jF) {
+         return !FF || (void 0 === FF.ctrl || FF.ctrl === (jF?.ctrl ?? !1)) && ((void 0 === FF.shift || FF.shift === (jF?.shift ?? !1)) && (void 0 === FF.alt || FF.alt === (jF?.alt ?? !1)))
+       }
+       _entryModifiersMatch(FF, jF) {
+         if (!jF) return !FF;
+         return void 0 !== jF.ctrl || void 0 !== jF.shift || void 0 !== jF.alt ? (void 0 === jF.ctrl || FF?.ctrl === jF.ctrl) && ((void 0 === jF.shift || FF?.shift === jF.shift) && (void 0 === jF.alt || FF?.alt === jF.alt)) : !FF || void 0 === FF.ctrl && void 0 === FF.shift && voi … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L96` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L812) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L96)

```diff
-   43464: (CC, DC, lC) => {
+   43010: (FF, jF, pF) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L98` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L814-L815) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L98)

```diff
-       d: () => RC
+       d: () => yF,
+       h: () => sF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L100-L115` → after: `L817-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L817-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L817-L857) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L100-L115)

```diff
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42417),
-       AC = lC(39144),
-       KC = lC(42521),
-       LC = lC(43006),
-       vC = lC(39182),
-       bC = lC(39174),
-       cC = lC(42557),
-       hC = lC(42360),
-       kC = lC(40814),
-       QC = lC(42585),
-       rC = lC(40003),
-       yC = lC(42633);
-     var iC = lC(42421);
-     let XC = !1;
+     var HF = pF(42813),
+       oF = pF(42815),
+       vF = pF(43012),
+       WF = pF(39410),
+       tF = pF(39416),
+       KF = pF(43017),
+       zF = pF(43015),
+       CF = pF(43023),
+       qF = pF(43025);
+     class gF extends CF.d {
+       constructor(FF, jF, pF) {
+         super(FF, jF, pF), this.input = new qF.c({
+           translate: (FF, jF, pF) => {
+             this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += jF, this.panAccumulatedPixels.z += pF
+           },
+           rotate: (FF, jF) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L118-L125` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L860) · [Before (L118-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L118-L125)

```diff
-         let DC, lC, vC, RC, EC, xC, nC, wC, uC, jC = KC.b,
-           SC = [],
-           BC = [],
-           sC = [],
-           ZC = [],
-           UC = [],
-           TC = [],
-           dC = [],
+         let jF, pF, zF, CF, qF = vF.e,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L135-L243` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L870-L871) · [Before (L135-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L135-L243)

```diff
-           set boundingBoxSize(CC) {
-             if (this._boundingBoxSize && this._boundingBoxSize.equals(CC)) return;
-             this._boundingBoxSize = CC;
-             const DC = this.YV();
-             DC && DC.markAllMaterialsAsDirty(1)
-           }
-           get boundingBoxSize() {
-             return this._boundingBoxSize
-           }
-           set rotationY(CC) {
-             this._rotationY = CC, this.setReflectionTextureMatrix(AC.d.RotationY(this._rotationY))
-           }
-           get rotationY() {
-             return this._rotationY
-           }
-           get noMipmap() {
- ... (93 more removed lines; see GitHub link above)
+           get inertia() {
+             return this._targetInertia
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L245-L302` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L873-L874) · [Before (L245-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L245-L302)

```diff
-           getClassName() {
-             return "CubeTexture"
-           }
-           updateURL(CC) {
-             let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = CC), this.url = CC, DC && (this._forcedExtension = DC);
-             const vC = CC.lastIndexOf("."),
-               bC = DC || (vC > -1 ? CC.substring(vC).toLowerCase() : ""),
-               cC = 0 === bC.indexOf(".dds"),
- ... (42 more removed lines; see GitHub link above)
+           set inertia(FF) {
+             this._targetInertia = FF, this.movement && (this.movement.panInertia = FF, this.movement.rotationInertia = FF)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L304-L311` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L876-L877) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L304-L311)

```diff
-           clone() {
-             let DC = 0;
-             const lC = this.irradianceTexture,
-               oC = cC.e.Clone((() => {
-                 const lC = new CC(this.url, this.YV() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return DC = lC.uniqueId, lC
-               }), this);
-             return oC.uniqueId = DC, lC && !this.irradianceTexture && (this.irradianceTexture = lC), oC
+           constructor(FF, jF, pF) {
+             super(FF, jF, pF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new WF.q(0, 0, 0), this.cameraRotation = new WF.o(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, HF.k)(this, sF, !1), this.rotation =  … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L313-L346` → after: `L879-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L879-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L879-L949) · [Before (L313-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L313-L346)

```diff
-         }, (() => {
-           const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(jC[Symbol.metadata] ?? null) : void 0;
-           DC = [(0, aC.J)()], lC = [(0, aC.F)()], vC = [(0, aC.F)()], RC = [(0, aC.J)("rotationY")], EC = [(0, aC.J)("files")], xC = [(0, aC.J)("forcedExtension")], nC = [(0, aC.J)("extensions")], wC = [(0, aC.w)("textureMatrix")], uC = [(0, aC.w)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: CC => "boundingBoxSize" in CC,
-               get: CC => CC.boundingBoxSize
-             },
-             metadata: PC
-           }, null, SC), (0, oC.g)(CC, null, RC, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (18 more removed lines; see GitHub link above)
+           getFrontPosition(FF) {
+             this.getWorldMatrix();
+             const jF = WF.m.wl[0],
+               pF = WF.m.wl[1];
+             return pF.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(pF, jF), jF.scaleInPlace(FF), this.globalPosition.add(jF)
+           }
+           _getLockedTargetPosition() {
+             if (!this.lockedTarget) return null;
+             if (this.lockedTarget.absolutePosition) {
+               const FF = this.lockedTarget;
+               FF.computeWorldMatrix().getTranslationToRef(FF.absolutePosition)
+             }
+             return this.lockedTarget.absolutePosition || this.lockedTarget
+           }
+           storeState() {
+             return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
+ ... (55 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L348-L359` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L951-L952) · [Before (L348-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L348-L359)

```diff
-             },
-             metadata: PC
-           }, BC, sC), (0, oC.g)(null, null, lC, {
-             kind: "field",
-             name: "boundingBoxPosition",
-             static: !1,
-             private: !1,
-             access: {
-               has: CC => "boundingBoxPosition" in CC,
-               get: CC => CC.boundingBoxPosition,
-               set: (CC, DC) => {
-                 CC.boundingBoxPosition = DC
+               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.wT(this._deferredRotationUpdate), this.rotationQuaternion) {
+                 this._deferredRotationUpdate.lengthSquared() && (WF.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L361-L372` → after: `L954-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L954-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L954-L991) · [Before (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L361-L372)

```diff
-             },
-             metadata: PC
-           }, ZC, UC), (0, oC.g)(null, null, EC, {
-             kind: "field",
-             name: "_files",
-             static: !1,
-             private: !1,
-             access: {
-               has: CC => "_files" in CC,
-               get: CC => CC._files,
-               set: (CC, DC) => {
-                 CC._files = DC
+             }
+             this.cameraDirection.OjF(0), this.cameraRotation.set(0, 0), super._checkInputs()
+           }
+           _updateCameraRotationMatrix() {
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : WF.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           }
+           _rotateUpVectorWithCameraRotationMatrix() {
+             return WF.q.TransformNormalToRef(WF.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           }
+           _getViewMatrix() {
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+           }
+           _computeViewMatrix(FF, jF, pF) {
+             if (this.TE().useRightHandedSystem ? WF.e.LookAtRHToRef(FF, jF, pF, this._viewMatrix) : WF.e.LookAtLHToRef(FF, jF, pF, this._viewMatrix), this.parent) {
+               const FF = this.parent.getWorldMatrix();
+               this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(FF, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L374-L376` → after: `L993-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L993-L1008) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L374-L376)

```diff
-             },
-             metadata: PC
-           }, TC, dC), (0, oC.g)(null, null, xC, {
+               case vF.e.RIG_MODE_VR:
+                 FF.rotationQuaternion && jF.rotationQuaternion && this.rotationQuaternion ? (FF.rotationQuaternion.wT(this.rotationQuaternion), jF.rotationQuaternion.wT(this.rotationQuaternion)) : (FF.rotation.wT(this.rotation), jF.rotation.wT(this.rotation)), FF.position.wT(this … [truncated]
+             }
+             super._updateRigCameras()
+           }
+           _getRigCamPositionAndTarget(jF, pF) {
+             this.getTarget().subtractToRef(this.position, FF._TargetFocalPoint), FF._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+             const HF = FF._TargetFocalPoint.addInPlace(this.position);
+             WF.e.TranslationToRef(-HF.x, -HF.y, -HF.z, FF._TargetTransformMatrix), FF._TargetTransformMatrix.multiplyToRef(WF.e.RotationAxis(pF.upVector, jF), FF._RigCamTransformMatrix), WF.e.TranslationToRef(HF.x, HF.y, HF.z, FF._TargetTransformMatrix), FF._RigCamTransformMatrix … [truncated]
+           }
+           getClassName() {
+             return "TargetCamera"
+           }
+         }, (() => {
+           const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(qF[Symbol.metadata] ?? null) : void 0;
+           jF = [(0, oF.I)()], pF = [(0, oF.F)()], zF = [(0, oF.I)()], CF = [(0, oF.v)("lockedTargetId")], (0, HF.i)(null, null, jF, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L378` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1010) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L378)

```diff
-             name: "_forcedExtension",
+             name: "updateUpVectorFromRotation",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L382-L383` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1014-L1015) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L382-L383)

```diff
-               has: CC => "_forcedExtension" in CC,
-               get: CC => CC._forcedExtension,
+               has: FF => "updateUpVectorFromRotation" in FF,
+               get: FF => FF.updateUpVectorFromRotation,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L385` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1017) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L385)

```diff
-                 CC._forcedExtension = DC
+                 FF.updateUpVectorFromRotation = jF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L389` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1021) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L389)

```diff
-           }, MC, IC), (0, oC.g)(null, null, nC, {
+           }, sF, ZF), (0, HF.i)(null, null, pF, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L391` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1023) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L391)

```diff
-             name: "_extensions",
+             name: "rotation",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L395-L396` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1027-L1028) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L395-L396)

```diff
-               has: CC => "_extensions" in CC,
-               get: CC => CC._extensions,
+               has: FF => "rotation" in FF,
+               get: FF => FF.rotation,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L398` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1030) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L398)

```diff
-                 CC._extensions = DC
+                 FF.rotation = jF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L402` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1034) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L402)

```diff
-           }, eC, qC), (0, oC.g)(null, null, wC, {
+           }, yF, JF), (0, HF.i)(null, null, zF, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L404` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1036) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L404)

```diff
-             name: "_textureMatrix",
+             name: "speed",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L408-L409` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1040-L1041) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L408-L409)

```diff
-               has: CC => "_textureMatrix" in CC,
-               get: CC => CC._textureMatrix,
+               has: FF => "speed" in FF,
+               get: FF => FF.speed,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L411` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1043) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L411)

```diff
-                 CC._textureMatrix = DC
+                 FF.speed = jF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L415` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1047) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L415)

```diff
-           }, tC, FC), (0, oC.g)(null, null, uC, {
+           }, RF, DF), (0, HF.i)(null, null, CF, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L417` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1049) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L417)

```diff
-             name: "_textureMatrixRefraction",
+             name: "lockedTarget",
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L421-L422` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1053-L1054) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L421-L422)

```diff
-               has: CC => "_textureMatrixRefraction" in CC,
-               get: CC => CC._textureMatrixRefraction,
+               has: FF => "lockedTarget" in FF,
+               get: FF => FF.lockedTarget,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L424` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1056) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L424)

```diff
-                 CC._textureMatrixRefraction = DC
+                 FF.lockedTarget = jF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L434` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1066) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L434)

```diff
-         })(), CC
+         })(), FF._RigCamTransformMatrix = new WF.e, FF._TargetTransformMatrix = new WF.e, FF._TargetFocalPoint = new WF.q, FF
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L438-L441` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1070-L1071) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L438-L441)

```diff
-     function xC(CC, DC, lC) {
-       let oC = "";
-       for (const aC of CC) oC += aC;
-       return new RC(oC, DC, null, lC, CC)
+     function yF() {
+       ZF || (ZF = !0, zF.d.AddNodeConstructor("TargetCamera", ((FF, jF) => () => new sF(FF, WF.q.Zero(), jF))))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L444-L450` → after: `L1081-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1081-L1096) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L444-L450)

```diff
-     function nC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const aC = DC.useDelayedTextureLoading;
-       DC.useDelayedTextureLoading = !1;
-       const PC = new RC(CC, DC, null, !1, null, null, null, void 0, !0, lC, oC);
-       return DC.useDelayedTextureLoading = aC, PC
+     function vF() {
+       oF || (oF = !0, HF.b.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, HF.b.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, HF.b.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, HF.b.prototype.getAspectRatio = function(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const pF = FF.viewport;
+         return this.getRenderWidth(jF) * pF.width / (this.getRenderHeight(jF) * pF.height)
+       }, HF.b.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, HF.b.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L452-L462` → after: `L1098-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1098-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1098-L1141) · [Before (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L452-L462)

```diff
- 
-     function wC(CC, DC, lC) {
-       const oC = cC.e.Parse((() => {
-         let oC = !1;
-         return CC.prefiltered && (oC = CC.prefiltered), new RC(lC + (CC.url ?? CC.name), DC, CC.extensions, !1, CC.files || null, null, null, void 0, oC, CC.forcedExtension)
-       }), CC, DC);
-       if (CC.boundingBoxPosition && (oC.boundingBoxPosition = AC.k.FromArray(CC.boundingBoxPosition)), CC.boundingBoxSize && (oC.boundingBoxSize = AC.k.FromArray(CC.boundingBoxSize)), CC.animations)
-         for (let aC = 0; aC < CC.animations.length; aC++) {
-           const DC = CC.animations[aC],
-             lC = (0, vC.e)("BABYLON.Animation");
-           lC && oC.animations.push(lC.Parse(DC))
+   },
+   42845: (FF, jF, pF) => {
+     var HF = pF(42709),
+       oF = pF(42853);
+     let vF = !1;
+     vF || (vF = !0, (0, oF.B)(), HF.b.prototype._loadFileAsync = async function(FF, jF, pF) {
+       return await new Promise(((HF, oF) => {
+         this._loadFile(FF, (FF => {
+           HF(FF)
+         }), void 0, jF, pF, ((FF, jF) => {
+           oF(jF)
+         }))
+       }))
+     })
+   },
+   42843: (FF, jF, pF) => {
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L464` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1143-L1144) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L464)

```diff
-       return oC
+         this._onReleaseRenderPassObservable?.notifyObservers(FF)
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L468` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1147-L1153) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L468)

```diff
-   43512: (CC, DC, lC) => {
+   42887: (FF, jF, pF) => {
+     var HF = pF(42895),
+       oF = pF(42709);
+     let vF = !1;
+     vF || (vF = !0, oF.b.GetCompatibleTextureLoader = HF.e)
+   },
+   42782: (FF, jF, pF) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L470` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1155) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L470)

```diff
-       e: () => vC
+       d: () => vF
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L472-L476` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1157) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L472-L476)

```diff
-     var oC = lC(40814),
-       aC = lC(43006),
-       PC = lC(42459),
-       AC = lC(42366),
-       KC = lC(42360);
+     var HF = pF(42657);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L478-L502` → after: `L1159-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1159-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1159-L1434) · [Before (L478-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L478-L502)

```diff
-     class vC extends aC.c {
-       constructor(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           vC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           bC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           cC = arguments.length > 6 ? arguments[6] : void 0;
-         const hC = !lC || lC._isScene;
-         super(null, hC ? lC : lC?.mr, hC ? !oC : lC, cC, vC, void 0, void 0, void 0, void 0, bC), LC || (LC = !0, AC.ThinEngine.prototype.createDynamicTexture = function(CC, DC, lC, oC) {
-           const aC = new KC.c(this, 4);
-           return aC.baseWidth = CC, aC.baseHeight = DC, lC && (CC = this.needPOTTextures ? (0, PC.i)(CC, this._caps.maxTextureSize) : CC, DC = this.needPOTTextures ? (0, PC.i)(DC, this._caps.maxTextureSize) : DC), aC.width = CC, aC.height = DC, aC.isReady = !1, aC.generateMipMaps … [truncated]
-         }, AC.ThinEngine.prototype.updateDynamicTexture = function(CC, DC, lC) {
-           let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             aC = arguments.length > 4 ? arguments[4] : void 0,
-             PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-           if (!CC) return;
-           const AC = this._gl,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function vF() {
+       oF || (oF = !0, HF.ThinEngine.prototype.setAlphaMode = function(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[pF] === FF) {
+           if (!jF) {
+             const jF = 0 === FF;
+             this.depthCullingState.depthMask !== jF && (this.depthCullingState.depthMask = jF)
+           }
+           return
+         }
+         const HF = 0 === FF;
+         this._alphaState.setAlphaBlend(!HF, pF), this._alphaState.setAlphaMode(FF, pF), jF || (this.depthCullingState.depthMask = HF), this._alphaMode[pF] = FF
+       })
+     }
+ ... (260 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L504` → after: `L1436-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1436-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1436-L1459) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L504)

```diff
-         if (DC.getContext) this._canvas = DC, this._ownCanvas = !1, this._texture = kC.createDynamicTexture(this._canvas.width, this._canvas.height, oC, vC);
+         const tF = this._getRGBABufferInternalSizedFormat(vF, pF, WF),
+           KF = this._getInternalFormat(pF),
+           zF = this._getWebGLTextureType(vF);
+         this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === HF || !!HF), this._doNotHandleContextLost || (FF._bufferView = jF, FF.format = pF, FF.type = vF, FF.invertY = HF, FF._compression = oF), FF.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
+       }, oF.ThinEngine.prototype.createRawTexture = function(FF, jF, pF, HF, oF, vF, tF) {
+         let KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+           zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+           CF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
+         const qF = new WF.d(this, 3);
+         qF.baseWidth = jF, qF.baseHeight = pF, qF.width = jF, qF.height = pF, qF.format = HF, qF.generateMipMaps = oF, qF.samplingMode = tF, qF.invertY = vF, qF._compression = KF, qF.type = zF, qF._useSRGBBuffer = this._getUseSRGBBuffer(CF, !oF), this._doNotHandleContextLost || ( … [truncated]
+         const gF = this._getSamplingParameters(tF, oF);
+         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, gF.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, gF.min), oF && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
+       }, oF.ThinEngine.prototype.createRawCubeTexture = function(FF, jF, pF, HF, oF, vF, zF) {
+         let CF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
+         const qF = this._gl,
+           gF = new WF.d(this, 8);
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L506` → after: `L1461-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1461-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1461-L1960) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L506)

```diff
-           this._canvas = kC.createCanvas(1, 1), this._ownCanvas = !0;
+           const FF = this._getRGBABufferInternalSizedFormat(HF),
+             jF = 0;
+           this._bindTextureDirectly(qF.TEXTURE_CUBE_MAP, gF, !0);
+           for (let pF = 0; pF < 6; pF++) CF ? qF.compressedTexImage2D(qF.TEXTURE_CUBE_MAP_POSITIVE_X + pF, jF, this.getCaps().s3tc[CF], gF.width, gF.height, 0, void 0) : qF.texImage2D(qF.TEXTURE_CUBE_MAP_POSITIVE_X + pF, jF, FF, gF.width, gF.height, 0, lF, iF, null);
+           this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
+         }
+         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, gF, !0), FF && oF && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
+         const yF = this._getSamplingParameters(zF, oF);
+         return qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_MAG_FILTER, yF.mag), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_MIN_FILTER, yF.min), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_WRAP_S, qF.CLAMP_TO_EDGE), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_ … [truncated]
+       }, oF.ThinEngine.prototype.updateRawCubeTexture = function(jF, pF, HF, oF, vF) {
+         let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         jF._bufferViewArray = pF, jF.format = HF, jF.type = oF, jF.invertY = vF, jF._compression = WF;
+         const zF = this._gl,
+           CF = this._getWebGLTextureType(oF);
+         let qF = this._getInternalFormat(HF);
+ ... (484 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L508` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1962) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L508)

```diff
-           CC.width || 0 === CC.width ? this._texture = kC.createDynamicTexture(CC.width, CC.height, oC, vC) : this._texture = kC.createDynamicTexture(DC, DC, oC, vC)
+           "function" === typeof FF?.dispose && FF.dispose()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L510-L511` → after: `L1964-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1964-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1964-L1989) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L510-L511)

```diff
-         const QC = this.getSize();
-         this._canvas.width !== QC.width && (this._canvas.width = QC.width), this._canvas.height !== QC.height && (this._canvas.height = QC.height), this._context = this._canvas.getContext("2d")
+       }(FF);
+       return pF || function(FF) {
+         const jF = Math.max(1, function(FF) {
+             const jF = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(FF || ""));
+             return jF ? Number(jF[1]) : 16
+           }(FF)),
+           pF = .8 * jF,
+           HF = .2 * jF;
+         return {
+           ascent: pF,
+           height: pF + HF,
+           descent: HF
+         }
+       }(FF)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L513-L514` → after: `L1991-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1991-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L1991-L1998) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+     }
+     var yF = pF(42759),
+       JF = pF(42701),
+       RF = pF(42768),
+       DF = pF(42775);
+     class hF extends vF.ThinEngine {
+       static get NpmPackage() {
+         return gF.b.NpmPackage
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L516-L517` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2000-L2001) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       static get Version() {
+         return gF.b.Version
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L519-L520` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2003-L2004) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L519-L520)

```diff
-       _recreate(CC) {
-         this._canvas.width = CC.width, this._canvas.height = CC.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(CC.width, CC.height, this._generateMipMaps, this.samplingMode)
+       static get Instances() {
+         return oF.e.Instances
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L522-L524` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2006-L2007) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L522-L524)

```diff
-       scale(CC) {
-         const DC = this.getSize();
-         DC.width *= CC, DC.height *= CC, this._recreate(DC)
+       static get LastCreatedEngine() {
+         return oF.e.LastCreatedEngine
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L526-L528` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2009-L2010) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L526-L528)

```diff
-       scaleTo(CC, DC) {
-         const lC = this.getSize();
-         lC.width = CC, lC.height = DC, this._recreate(lC)
+       static get LastCreatedScene() {
+         return oF.e.LastCreatedScene
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L530-L531` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2012-L2013) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       static DefaultLoadingScreenFactory(FF) {
+         return gF.b.DefaultLoadingScreenFactory(FF)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L533-L535` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2015-L2016) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L533-L535)

```diff
-       clear(CC) {
-         const DC = this.getSize();
-         CC && (this._context.fillStyle = CC), this._context.clearRect(0, 0, DC.width, DC.height)
+       get _supportsHardwareTextureRescaling() {
+         return !!hF._RescalePostProcessFactory
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L537-L540` → after: `L2018-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2018-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2018-L2131) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L537-L540)

```diff
-       update(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === CC || CC, DC, this._format || void 0, void 0, lC)
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       }
+       get performanceMonitor() {
+         return this._performanceMonitor
+       }
+       constructor(FF, jF, pF) {
+         let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         (0, RF.b)(), (0, DF.d)(), super(FF, jF, pF, HF), this._performanceMonitor = new tF, this._drawCalls = new yF.c, FF && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(FF) {
+         super._sharedInit(FF),
+           function(FF, jF, pF) {
+ ... (98 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L542-L547` → after: `L2133-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2133-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2133-L2191) · [Before (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L542-L547)

```diff
-       drawText(CC, DC, lC, oC, aC, PC, AC) {
-         let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const LC = this.getSize();
-         if (PC && (this._context.fillStyle = PC, this._context.fillRect(0, 0, LC.width, LC.height)), this._context.font = oC, null === DC || void 0 === DC) {
-           const lC = this._context.measureText(CC);
-           DC = (LC.width - lC.width) / 2
+       pY() {
+         this._measureFps(), super.pY()
+       }
+       _deletePipelineContext(FF) {
+         const jF = FF;
+         jF && jF.program && jF.transformFeedback && (this.deleteTransformFeedback(jF.transformFeedback), jF.transformFeedback = null), super._deletePipelineContext(FF)
+       }
+       createShaderProgram(FF, jF, pF, HF, oF) {
+         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         oF = oF || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+         const WF = super.createShaderProgram(FF, jF, pF, HF, oF, vF);
+         return this.onAfterShaderCompilationObservable.notifyObservers(this), WF
+       }
+       _createShaderProgram(FF, jF, pF, HF) {
+         let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         const vF = HF.createProgram();
+ ... (43 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L549-L551` → after: `L2193-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2193-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2193-L2221) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L549-L551)

```diff
-         if (null === lC || void 0 === lC) {
-           const CC = parseInt(oC.replace(/\D/g, ""));
-           lC = LC.height / 2 + CC / 3.65
+       }
+       wrapWebGLTexture(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const WF = new qF.d(FF, this._gl),
+           tF = new HF.d(this, 15, !0);
+         return tF._hardwareTexture = WF, tF.baseWidth = oF, tF.baseHeight = vF, tF.width = oF, tF.height = vF, tF.isReady = !0, tF.useMipMaps = jF, this.updateTextureSamplingMode(pF, tF), tF
+       }
+       updateWrappedWebGLTexture(FF, jF) {
+         if (15 !== FF.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const HF of this._renderTargetWrapperCache)
+           if (HF.textures?.includes(FF)) {
+             if (HF.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (HF._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (13 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L553` → after: `L2223-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2223-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2223-L2268) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L553)

```diff
-         this._context.fillStyle = aC || "", this._context.fillText(CC, DC, lC), KC && this.update(AC)
+       }
+       _uploadImageToTexture(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const oF = this._gl,
+           vF = this._getWebGLTextureType(FF.type),
+           WF = this._getInternalFormat(FF.format),
+           tF = this._getRGBABufferInternalSizedFormat(FF.type, WF),
+           KF = FF.isCube ? oF.TEXTURE_CUBE_MAP : oF.TEXTURE_2D;
+         this._bindTextureDirectly(KF, FF, !0), this._unpackFlipY(FF.invertY);
+         let zF = oF.TEXTURE_2D;
+         FF.isCube && (zF = oF.TEXTURE_CUBE_MAP_POSITIVE_X + pF), oF.texImage2D(zF, HF, tF, WF, vF, jF), this._bindTextureDirectly(KF, null, !0)
+       }
+       updateTextureComparisonFunction(FF, jF) {
+         if (1 === this.Ys) return void CF.e.Error("WebGL 1 does not support texture comparison.");
+         const pF = this._gl;
+ ... (30 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L556` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2271-L2276) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L556)

```diff
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
+           function(FF, jF) {
+             1 === oF.e.Instances.length && gF.b.audioEngine && (gF.b.audioEngine.dispose(), gF.b.audioEngine = null);
+             const pF = FF.getHostWindow();
+             pF && "function" === typeof pF.removeEventListener && (pF.removeEventListener("blur", FF._onBlur), pF.removeEventListener("focus", FF._onFocus)), jF && (jF.removeEventListener("focus", FF._onCanvasFocus), jF.removeEventListener("blur", FF._onCanvasBlur), jF.removeEven … [truncated]
+           }(this, this._renderingCanvas), super.dispose()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L558-L563` → after: `L2278-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2278-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2278-L2288) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L558-L563)

```diff
-       clone() {
-         const CC = this.YV();
-         if (!CC) return this;
-         const DC = this.getSize(),
-           lC = new vC(this.name, DC, CC, this._generateMipMaps);
-         return lC.hasAlpha = this.hasAlpha, lC.level = this.level, lC.wrapU = this.wrapU, lC.wrapV = this.wrapV, lC
+     }
+     hF.ALPHA_DISABLE = 0, hF.ALPHA_ADD = 1, hF.ALPHA_COMBINE = 2, hF.ALPHA_SUBTRACT = 3, hF.ALPHA_MULTIPLY = 4, hF.ALPHA_MAXIMIZED = 5, hF.ALPHA_ONEONE = 6, hF.ALPHA_PREMULTIPLIED = 7, hF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, hF.ALPHA_INTERPOLATE = 9, hF.ALPHA_SCREENMODE = 10, hF.D … [truncated]
+   },
+   42800: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF
+     });
+     var HF = pF(42757);
+     class oF {
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L565-L569` → after: `L2290-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2290-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2290-L2303) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L565-L569)

```diff
-       serialize() {
-         const CC = this.YV();
-         CC && !CC.isReady() && oC.c.Warn("The scene must be ready before serializing the dynamic texture");
-         const DC = super.serialize();
-         return vC._IsCanvasElement(this._canvas) && (DC.base64String = this._canvas.toDataURL()), DC.invertY = this._invertY, DC.samplingMode = this.samplingMode, DC
+       setDepthStencilTexture(FF) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = FF, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, F … [truncated]
+       }
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
+       }
+       get isCube() {
+         return this._isCube
+       }
+       get isMulti() {
+         return this._isMulti
+       }
+       get is2DArray() {
+         return this.layers > 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L571-L572` → after: `L2305-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2305-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/299.js#L2305-L2473) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/299.js#L571-L572)

```diff
-       static _IsCanvasElement(CC) {
-         return void 0 !== CC.toDataURL
+       get is3D() {
+         return this.depth > 0
+       }
+       get size() {
+         return this.width
+       }
+       get width() {
+         return this._size.width ?? this._size
+       }
+       get height() {
+         return this._size.height ?? this._size
+       }
+       get layers() {
+         return this._size.layers || 0
+       }
+       get depth() {
+ ... (153 more added lines; see GitHub link above)
```
